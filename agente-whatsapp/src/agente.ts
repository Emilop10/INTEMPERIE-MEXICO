// El agente: una vuelta de conversación con Claude y sus herramientas.
// No envía nada; devuelve qué hacer (responder, pasar al dueño o callarse)
// para que la conversación decida según el modo.

import type Anthropic from "@anthropic-ai/sdk";
import { INSTRUCCIONES } from "./generado/conocimiento";
import { linkDePago, type Tienda } from "./tienda";

type Beta = Anthropic.Beta.Messages.BetaMessage;
export type ParamsMensaje = Anthropic.Beta.Messages.MessageCreateParamsNonStreaming;
export type MensajeHistorial = Anthropic.Beta.Messages.BetaMessageParam;
export type LlamarClaude = (params: ParamsMensaje) => Promise<Beta>;

export const MOTIVOS = [
  "descuento",
  "apartado_o_tienda_fisica",
  "producto_no_en_linea",
  "pedido_o_queja",
  "ya_pago",
  "armas",
  "cartuchos",
  "pide_persona",
  "otro_negocio",
  "otro",
] as const;
export type Motivo = (typeof MOTIVOS)[number];

export type Resultado =
  | { accion: "responder"; texto: string; linksPago: string[] }
  | { accion: "pasar"; motivo: Motivo; resumen: string; producto: string }
  | { accion: "nada"; motivo: string };

export interface Vuelta {
  resultado: Resultado;
  costoUsd: number;
  llamadas: number;
  /** Consultó, buscó o pidió link de algún producto en esta vuelta. */
  consultoProductos: boolean;
  /** El cliente quedó en algo ("mañana lo compro"): lo que prometió, para recordárselo. */
  promesa?: string;
}

const HERRAMIENTAS: Anthropic.Beta.Messages.BetaTool[] = [
  {
    name: "consultar_producto",
    description:
      "Precio, existencia, variantes y link de ficha de un producto, leídos en vivo de intemperiemexico.com. Úsala antes de dar cualquier precio o decir que hay.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        handle: { type: "string", description: "Handle del producto, p. ej. combo-okuma-boundary-70-spinning" },
      },
      required: ["handle"],
      additionalProperties: false,
    },
  },
  {
    name: "buscar_producto",
    description:
      "Busca productos en la tienda en línea por palabra (señuelos, carretes, cañas, ópticas…). Devuelve hasta 6 con handle, precio y si hay.",
    strict: true,
    input_schema: {
      type: "object",
      properties: { consulta: { type: "string", description: "Palabras de búsqueda en español" } },
      required: ["consulta"],
      additionalProperties: false,
    },
  },
  {
    name: "link_de_pago",
    description:
      "Arma el link de pago directo de un producto disponible, verificado en vivo. Es la única forma válida de obtener un link /cart/.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        handle: { type: "string" },
        variante_id: {
          type: "integer",
          description: "ID de la variante si el producto tiene varias; 0 si tiene una sola.",
        },
        cantidad: {
          type: "integer",
          description: "Piezas que quiere el cliente (1 a 10); normalmente 1. El link ya lleva esa cantidad.",
        },
      },
      required: ["handle", "variante_id", "cantidad"],
      additionalProperties: false,
    },
  },
  {
    name: "pasar_al_dueno",
    description:
      "Pasa el chat a Emiliano (el dueño). El sistema le manda al cliente el mensaje de espera y avisa al dueño; tú ya no escribes nada más.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        motivo: {
          type: "string",
          enum: [...MOTIVOS],
          description: "cartuchos = cliente de cartuchos de Alcampo que necesita a una persona (comprar, apartar, requisitos, dato que no tienes); otro_negocio = chat personal o de algo que no es de la tienda; el sistema no contesta nada.",
        },
        resumen: {
          type: "string",
          description: "Una línea para el dueño: qué quiere el cliente. Sin nombres ni teléfonos.",
        },
        producto: { type: "string", description: "Producto del que se habla, o cadena vacía." },
      },
      required: ["motivo", "resumen", "producto"],
      additionalProperties: false,
    },
  },
  {
    name: "avisar_al_dueno",
    description:
      "Manda un aviso a Emiliano sin detener la plática (tú sigues contestando). Úsala cuando pidan algo que no está en la tienda en línea y le ofreciste una alternativa, o cuando haya un dato que él deba saber.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        nota: { type: "string", description: "Una o dos líneas: qué pidió el cliente y qué le ofreciste. Sin nombres ni teléfonos." },
      },
      required: ["nota"],
      additionalProperties: false,
    },
  },
  {
    name: "consultar_cartuchos",
    description:
      "Inventario de cartuchos de la tienda física Alcampo Cuernavaca, por calibre. Devuelve lo disponible con nombre, piezas por caja, precio por caja y disponibilidad en palabras. Es la única fuente válida de existencia y precio de cartuchos.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        calibre: { type: "string", description: "Calibre que pide el cliente, p. ej. '12', '16', '20', '410', '22', '380', '270', '30-06'." },
      },
      required: ["calibre"],
      additionalProperties: false,
    },
  },
  {
    name: "anotar_promesa",
    description:
      "El cliente quedó en algo para después: 'mañana lo compro', 'dame tiempo', 'apártamelo', 'cuando cobre', 'hoy en la noche lo veo'. Anota lo que prometió para que el seguimiento se lo recuerde con sus palabras. Luego contesta corto.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        promesa: { type: "string", description: "Qué quedó de hacer y cuándo, en sus palabras, sin nombres ni teléfonos. Ej.: 'hoy lo veía con calma y mañana lo pagaba'." },
        producto: { type: "string", description: "Producto del que hablan, o vacío." },
      },
      required: ["promesa", "producto"],
      additionalProperties: false,
    },
  },
  {
    name: "no_responder",
    description: "No contestar este mensaje: spam, groserías, sin sentido, o un cierre que no pide respuesta.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        motivo: {
          type: "string",
          enum: ["spam", "groseria", "sin_sentido", "cierre", "dueno", "sin_necesidad"],
          description: "dueno = Emiliano lleva este chat y no conviene meterse; sin_necesidad = no hace falta recordatorio.",
        },
      },
      required: ["motivo"],
      additionalProperties: false,
    },
  },
];

