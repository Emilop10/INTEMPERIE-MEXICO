// Inventario de cartuchos de Alcampo Cuernavaca (la tienda física) para el
// agente. El dueño sube su Excel en /inventario; al servidor solo llegan
// clave, existencia en piezas y precio de venta por pieza (extraer.js). Aquí se
// cruza con el diccionario de claves y se arma lo ÚNICO que ve Claude: nombre
// para el cliente, piezas por caja, precio por caja y disponibilidad en
// palabras. Nunca la clave interna ni la cantidad exacta.

import { horaMexico } from "../util";

export interface Renglon {
  c: string; // clave
  e: number; // existencia en piezas
  p: number; // precio de venta por pieza
}

export interface EntradaDiccionario {
  usar: boolean;
  nombre: string;
  porConfirmar: boolean;
  caja: number; // piezas por caja; 0 = sin dato
}

export type Diccionario = Record<string, EntradaDiccionario>;

export interface InventarioCartuchos {
  ts: number; // cuándo se subió
  hoja: string;
  renglones: Renglon[];
}

/** Calibres que maneja el inventario (nombres de grupo de calibreDeClave). */
export const CALIBRES = ["12", "16", "20", "28", "410", "22", "22 magnum", "25", "32", "380", "38 especial", "223", "243", "270", "308", "30-30", "30-06", "7mm", "30 carabina", "300 win mag", "300 blackout", "22-250"] as const;

/** Fecha de llegada que el dueño programó para un calibre (página /inventario). */
export interface Llegada {
  calibre: string;
  fecha: string; // AAAA-MM-DD
  nota?: string; // p. ej. "munición 4, 6 y 7"
}

export function validarLlegadas(cuerpo: unknown): Llegada[] | { error: string } {
  const lista = (cuerpo as { llegadas?: unknown })?.llegadas;
  if (!Array.isArray(lista) || lista.length > 40) return { error: "Formato inválido." };
  const out: Llegada[] = [];
  for (const x of lista as Array<Record<string, unknown>>) {
    const calibre = String(x?.calibre ?? "");
    const fecha = String(x?.fecha ?? "");
    if (!(CALIBRES as readonly string[]).includes(calibre)) return { error: `Calibre desconocido: ${calibre.slice(0, 20)}` };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || Number.isNaN(Date.parse(`${fecha}T12:00:00Z`))) return { error: `Fecha inválida para el calibre ${calibre}.` };
    const nota = String(x?.nota ?? "").replace(/\s+/g, " ").trim().slice(0, 120);
    out.push(nota ? { calibre, fecha, nota } : { calibre, fecha });
  }
  return out;
}

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** Llegadas vigentes (de hoy en adelante, hora de México) de un calibre, en palabras. */
export function llegadasDe(llegadas: Llegada[], calibre: string, ahora: number): string[] {
  const hoy = horaMexico(ahora).fecha;
  return llegadas
    .filter((l) => l.calibre === calibre && l.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
    .map((l) => {
      const d = new Date(`${l.fecha}T12:00:00Z`);
      return `${DIAS[d.getUTCDay()]} ${d.getUTCDate()} de ${MESES[d.getUTCMonth()]}${l.nota ? ` (${l.nota})` : ""}`;
    });
}

/** Claves que no llevan precio aunque tengan existencia, hasta que el dueño avise. */
export const SIN_PRECIO = new Set(["20AV2B"]);

const POCAS_CAJAS = 5;

/** Lee el CSV del diccionario (clave, usar_en_agente, nombre_cliente, nombre_por_confirmar, piezas_por_caja, origen_caja). */
export function leerDiccionario(csv: string): Diccionario {
  const d: Diccionario = {};
  const lineas = csv.replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.trim());
  for (const linea of lineas.slice(1)) {
    const c = partirCsv(linea);
    const clave = (c[0] ?? "").replace(/\s+/g, " ").trim().toUpperCase();
    if (!clave) continue;
    const nombre = (c[2] ?? "").trim();
    // La columna trae "CONFIRMAR" (o "sí") cuando el nombre no está confirmado; vacía o "no" = confirmado.
    const marca = (c[3] ?? "").trim();
    const porConfirmar = (marca !== "" && !/^no$/i.test(marca)) || /CONFIRMAR|¿/i.test(nombre) || !nombre;
    const entrada = {
      usar: /^s[ií]/i.test((c[1] ?? "").trim()), // "NO: venta especial" no se usa
      nombre,
      porConfirmar,
      caja: Math.max(0, Math.round(Number(c[4]) || 0)),
    };
    // Clave repetida (12EG732, 20EG729): manda el renglón que sí se usa, no el de venta especial.
    if (d[clave]?.usar && !entrada.usar) continue;
    d[clave] = entrada;
  }
  return d;
}

