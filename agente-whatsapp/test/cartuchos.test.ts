import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error: script .mjs sin tipos
import { armarCartuchos } from "../scripts/generar-conocimiento.mjs";
import { atender } from "../src/agente";
import { CALIBRES, calibreDeClave, consultarCartuchos, diasHabilesDesde, leerDiccionario, normalizarCalibre, validarLlegadas, validarSubida, type InventarioCartuchos } from "../src/cartuchos/cartuchos";
import { extraerInventario, hojaDelMes } from "../src/cartuchos/extraer.js";
import { DICCIONARIO_CSV, EXTRAER_JS } from "../src/generado/cartuchos";
import { claudeConGuion, herramienta, texto, tiendaFalsa } from "./ayudas";

// Hoja de prueba con la forma del Excel real (datos inventados). La columna de
// costo y las de pesos están para comprobar que no se leen.
function hoja(): unknown[][] {
  const enc: unknown[] = [];
  enc[1] = "INV FINAL";
  enc[5] = "SUMA";
  enc[6] = "INVENTARIO";
  enc[8] = "PRECIO \nDIST";
  enc[9] = "INVENTARIO\nACTUAL";
  enc[10] = "PRECIO \nVTA";
  enc[12] = "INVENTARIO \nCON DRR";
  enc[13] = "precio vta";
  const fila = (clave: unknown, inv: unknown, costo: number, precio: unknown, marca?: string) => [clave, 0, null, null, null, 0, inv, marca ?? null, costo, 99999, precio, null, 7777, 1.11];
  return [
    ["RINA"],
    [],
    enc,
    [null, "2026-11-30"],
    fila("12SAGA728", 1800, 1.23, 17.6),
    fila("12SAGABUCK", 360, 1.23, 36),
    fila("12EG732", 0, 1.23, 19),
    fila("12EG732", 5000, 1.23, 3.21, "IÑ"),
    fila("12EG829", 2000, 1.23, 3.21, "IÑ"),
    fila("12rio732 ", 100, 1.23, 17.6),
    fila(270, 280, 1.23, 67.5),
    fila("16AV4", 0, 1.23, 19),
    fila("20AV2B", 500, 1.23, 24),
    fila("12SPR728", 125, 1.23, 15.8),
    fila("LRAV", 500, 1.23, 5),
    fila("12XX", "#REF!", 1.23, 2),
    fila(null, 340, 1.23, 4603862.1),
    fila("DUP1", 10, 1.23, 2),
    fila("DUP1", 20, 1.23, 3),
  ];
}

describe("extraer el inventario del Excel", () => {
  it("lee solo clave, INVENTARIO y PRECIO VTA; ignora IÑ, subtotales, repetidas y columnas parecidas", () => {
    const { renglones, avisos } = extraerInventario(hoja());
    expect(renglones).toEqual([
      { c: "12SAGA728", e: 1800, p: 17.6 },
      { c: "12SAGABUCK", e: 360, p: 36 },
      { c: "12EG732", e: 0, p: 19 }, // el renglón normal, no el de IÑ (3.21)
      { c: "12RIO732", e: 100, p: 17.6 },
      { c: "270", e: 280, p: 67.5 },
      { c: "16AV4", e: 0, p: 19 },
      { c: "20AV2B", e: 500, p: 24 },
      { c: "12SPR728", e: 125, p: 15.8 },
      { c: "LRAV", e: 500, p: 5 },
    ]);
    expect(JSON.stringify(renglones)).not.toMatch(/1\.23|3\.21|99999|7777|1\.11|12EG829/); // ni costos ni pesos ni IÑ
    expect(avisos.join(" ")).toMatch(/12XX/);
    expect(avisos.join(" ")).toMatch(/DUP1: clave repetida/);
  });

  it("falla claro si faltan las columnas; nombra la hoja del mes", () => {
    expect(() => extraerInventario([[], [], ["x", "INVENTARIO ACTUAL", "precio vta"]])).toThrow(/INVENTARIO/);
    expect(hojaDelMes(2026, 12)).toBe("DICIEMBRE 2026");
  });

  it("el generado (diccionario y extractor de la página) está al día", () => {
    expect(readFileSync("src/generado/cartuchos.ts", "utf8"), "Corre `npm run conocimiento`").toBe(armarCartuchos());
    expect(EXTRAER_JS).not.toMatch(/^export /m);
  });
});