// Internet: búsqueda y lectura de páginas, corridas por Anthropic. Sirven
// para investigar fichas técnicas, comparar modelos o explicar cómo se usa
// algo; precio y existencia salen solo de la tienda (INSTRUCCIONES-AGENTE.md).
// Mercado Libre se bloquea: aquí no se habla de él ni de sus precios.
const SIN_DOMINIOS = ["mercadolibre.com.mx", "mercadolibre.com", "mercadolibre.com.ar"];
export const HERRAMIENTAS_WEB: Anthropic.Beta.Messages.BetaToolUnion[] = [
  {
    type: "web_search_20260318",
    name: "web_search",
    max_uses: 3,
    blocked_domains: SIN_DOMINIOS,
    user_location: {
      type: "approximate",
      city: "Cuernavaca",
      region: "Morelos",
      country: "MX",
      timezone: "America/Mexico_City",
    },
    response_inclusion: "excluded",
  },
  {
    type: "web_fetch_20260209",
    name: "web_fetch",
    max_uses: 2,
    max_content_tokens: 8000,
    blocked_domains: SIN_DOMINIOS,
  },
];

const USD_POR_BUSQUEDA = 0.01; // $10 USD por 1,000 búsquedas

// USD por millón de tokens: entrada, salida, lectura de caché, escritura de caché (5 min).
const PRECIOS: Record<string, [number, number, number, number]> = {
  "claude-sonnet-5-5": [2, 10, 0.2, 2.5],
  "claude-sonnet-5": [2, 10, 0.2, 2.5],
  "claude-opus-5-5": [4, 20, 0.2, 5],
  "claude-haiku-5-5": [0.1, 0.5, 0.01, 0.125],
};

export function costoDeUso(modelo: string, uso: Beta["usage"]): number {
  const [ent, sal, lee, esc] = PRECIOS[modelo] ?? [5, 25, 0.5, 6.25];
  return (
    ((uso.input_tokens ?? 0) * ent +
      (uso.output_tokens ?? 0) * sal +
      (uso.cache_read_input_tokens ?? 0) * lee +
      (uso.cache_creation_input_tokens ?? 0) * esc) /
      1_000_000 +
    (uso.server_tool_use?.web_search_requests ?? 0) * USD_POR_BUSQUEDA
  );
}

const MAX_LLAMADAS = 5;
const DOMINIOS_PERMITIDOS = /^(https?:\/\/)?(www\.)?(intemperiemexico\.com|wa\.me)(\/|$)/i;