function partirCsv(linea: string): string[] {
  const out: string[] = [];
  let actual = "";
  let comillas = false;
  for (let i = 0; i < linea.length; i++) {
    const ch = linea[i];
    if (comillas) {
      if (ch === '"' && linea[i + 1] === '"') (actual += '"'), i++;
      else if (ch === '"') comillas = false;
      else actual += ch;
    } else if (ch === '"') comillas = true;
    else if (ch === ",") (out.push(actual), (actual = ""));
    else actual += ch;
  }
  out.push(actual);
  return out;
}

/** Calibre al que pertenece una clave, para agrupar. */
export function calibreDeClave(clave: string): string {
  const m = /^(410|12|16|20|28)(?=[A-Z])/.exec(clave);
  if (m) return m[1];
  if (/^22-250/.test(clave)) return "22-250";
  if (/^22WIMA/.test(clave)) return "22 magnum";
  if (/^(LR|LS|LCOL|LMOS|CAV|BLACK$)/.test(clave)) return "22";
  if (/^300 ?BLACK/.test(clave)) return "300 blackout";
  if (/^300 ?WIN/.test(clave)) return "300 win mag";
  if (/^38SPL/.test(clave)) return "38 especial";
  if (/^30CAR/.test(clave)) return "30 carabina";
  const n = /^(380|223|308|270|3030|3006|243|7MM|25|32)/.exec(clave);
  if (n) return n[1] === "3030" ? "30-30" : n[1] === "3006" ? "30-06" : n[1].toLowerCase();
  return "otro";
}