describe("consulta de cartuchos", () => {
  const dicc = leerDiccionario(
    [
      "clave,usar_en_agente,nombre_cliente,nombre_por_confirmar,piezas_por_caja,origen_caja",
      '12SAGA728,si,"Calibre 12 Saga, munición 7, 28 g",no,25,regla',
      "12SAGABUCK,si,Calibre 12 Saga posta,no,10,guía",
      "12EG732,si,Calibre 12 EG del Sur munición 7 32 g,no,25,regla",
      "12RIO732,si,Calibre 12 Rio munición 7 32 g,no,25,regla",
      "12SPR728,no,CONFIRMAR,si,25,por confirmar",
      "20AV2B,si,Calibre 20 Águila carga alta posta 2,no,25,regla",
      "16AV4,si,Calibre 16 Águila carga alta munición 4,no,25,regla",
      "LRAV,si,.22 LR Águila,no,50,regla",
      "270,si,Cartucho calibre .270,no,20,regla",
    ].join("\n"),
  );
  const LUNES = Date.UTC(2026, 11, 21, 18, 0, 0); // lunes 21 dic 2026, 12:00 en México
  const DIA = 86_400_000;
  const inv = (ts = LUNES): InventarioCartuchos => ({ ts, hoja: "DICIEMBRE 2026", renglones: extraerInventario(hoja()).renglones });

  it("da nombre, caja y precio por caja; nunca la clave ni la cantidad", () => {
    const r = consultarCartuchos(inv(), dicc, "calibre 12", LUNES);
    expect(r).toMatchObject({ vigente: true, calibre: "12" });
    if (!r.vigente) throw new Error();
    expect(r.disponibles).toEqual([
      { nombre: "Calibre 12 Saga, munición 7, 28 g", disponibilidad: "disponible", piezas_por_caja: 25, precio_caja: 440 },
      { nombre: "Calibre 12 Saga posta", disponibilidad: "disponible", piezas_por_caja: 10, precio_caja: 360 },
      { nombre: "Calibre 12 Rio munición 7 32 g", disponibilidad: "pocas cajas", piezas_por_caja: 25, precio_caja: 440 },
    ]);
    expect(r.agotados).toEqual(["Calibre 12 EG del Sur munición 7 32 g"]);
    expect(r.instruccion).toMatch(/1 producto\(s\) más.*por confirmar/); // 12SPR728
    const todo = JSON.stringify(r);
    expect(todo).not.toMatch(/12SAGA728|12SPR728|1800|"e"|3\.21|1\.23/); // ni claves, ni piezas, ni el costo de IÑ
  });

  it("20AV2B va sin precio; lo agotado sin precio; .22 sin cantidad", () => {
    const veinte = consultarCartuchos(inv(), dicc, "20", LUNES);
    if (!veinte.vigente) throw new Error();
    expect(veinte.disponibles).toEqual([{ nombre: "Calibre 20 Águila carga alta posta 2", disponibilidad: "disponible", nota: expect.stringContaining("No des precio") }]);
    const dieciseis = consultarCartuchos(inv(), dicc, "cal. 16", LUNES);
    expect(dieciseis).toMatchObject({ vigente: true, disponibles: [], agotados: ["Calibre 16 Águila carga alta munición 4"] });
    expect(JSON.stringify(dieciseis)).not.toMatch(/475|19/);
    const veintidos = consultarCartuchos(inv(), dicc, ".22 LR", LUNES);
    expect(veintidos).toMatchObject({ disponibles: [{ nombre: ".22 LR Águila", piezas_por_caja: 50, precio_caja: 250 }] });
    expect(JSON.stringify(veintidos)).not.toContain("500");
  });

  it("inventario de más de un día hábil, o sin inventario: no confirma nada", () => {
    expect(consultarCartuchos(inv(), dicc, "12", LUNES + DIA).vigente).toBe(true); // martes: 1 día hábil
    expect(consultarCartuchos(inv(), dicc, "12", LUNES + 2 * DIA)).toMatchObject({ vigente: false }); // miércoles
    expect(consultarCartuchos(inv(LUNES - 2 * DIA), dicc, "12", LUNES).vigente).toBe(true); // subido el sábado, hoy lunes
    expect(consultarCartuchos(inv(LUNES - 3 * DIA), dicc, "12", LUNES).vigente).toBe(false); // subido el viernes
    expect(consultarCartuchos(null, dicc, "12", LUNES)).toMatchObject({ vigente: false, instruccion: expect.stringContaining("pasar_al_dueno") });
    expect(diasHabilesDesde(LUNES, LUNES)).toBe(0);
  });

  it("fecha de llegada: solo la que programó el dueño, y solo si no ha pasado", () => {
    const ll = [
      { calibre: "16", fecha: "2026-12-30", nota: "munición 4, 6 y 7" },
      { calibre: "16", fecha: "2026-12-10" }, // ya pasó
      { calibre: "20", fecha: "2026-12-21" }, // hoy
    ];
    const r16 = consultarCartuchos(inv(), dicc, "16", LUNES, ll);
    expect(r16).toMatchObject({ llegada_programada: ["miércoles 30 de diciembre (munición 4, 6 y 7)"], instruccion: expect.stringContaining("puedes decir esa fecha") });
    expect(consultarCartuchos(inv(), dicc, "20", LUNES, ll)).toMatchObject({ llegada_programada: ["lunes 21 de diciembre"] });
    const r12 = consultarCartuchos(inv(), dicc, "12", LUNES, ll);
    if (!r12.vigente) throw new Error();
    expect(r12.llegada_programada).toBeUndefined();
    expect(r12.instruccion).toContain("no prometas ni estimes ninguna fecha");
    expect(validarLlegadas({ llegadas: [{ calibre: "16", fecha: "2026-12-30", nota: " posta   en enero ", otro: 1 }] })).toEqual([{ calibre: "16", fecha: "2026-12-30", nota: "posta en enero" }]);
    expect(validarLlegadas({ llegadas: [{ calibre: "99", fecha: "2026-12-30" }] })).toHaveProperty("error");
    expect(validarLlegadas({ llegadas: [{ calibre: "16", fecha: "30/12/2026" }] })).toHaveProperty("error");
  });

  it("agrupa claves y entiende cómo piden el calibre", () => {
    expect(["12VE7 28", "410AV00B", "LRAV NIQ", "22WIMA", "380AAG", "38SPLPMC", "3006", "22-250", "300WIN HORN", "270", "BLACK"].map(calibreDeClave)).toEqual(
      ["12", "410", "22", "22 magnum", "380", "38 especial", "30-06", "22-250", "300 win mag", "270", "22"],
    );
    expect(["Calibre 16", "cal. 20", ".410", "del 12", "22 lr", ".380", "38 spl", "30-06", "22-250", "223", "parque 25"].map(normalizarCalibre)).toEqual(
      ["16", "20", "410", "12", "22", "380", "38 especial", "30-06", "22-250", "223", "25"],
    );
  });

  it("todo calibre del diccionario está en la lista de la página", () => {
    const d = leerDiccionario(DICCIONARIO_CSV);
    for (const c of Object.keys(d)) if (d[c].usar) expect(CALIBRES as readonly string[], c).toContain(calibreDeClave(c));
  });

  it("el diccionario del repo se lee y no deja usar claves por confirmar", () => {
    const d = leerDiccionario(DICCIONARIO_CSV);
    expect(Object.keys(d).length).toBeGreaterThan(150);
    expect(d["12SAGABUCK"]).toMatchObject({ usar: true, caja: 10 });
    for (const c of ["12SPR632", "12SPR728", "12EGPLD736", "12EGPCD936", "12BORP736"]) expect(d[c].usar && !d[c].porConfirmar, c).toBe(false);
    // Repetidas: vale el renglón normal, no el de venta especial.
    expect(d["12EG732"]).toMatchObject({ usar: true, porConfirmar: false, caja: 25 });
    expect(d["20EG729"].usar).toBe(true);
    expect(d["12EG829"].usar).toBe(false);
    expect(d["12BULL632"]).toMatchObject({ usar: true, porConfirmar: false, nombre: "Calibre 12, munición 6, 32 g, Bull" });
    expect(d["BLACK"].porConfirmar).toBe(true); // nombre "¿?"
    expect(d["LRAV500"].caja).toBe(500);
    expect(d["223REM"].caja).toBe(50);
  });

  it("valida lo que sube la página", () => {
    const ok = validarSubida({ hoja: "DICIEMBRE 2026", renglones: Array.from({ length: 30 }, (_, i) => ({ c: `k${i}`, e: i, p: 5, costo: 3 })) });
    expect("error" in ok).toBe(false);
    if (!("error" in ok)) expect(ok.renglones[0]).toEqual({ c: "K0", e: 0, p: 5 }); // lo que no es c, e, p se descarta
    expect(validarSubida({ hoja: "x", renglones: [] })).toHaveProperty("error");
    expect(validarSubida({ hoja: "x", renglones: Array.from({ length: 30 }, () => ({ c: "a", e: 1, p: -1 })) })).toHaveProperty("error");
  });
});