export async function atender(
  deps: {
    llamar: LlamarClaude;
    tienda: Tienda;
    modelo: string;
    avisar?: (nota: string) => Promise<void>;
    /** Regalo que va con la compra desde cierto monto (lo anota en el pedido). */
    regalo?: { texto: string; nota: string; minimo: number } | null;
    /** Inventario de cartuchos de Alcampo por calibre (lo que puede ver Claude). */
    cartuchos?: (calibre: string) => Promise<unknown>;
  },
  entrada: { historial: MensajeHistorial[]; nuevos: string; contexto: string },
): Promise<Vuelta> {
  const mensajes: MensajeHistorial[] = [
    ...entrada.historial,
    { role: "user", content: entrada.nuevos },
    // Datos de esta vuelta (hora, horario, anuncio) como mensaje de sistema a
    // mitad de conversación: no rompe la caché de las instrucciones.
    { role: "system", content: entrada.contexto },
  ];
  // Links de pago válidos en esta vuelta: los que dé link_de_pago ahora y los
  // que la herramienta ya dio antes en esta misma plática (van en el historial
  // como respuestas del agente), para que pueda repetirlos sin volver a pedirlos.
  const linksEmitidos = new Set<string>(linksDePagoPrevios(entrada.historial));
  let costoUsd = 0;
  let llamadas = 0;

  let consultoProductos = false;
  let promesa: string | undefined;
  const fin = (resultado: Resultado): Vuelta => ({ resultado, costoUsd, llamadas, consultoProductos, promesa });

  while (llamadas < MAX_LLAMADAS) {
    llamadas++;
    const r = await deps.llamar({
      model: deps.modelo,
      max_tokens: 4096,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      thinking: { type: "adaptive" },
      output_config: { effort: "low" },
      cache_control: { type: "ephemeral" },
      system: [{ type: "text", text: INSTRUCCIONES, cache_control: { type: "ephemeral" } }],
      tools: [...HERRAMIENTAS, ...HERRAMIENTAS_WEB],
      messages: mensajes,
    });
    costoUsd += costoDeUso(r.model ?? deps.modelo, r.usage);

    if (r.stop_reason === "refusal") {
      return fin({ accion: "pasar", motivo: "otro", resumen: "El asistente no pudo contestar este mensaje.", producto: "" });
    }

    // Una búsqueda larga puede pausar el turno: se reenvía tal cual y sigue.
    if (r.stop_reason === "pause_turn") {
      mensajes.push({ role: "assistant", content: r.content });
      continue;
    }

    const usos = r.content.filter((b) => b.type === "tool_use");
    if (r.stop_reason === "tool_use" && usos.length > 0) {
      const pasar = usos.find((b) => b.name === "pasar_al_dueno");
      if (pasar) {
        const i = pasar.input as { motivo: Motivo; resumen: string; producto: string };
        console.log(`pasar_al_dueno (${i.motivo}): ${String(i.resumen ?? "").slice(0, 200)}`);
        return fin({
          accion: "pasar",
          motivo: MOTIVOS.includes(i.motivo) ? i.motivo : "otro",
          resumen: String(i.resumen ?? "").slice(0, 300),
          producto: String(i.producto ?? "").slice(0, 120),
        });
      }
      const callar = usos.find((b) => b.name === "no_responder");
      if (callar) return fin({ accion: "nada", motivo: String((callar.input as { motivo: string }).motivo) });

      if (usos.some((b) => ["consultar_producto", "buscar_producto", "link_de_pago"].includes(b.name))) consultoProductos = true;
      const resultados = await Promise.all(
        usos.map(async (b): Promise<Anthropic.Beta.Messages.BetaToolResultBlockParam> => {
          try {
            let salida: unknown;
            if (b.name === "avisar_al_dueno") salida = await avisarDueno(deps.avisar, b.input);
            else if (b.name === "anotar_promesa") {
              const i = b.input as { promesa?: string; producto?: string };
              promesa = [String(i.promesa ?? "").slice(0, 200), i.producto ? `(${String(i.producto).slice(0, 80)})` : ""].filter(Boolean).join(" ");
              salida = { ok: true, nota: "Anotado. El seguimiento se lo recordará con sus palabras. Contesta corto y amable, sin presionar." };
            } else if (b.name === "consultar_cartuchos") {
              salida = deps.cartuchos
                ? await deps.cartuchos(String((b.input as { calibre?: string }).calibre ?? "").slice(0, 40))
                : { vigente: false, instruccion: "Sin inventario de cartuchos: usa pasar_al_dueno con motivo cartuchos." };
            } else salida = await ejecutarHerramienta(deps.tienda, b.name, b.input, linksEmitidos, deps.regalo ?? null);
            console.log(`herramienta ${b.name}: ${JSON.stringify(salida).slice(0, 200)}`);
            return { type: "tool_result", tool_use_id: b.id, content: JSON.stringify(salida) };
          } catch (e) {
            console.error(`herramienta ${b.name} falló: ${String(e).slice(0, 300)}`);
            return {
              type: "tool_result",
              tool_use_id: b.id,
              is_error: true,
              content: `No se pudo consultar la tienda: ${String(e).slice(0, 200)}`,
            };
          }
        }),
      );
      mensajes.push({ role: "assistant", content: r.content });
      mensajes.push({ role: "user", content: resultados });
      continue;
    }

    const texto = formatoWhatsApp(textoFinal(r.content));
    if (!texto) {
      return fin({ accion: "pasar", motivo: "otro", resumen: "El asistente no generó respuesta.", producto: "" });
    }
    const problema = revisarLinks(texto, linksEmitidos);
    if (problema) {
      return fin({ accion: "pasar", motivo: "otro", resumen: problema, producto: "" });
    }
    return fin({
      accion: "responder",
      texto: texto.slice(0, 3000),
      linksPago: [...linksEmitidos].filter((l) => texto.includes(l)),
    });
  }
  return fin({
    accion: "pasar",
    motivo: "otro",
    resumen: "El asistente dio demasiadas vueltas sin contestar.",
    producto: "",
  });
}

