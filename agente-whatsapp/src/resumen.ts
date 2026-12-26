// Resumen de las pláticas de la semana para la página /inventario: lo que
// escribió cada cliente, lo que contestó el agente y lo que contestó el dueño
// desde el celular. Sale de los mensajes que guarda Kapso; no se guarda aquí.

export interface MensajeResumen {
  chat: string; // últimos 4 dígitos
  nombre: string | null;
  t: number; // segundos
  q: "cliente" | "agente" | "dueno" | "auto";
  x: string;
  anuncio?: string;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function resumirMensajes(data: any[], desdeSeg: number): MensajeResumen[] {
  const out: MensajeResumen[] = [];
  for (const m of data ?? []) {
    const k = m?.kapso ?? {};
    const t = Number(m?.timestamp ?? 0);
    if (!t || t < desdeSeg) continue;
    const entrante = k.direction === "inbound";
    const numero = String(entrante ? m.from : m.to ?? "").replace(/\D/g, "");
    let x = String(k.content ?? m?.text?.body ?? m?.type ?? "");
    // Adjuntos: solo el tipo (y la transcripción del audio si viene), sin enlaces.
    const adj = /^(Image|Audio|Video|Sticker|Document) attached/.exec(x);
    if (adj) {
      const tr = /Transcript:\s*([\s\S]*)$/.exec(x)?.[1]?.trim();
      const tipo = { Image: "foto", Audio: "audio", Video: "video", Sticker: "sticker", Document: "documento" }[adj[1] as "Image"];
      x = `[${tipo}]${tr ? ` ${tr}` : ""}`;
    } else if (/Unsupported message/.test(x)) x = "[mensaje no soportado]";
    const q: MensajeResumen["q"] = entrante ? "cliente" : k.origin === "cloud_api" ? "agente" : /Aquí Alcampo Cuernavaca/.test(x) ? "auto" : "dueno";
    const ref = m?.referral ?? k.referral;
    out.push({ chat: numero.slice(-4), nombre: entrante ? (k.contact_name ?? null) : null, t, q, x: x.slice(0, 1500), ...(ref?.headline ? { anuncio: String(ref.headline).slice(0, 80) } : {}) });
  }
  return out.sort((a, b) => a.t - b.t);
}

/** Baja de Kapso los mensajes desde `desdeSeg` (más nuevos primero, por páginas). */
export async function bajarSemana(base: string, phoneNumberId: string, apiKey: string, desdeSeg: number, fetchFn: typeof fetch = fetch): Promise<MensajeResumen[]> {
  const todos: any[] = [];
  for (let p = 1; p <= 15; p++) {
    const r = await fetchFn(`${base}/platform/v1/whatsapp/messages?phone_number_id=${phoneNumberId}&per_page=100&page=${p}`, { headers: { "x-api-key": apiKey } });
    if (!r.ok) throw new Error(`Kapso respondió ${r.status}`);
    const d = (await r.json()) as { data?: any[]; meta?: { has_next?: boolean } };
    const data = d.data ?? [];
    todos.push(...data);
    if (!data.length || !d.meta?.has_next || Math.min(...data.map((m) => Number(m?.timestamp ?? 0))) < desdeSeg) break;
  }
  return resumirMensajes(todos, desdeSeg);
}