describe("la herramienta en el agente", () => {
  it("consultar_cartuchos llega a Claude con lo que da el inventario; sin inventario, pide pasar a una persona", async () => {
    const claude = claudeConGuion([herramienta("consultar_cartuchos", { calibre: "12" }), texto("Sí hay Saga munición 7: $440 la caja de 25.")]);
    const pedidos: string[] = [];
    const v = await atender(
      { llamar: claude, tienda: tiendaFalsa([]), modelo: "m", cartuchos: async (c) => (pedidos.push(c), { vigente: true, disponibles: [{ nombre: "Saga", precio_caja: 440 }] }) },
      { historial: [], nuevos: "¿tienen del 12 en 7?", contexto: "Ahora: lunes." },
    );
    expect(pedidos).toEqual(["12"]);
    expect(v.resultado).toMatchObject({ accion: "responder", linksPago: [] });
    expect(v.consultoProductos).toBe(false); // sin seguimiento de venta
    expect(JSON.stringify(claude.llamadas[1].messages.at(-1))).toContain("440");

    const claude2 = claudeConGuion([herramienta("consultar_cartuchos", { calibre: "12" }), texto("ok")]);
    await atender({ llamar: claude2, tienda: tiendaFalsa([]), modelo: "m" }, { historial: [], nuevos: "x", contexto: "c" });
    expect(JSON.stringify(claude2.llamadas[1].messages.at(-1))).toContain("pasar_al_dueno");
  });
});