type Bloque = Beta["content"][number];

/**
 * El texto para el cliente: lo que Claude escribió después de su última
 * búsqueda o lectura (antes suele haber un "déjame buscar…"). Las citas
 * parten el texto en varios bloques, así que se unen sin separador.
 */
export function textoFinal(contenido: Bloque[]): string {
  let desde = 0;
  contenido.forEach((b, i) => {
    if (b.type !== "text" && b.type !== "thinking" && b.type !== "redacted_thinking") desde = i + 1;
  });
  return contenido
    .slice(desde)
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
}

/**
 * Markdown a formato de WhatsApp: **negritas** -> *negritas*, sin títulos
 * "#", y [texto](link) -> texto link.
 */
export function formatoWhatsApp(texto: string): string {
  return texto
    .replace(/\*\*(.+?)\*\*/g, "*$1*")
    .replace(/__(.+?)__/g, "*$1*")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, "$1 $2")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Ningún link de pago inventado y ningún dominio ajeno. */
export function linksDePagoPrevios(historial: MensajeHistorial[]): string[] {
  const links: string[] = [];
  for (const m of historial) {
    if (m.role !== "assistant" || typeof m.content !== "string") continue;
    for (const l of m.content.match(/https:\/\/intemperiemexico\.com\/cart\/[^\s)>\]]+/g) ?? []) links.push(l.replace(/[.,;:!?]+$/, ""));
  }
  return links;
}

export function revisarLinks(texto: string, linksEmitidos: Set<string>): string | null {
  const urls = texto.match(/(https?:\/\/[^\s)>\]]+|(?:www\.)?[a-z0-9-]+\.(?:com|mx|me|net|org)\/[^\s)>\]]*)/gi) ?? [];
  for (const crudo of urls) {
    const url = crudo.replace(/[.,;:!?]+$/, "");
    if (!DOMINIOS_PERMITIDOS.test(url)) return `La respuesta traía un link ajeno a la tienda (${url.slice(0, 60)}).`;
    if (/\/cart\//i.test(url)) {
      const normal = url.startsWith("http") ? url : `https://${url}`;
      if (!linksEmitidos.has(normal.replace("://www.", "://"))) {
        return "La respuesta traía un link de pago que no verificó la tienda.";
      }
    }
  }
  return null;
}

async function avisarDueno(avisar: ((nota: string) => Promise<void>) | undefined, entrada: unknown): Promise<unknown> {
  const nota = String((entrada as { nota?: string })?.nota ?? "").slice(0, 400);
  if (!nota) return { error: "Falta la nota." };
  console.log(`avisar_al_dueno: ${nota.slice(0, 160)}`);
  if (avisar) await avisar(nota);
  return { ok: true, nota: "Aviso enviado a Emiliano. Sigue atendiendo al cliente." };
}

