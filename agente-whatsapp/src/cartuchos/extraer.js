// Saca del Excel de inventario SOLO clave, existencia y precio de venta por
// pieza. Corre en el navegador del dueño (página /inventario), así que los
// costos, márgenes y utilidades del archivo nunca salen de su computadora.
// Es JavaScript puro y sin dependencias: la página lo incrusta tal cual y las
// pruebas lo importan. Recibe las hojas ya leídas como matrices de celdas.

const MESES = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];

/** Nombre de la hoja del mes en curso, p. ej. "DICIEMBRE 2026". */
export function hojaDelMes(anio, mes) {
  return `${MESES[mes - 1]} ${anio}`;
}

const limpio = (v) => String(v ?? "").replace(/\s+/g, " ").trim();
const numero = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);

/**
 * @param {unknown[][]} filas matriz de la hoja del mes (fila 1 = índice 0)
 * @returns {{ renglones: {c: string, e: number, p: number}[], avisos: string[] }}
 */
export function extraerInventario(filas) {
  const avisos = [];
  // Encabezados en la fila 3, buscados por nombre (las letras cambian entre
  // meses). "INVENTARIO" exacto: no "INVENTARIO ACTUAL" (pesos) ni "INVENTARIO
  // CON DRR". "PRECIO VTA" en mayúsculas: no la columna "precio vta".
  const encabezados = (filas[2] ?? []).map(limpio);
  const colInv = encabezados.indexOf("INVENTARIO");
  const colPrecio = encabezados.indexOf("PRECIO VTA");
  if (colInv < 0 || colPrecio < 0) {
    throw new Error('No encontré las columnas "INVENTARIO" y "PRECIO VTA" en la fila 3 de la hoja.');
  }
  const vistos = new Map();
  const renglones = [];
  for (let i = 4; i < filas.length; i++) {
    const fila = filas[i] ?? [];
    const clave = limpio(fila[0]).toUpperCase();
    if (!clave) continue; // subtotales y renglones sin clave
    // Venta especial a costo: se ignora el renglón completo (no la clave).
    if (fila.some((c) => typeof c === "string" && limpio(c).toUpperCase() === "IÑ")) continue;
    const e = numero(fila[colInv]);
    const p = numero(fila[colPrecio]);
    if (e === null || p === null || p <= 0) {
      avisos.push(`${clave}: sin existencia o precio legible; no se subió.`);
      continue;
    }
    if (vistos.has(clave)) {
      // Clave repetida sin "IÑ": no se adivina cuál vale; se quitan las dos.
      avisos.push(`${clave}: clave repetida; no se subió ninguna de las dos.`);
      const previo = vistos.get(clave);
      if (previo >= 0) renglones[previo] = null;
      vistos.set(clave, -1);
      continue;
    }
    vistos.set(clave, renglones.length);
    renglones.push({ c: clave, e: Math.max(0, Math.round(e)), p: Math.round(p * 10000) / 10000 });
  }
  return { renglones: renglones.filter(Boolean), avisos };
}
