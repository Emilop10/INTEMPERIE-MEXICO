// Página /inventario: el dueño arrastra su Excel y el navegador saca solo
// clave, existencia y precio de venta (EXTRAER_JS). El archivo completo, con
// costos y márgenes, nunca se envía.
import { EXTRAER_JS } from "../generado/cartuchos";
import { CALIBRES } from "./cartuchos";

export function paginaInventario(): string {
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Inventario de cartuchos</title>
<style>
:root{--fondo:#f6f5f1;--tinta:#1c1b18;--suave:#6b675e;--borde:#d9d5ca;--acento:#2f6b3a;--error:#a3271f;--panel:#fff}
@media(prefers-color-scheme:dark){:root{--fondo:#171613;--tinta:#eceae3;--suave:#a39e92;--borde:#3a372f;--acento:#7fc08a;--error:#ef8a82;--panel:#211f1b}}
*{box-sizing:border-box}body{margin:0;background:var(--fondo);color:var(--tinta);font:16px/1.5 system-ui,sans-serif}
main{max-width:560px;margin:0 auto;padding:24px 16px 48px}h1{font-size:1.4rem;margin:0 0 4px}p{margin:8px 0;color:var(--suave)}
label{display:block;margin:18px 0 6px;font-weight:600}input[type=password]{width:100%;padding:12px;border:1px solid var(--borde);border-radius:8px;background:var(--panel);color:var(--tinta);font-size:16px}
#zona{margin-top:8px;border:2px dashed var(--borde);border-radius:12px;padding:28px 16px;text-align:center;background:var(--panel);cursor:pointer}
#zona.sobre{border-color:var(--acento)}button{margin-top:18px;width:100%;padding:14px;border:0;border-radius:8px;background:var(--acento);color:var(--fondo);font-size:16px;font-weight:700;cursor:pointer}
button:disabled{opacity:.5;cursor:default}#estado{margin-top:18px;padding:14px;border-radius:8px;background:var(--panel);border:1px solid var(--borde);white-space:pre-wrap;display:none}
#estado.mal,#estado2.mal{border-color:var(--error);color:var(--error)}small{color:var(--suave)}
h2{font-size:1.15rem;margin:36px 0 4px}.fila{display:flex;gap:8px;margin-top:12px}select,input[type=date],input[type=text]{flex:1;min-width:0;padding:12px;border:1px solid var(--borde);border-radius:8px;background:var(--panel);color:var(--tinta);font-size:16px}
input[type=text]{width:100%;margin-top:8px}button.sec{background:var(--panel);color:var(--tinta);border:1px solid var(--borde)}
#estado2{margin-top:12px;padding:10px 14px;border-radius:8px;background:var(--panel);border:1px solid var(--borde);display:none}
.ll{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;margin-top:8px;border:1px solid var(--borde);border-radius:8px;background:var(--panel)}
.ll button{width:auto;margin:0;padding:6px 12px;font-size:14px;background:none;color:var(--error);border:1px solid var(--borde)}
</style></head><body><main>
<h1>Inventario de cartuchos</h1>
<p>Sube aquí el Excel de inventario de cada día. De tu archivo solo se envían la clave, la existencia y el precio de venta de la hoja del mes; los costos y las utilidades no salen de este dispositivo.</p>
<label for="clave">Contraseña</label><input id="clave" type="password" autocomplete="current-password">
<label>Archivo de Excel</label>
<div id="zona" tabindex="0">Toca para elegir el archivo, o arrástralo aquí<br><small id="nombre"></small></div>
<input id="archivo" type="file" accept=".xlsx,.xlsm,.xls" hidden>
<button id="subir" disabled>Subir inventario</button>
<div id="estado" role="status"></div>
<p><small id="ultimo"></small></p>
<h2>Fechas de llegada</h2>
<p>El agente solo dice una fecha de llegada si tú la programas aquí para ese calibre. Sin fecha, contesta que no tiene fecha. Las fechas que ya pasaron dejan de usarse solas.</p>
<div id="lista"></div>
<div class="fila"><select id="cal" aria-label="Calibre">${CALIBRES.map((c) => `<option>${c}</option>`).join("")}</select><input id="fecha" type="date" aria-label="Fecha de llegada"></div>
<input id="nota" type="text" maxlength="120" placeholder="Nota opcional: p. ej. munición 4, 6 y 7; posta en enero">
<button id="agregar" class="sec">Agregar fecha</button>
<div id="estado2" role="status"></div>
</main>
<script src="https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"></script>
<script>
${EXTRAER_JS}
const $ = (id) => document.getElementById(id);
let archivo = null;
const decir = (t, mal) => { const e = $("estado"); e.style.display = "block"; e.className = mal ? "mal" : ""; e.textContent = t; };
const elegir = (f) => { archivo = f; $("nombre").textContent = f ? f.name : ""; $("subir").disabled = !f; };
$("zona").onclick = () => $("archivo").click();
$("zona").onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") $("archivo").click(); };
$("archivo").onchange = (e) => elegir(e.target.files[0]);
$("zona").ondragover = (e) => { e.preventDefault(); $("zona").classList.add("sobre"); };
$("zona").ondragleave = () => $("zona").classList.remove("sobre");
$("zona").ondrop = (e) => { e.preventDefault(); $("zona").classList.remove("sobre"); elegir(e.dataTransfer.files[0]); };
try { $("clave").value = localStorage.getItem("inv-clave") || ""; } catch {}
async function pedir(cuerpo) {
  const r = await fetch("/inventario", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + $("clave").value.trim() }, body: JSON.stringify(cuerpo) });
  const d = await r.json().catch(() => ({ error: "Respuesta inesperada del servidor." }));
  if (!r.ok) throw new Error(d.error || "Error " + r.status);
  return d;
}
async function verUltimo() {
  if (!$("clave").value.trim()) return;
  try {
    const d = await pedir({ accion: "estado" });
    llegadas = d.llegadas || []; pintar();
    $("ultimo").textContent = d.subido ? "Última subida: " + new Date(d.subido).toLocaleString("es-MX") + " (" + d.hoja + ", " + d.renglones + " productos)" : "Todavía no hay inventario subido.";
  } catch {}
}
let llegadas = [];
const decir2 = (t, mal) => { const e = $("estado2"); e.style.display = "block"; e.className = mal ? "mal" : ""; e.textContent = t; };
function pintar() {
  const l = $("lista"); l.textContent = "";
  if (!llegadas.length) { const p = document.createElement("small"); p.textContent = "No hay fechas programadas."; l.appendChild(p); return; }
  llegadas.forEach((x, i) => {
    const d = document.createElement("div"); d.className = "ll";
    const t = document.createElement("span");
    t.textContent = "Calibre " + x.calibre + ": " + new Date(x.fecha + "T12:00:00").toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" }) + (x.nota ? " (" + x.nota + ")" : "");
    const b = document.createElement("button"); b.textContent = "Quitar";
    b.onclick = () => guardarLlegadas(llegadas.filter((_, j) => j !== i));
    d.append(t, b); l.appendChild(d);
  });
}
async function guardarLlegadas(nueva) {
  try {
    if (!$("clave").value.trim()) throw new Error("Escribe la contraseña.");
    const d = await pedir({ accion: "llegadas", llegadas: nueva });
    llegadas = d.llegadas; pintar(); decir2("Fechas guardadas.", false);
  } catch (e) { decir2("No se pudo guardar: " + e.message, true); }
}
$("agregar").onclick = () => {
  if (!$("fecha").value) return decir2("Elige la fecha.", true);
  guardarLlegadas(llegadas.concat([{ calibre: $("cal").value, fecha: $("fecha").value, nota: $("nota").value.trim() }]));
  $("nota").value = "";
};
$("clave").onchange = verUltimo; verUltimo();
$("subir").onclick = async () => {
  $("subir").disabled = true;
  try {
    if (!$("clave").value.trim()) throw new Error("Escribe la contraseña.");
    const libro = XLSX.read(await archivo.arrayBuffer(), { type: "array" });
    const hoy = new Date();
    const hoja = hojaDelMes(hoy.getFullYear(), hoy.getMonth() + 1);
    if (!libro.Sheets[hoja]) throw new Error('El archivo no tiene la hoja "' + hoja + '".');
    const filas = XLSX.utils.sheet_to_json(libro.Sheets[hoja], { header: 1, raw: true, defval: null });
    const { renglones, avisos } = extraerInventario(filas);
    const d = await pedir({ hoja, renglones });
    try { localStorage.setItem("inv-clave", $("clave").value.trim()); } catch {}
    let t = "Listo. Se subieron " + d.renglones + " productos de " + hoja + "; " + d.conExistencia + " con existencia.";
    if (d.porConfirmar.length) t += "\\n\\nCon existencia pero sin nombre confirmado (el agente los pasa contigo): " + d.porConfirmar.join(", ");
    if (avisos.length) t += "\\n\\nAvisos:\\n" + avisos.join("\\n");
    decir(t, false); verUltimo();
  } catch (e) { decir("No se pudo subir: " + e.message, true); }
  $("subir").disabled = !archivo;
};
</script></body></html>`;
}