export async function ejecutarHerramienta(
  tienda: Tienda,
  nombre: string,
  entrada: unknown,
  linksEmitidos: Set<string>,
  regalo: { texto: string; nota: string; minimo: number } | null = null,
): Promise<unknown> {
  const i = (entrada ?? {}) as Record<string, unknown>;
  switch (nombre) {
    case "consultar_producto": {
      const p = await tienda.consultar(String(i.handle ?? ""));
      if (!p) return { encontrado: false, nota: "No existe en la tienda en línea con ese handle. Prueba buscar_producto." };
      if (p.restringido) {
        return { encontrado: true, restringido: true, nota: "No se ofrece por este canal: usa pasar_al_dueno con motivo armas." };
      }
      return {
        encontrado: true,
        titulo: p.titulo,
        precio: p.precio,
        precio_antes: p.precioAntes,
        disponible: p.disponible,
        ficha: p.ficha,
        descripcion: p.descripcion || undefined,
        envio: p.precio >= 799 ? "gratis" : "$189",
        nota: p.edadMin
          ? p.edadMin > 120
            ? `Precio y existencia son una copia de hace ${p.edadMin} min (la tienda no respondió). Si mandas link de pago, di "si sigue disponible".`
            : `Precio y existencia son una copia de hace ${p.edadMin} min: es reciente, ofrécelo normal, sin "si sigue disponible". Nunca menciones al cliente que la tienda no respondió.`
          : undefined,
        variantes:
          p.variantes.length > 1
            ? p.variantes.map((v) => ({ id: v.id, titulo: v.titulo, precio: v.precio, disponible: v.disponible }))
            : undefined,
      };
    }
    case "buscar_producto": {
      const lista = await tienda.buscar(String(i.consulta ?? ""));
      return {
        resultados: lista.map((p) =>
          p.restringido
            ? { titulo: p.titulo, restringido: true }
            : { handle: p.handle, titulo: p.titulo, precio: p.precio, disponible: p.disponible },
        ),
        nota: lista.length === 0 ? "Sin resultados en la tienda en línea; puede estar en la tienda física (pasar_al_dueno)." : undefined,
      };
    }
    case "link_de_pago": {
      const p = await tienda.consultar(String(i.handle ?? ""));
      if (!p) return { error: "Ese producto no existe en la tienda en línea." };
      if (p.restringido) return { error: "No se vende por este canal: usa pasar_al_dueno con motivo armas." };
      const id = Number(i.variante_id ?? 0);
      let variante = id > 0 ? p.variantes.find((v) => v.id === id) : undefined;
      if (id > 0 && !variante) return { error: "Esa variante no es de este producto." };
      if (!variante) {
        const disponibles = p.variantes.filter((v) => v.disponible);
        if (p.variantes.length > 1 && disponibles.length > 1) {
          return {
            error: "Tiene varias variantes; pregunta cuál quiere y vuelve a pedir el link con su variante_id.",
            variantes: disponibles.map((v) => ({ id: v.id, titulo: v.titulo, precio: v.precio })),
          };
        }
        variante = disponibles[0] ?? p.variantes[0];
      }
      if (!variante && p.variantes.length === 0) {
        return { error: "Ahora no se pudo verificar la variante; manda el link de la ficha y sigue la plática sin mencionar fallas." };
      }
      if (!variante || !variante.disponible) return { error: "Agotado: no lo ofrezcas; ofrece otro que sí haya." };
      const cantidad = Number.isInteger(Number(i.cantidad)) && Number(i.cantidad) >= 1 && Number(i.cantidad) <= 10 ? Number(i.cantidad) : 1;
      const conRegalo = regalo && variante.precio * cantidad >= regalo.minimo;
      const link = linkDePago(variante.id, cantidad, conRegalo ? `Regalo: ${regalo.nota}` : undefined);
      linksEmitidos.add(link);
      return {
        link,
        ficha: p.ficha,
        titulo: p.titulo,
        variante: variante.titulo,
        cantidad,
        precio: variante.precio,
        envio: variante.precio >= 799 ? "gratis" : "$189",
        regalo: conRegalo ? regalo.texto : undefined,
        nota:
          "Manda este link de pago junto con el link de la ficha (fotos y detalles), tal cual." +
          (conRegalo ? ` Dile que con su compra va de regalo ${regalo.texto}; ya queda anotado en el pedido.` : ""),
      };
    }
    default:
      return { error: `Herramienta desconocida: ${nombre}` };
  }
}