describe("resumen de la semana", () => {
  it("clasifica quién habla, quita enlaces de adjuntos y respeta la fecha de corte", async () => {
    const { resumirMensajes, bajarSemana } = await import("../src/resumen");
    const data = [
      { timestamp: "200", from: "5217771112222", kapso: { direction: "inbound", content: "¿Tienen del 16?", contact_name: "Ana" }, referral: { headline: "Alcampo Cuernavaca" } },
      { timestamp: "201", to: "527771112222", kapso: { direction: "outbound", origin: "business_app", content: "¡Hola! Aquí Alcampo Cuernavaca. Cuéntanos" } },
      { timestamp: "202", to: "527771112222", kapso: { direction: "outbound", origin: "cloud_api", content: "Está agotado." } },
      { timestamp: "203", to: "527771112222", kapso: { direction: "outbound", origin: "business_app", content: "Llega el 30" } },
      { timestamp: "204", from: "5217771112222", kapso: { direction: "inbound", content: "Audio attached (a.ogg) [Size] URL: https://x/y  Transcript: gracias" } },
      { timestamp: "50", from: "5217771112222", kapso: { direction: "inbound", content: "viejo" } },
    ];
    const r = resumirMensajes(data, 100);
    expect(r.map((m) => [m.q, m.x])).toEqual([["cliente", "¿Tienen del 16?"], ["auto", "¡Hola! Aquí Alcampo Cuernavaca. Cuéntanos"], ["agente", "Está agotado."], ["dueno", "Llega el 30"], ["cliente", "[audio] gracias"]]);
    expect(r[0]).toMatchObject({ chat: "2222", nombre: "Ana", anuncio: "Alcampo Cuernavaca" });
    expect(JSON.stringify(r)).not.toMatch(/https:|521777/);
    const pedidas: string[] = [];
    const fn = (async (u: string) => (pedidas.push(u), new Response(JSON.stringify({ data, meta: { has_next: true } })))) as unknown as typeof fetch;
    expect(await bajarSemana("https://k", "1", "llave", 100, fn)).toHaveLength(5);
    expect(pedidas).toHaveLength(1); // se detiene al llegar a mensajes anteriores al corte
  });
});

describe("página /inventario", () => {
  it("su JavaScript es válido y trae las tres secciones", async () => {
    const { paginaInventario } = await import("../src/cartuchos/pagina");
    const h = paginaInventario();
    const js = h.split("<script>")[1].split("</script>")[0];
    expect(() => new Function(js)).not.toThrow(); // solo compila; no se ejecuta
    for (const t of ["Subir inventario", "Fechas de llegada", "Resumen de la semana", 'value="410"']) expect(h).toContain(t);
  });
});