/** Lo que el cliente escribe ("cal. 16", ".380", "22 LR", "30 06") al nombre de grupo. */
export function normalizarCalibre(texto: string): string {
  const t = texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/calibre|cal\.?|del|de la|escopeta|[.#]/g, " ").replace(/\s+/g, " ").trim();
  if (/\b22\s*-?\s*250\b/.test(t)) return "22-250";
  if (/\b22\b.*(mag|wmr|wima)/.test(t)) return "22 magnum";
  if (/\b(22|lr)\b/.test(t) && !/\b223\b/.test(t)) return "22";
  if (/\b300\b.*black/.test(t)) return "300 blackout";
  if (/\b300\b/.test(t)) return "300 win mag";
  if (/\b38\b/.test(t) && !/\b380\b/.test(t)) return "38 especial";
  if (/\b30\s*-?\s*30\b|\b3030\b/.test(t)) return "30-30";
  if (/\b30\s*-?\s*06\b|\b3006\b/.test(t)) return "30-06";
  if (/\b30\b.*(car|m1)/.test(t)) return "30 carabina";
  if (/\b7\s*mm\b/.test(t)) return "7mm";
  const m = /\b(410|12|16|20|28|380|223|308|270|243|25|32)\b/.exec(t);
  return m ? m[1] : "otro";
}

/** Días hábiles (lunes a sábado) completos entre la subida y ahora, en hora de México. */
export function diasHabilesDesde(ts: number, ahora: number): number {
  const DIA = 86_400_000;
  const dia = (t: number) => Date.parse(`${horaMexico(t).fecha}T12:00:00Z`);
  let n = 0;
  for (let d = dia(ts) + DIA; d <= dia(ahora); d += DIA) {
    if (new Date(d).getUTCDay() !== 0) n++; // domingo no cuenta
  }
  return n;
}

export interface ProductoCartucho {
  nombre: string;
  disponibilidad: "disponible" | "pocas cajas";
  piezas_por_caja?: number;
  precio_caja?: number;
  nota?: string;
}

export type RespuestaCartuchos =
  | { vigente: false; instruccion: string }
  | {
      vigente: true;
      calibre: string;
      disponibles: ProductoCartucho[];
      agotados: string[];
      /** Fechas de llegada que programó el dueño para este calibre; si no viene, no hay fecha que dar. */
      llegada_programada?: string[];
      instruccion?: string;
    };

/**
 * Lo que hay de un calibre. Solo nombres para el cliente, precio por caja y
 * disponibilidad en palabras.
 */
export function consultarCartuchos(inv: InventarioCartuchos | null, dicc: Diccionario, calibreTexto: string, ahora: number, llegadas: Llegada[] = []): RespuestaCartuchos {
  if (!inv || !inv.renglones.length) {
    return { vigente: false, instruccion: "No hay inventario de cartuchos cargado: no confirmes existencia ni precio; usa pasar_al_dueno con motivo cartuchos." };
  }
  if (diasHabilesDesde(inv.ts, ahora) > 1) {
    return { vigente: false, instruccion: "El inventario de cartuchos tiene más de un día hábil: no confirmes existencia ni precio; usa pasar_al_dueno con motivo cartuchos." };
  }
  const calibre = normalizarCalibre(calibreTexto);
  const disponibles: ProductoCartucho[] = [];
  const agotados: string[] = [];
  let porConfirmar = 0;
  for (const r of inv.renglones) {
    if (calibreDeClave(r.c) !== calibre) continue;
    const d = dicc[r.c];
    const cajas = d && d.caja > 0 ? Math.floor(r.e / d.caja) : r.e > 0 ? 1 : 0;
    if (!d || !d.usar || d.porConfirmar || d.caja <= 0) {
      if (cajas >= 1) porConfirmar++;
      continue;
    }
    if (cajas < 1) {
      agotados.push(d.nombre);
      continue;
    }
    const p: ProductoCartucho = { nombre: d.nombre, disponibilidad: cajas < POCAS_CAJAS ? "pocas cajas" : "disponible" };
    if (SIN_PRECIO.has(r.c)) p.nota = "No des precio de este producto: pásalo a una persona (pasar_al_dueno, motivo cartuchos).";
    else {
      p.piezas_por_caja = d.caja;
      p.precio_caja = Math.round(r.p * d.caja * 100) / 100;
    }
    disponibles.push(p);
  }
  const notas: string[] = [];
  if (porConfirmar) notas.push(`Hay ${porConfirmar} producto(s) más de este calibre con existencia cuyo nombre está por confirmar. Si lo que pide el cliente está en "agotados", dile que está agotado y ofrécele lo parecido de "disponibles". Solo si pide una marca o producto que no aparece en ninguna de las dos listas, pásalo a una persona en vez de decir que no hay.`);
  const programadas = llegadasDe(llegadas, calibre, ahora);
  if (!disponibles.length && !porConfirmar) notas.push("No hay nada disponible de este calibre. No des precios de lo agotado.");
  notas.push(
    programadas.length
      ? "Emiliano programó llegada para este calibre (llegada_programada): puedes decir esa fecha tal cual, como fecha estimada de llegada a la tienda, y sugerir que escriba ese día antes de venir. No des ninguna otra fecha ni digas qué cantidad llega."
      : "No hay fecha de llegada programada para este calibre: no prometas ni estimes ninguna fecha.",
  );
  return { vigente: true, calibre, disponibles, agotados: agotados.slice(0, 120), llegada_programada: programadas.length ? programadas : undefined, instruccion: notas.join(" ") };
}

/** Valida lo que manda la página de inventario. Devuelve los renglones limpios o un error. */
export function validarSubida(cuerpo: unknown): { hoja: string; renglones: Renglon[] } | { error: string } {
  const b = cuerpo as { hoja?: unknown; renglones?: unknown };
  if (!b || typeof b.hoja !== "string" || !Array.isArray(b.renglones)) return { error: "Formato inválido." };
  if (b.renglones.length < 20 || b.renglones.length > 1000) return { error: `Se esperaban entre 20 y 1000 renglones; llegaron ${b.renglones.length}.` };
  const renglones: Renglon[] = [];
  for (const x of b.renglones as Array<Record<string, unknown>>) {
    const c = typeof x?.c === "string" ? x.c.replace(/\s+/g, " ").trim().toUpperCase() : "";
    const e = Number(x?.e);
    const p = Number(x?.p);
    if (!c || c.length > 24 || !Number.isFinite(e) || !Number.isFinite(p) || e < 0 || p <= 0 || p > 100000) return { error: `Renglón inválido (${String(x?.c).slice(0, 24)}).` };
    renglones.push({ c, e: Math.round(e), p });
  }
  return { hoja: b.hoja.slice(0, 40), renglones };
}
