# Instructivo — Conciliar inventario físico contra Shopify

Este documento existe porque el conteo físico de la tienda (piso de venta)
y la tienda online **no están conectados entre sí**: cada venta o entrada
de mercancía en la tienda física hay que reflejarla a mano en Shopify. Como
esto se va a hacer casi a diario, aquí queda el proceso exacto para no
tener que reexplicarlo cada vez.

**Primera vez que se hizo:** 10 de agosto de 2026 (ver sección 28 del
manual para el detalle completo de esa corrida). Desde el 12 de agosto
el proceso corre con un script guardado en el repo
(`scripts/conciliar-inventario.py`), no a mano cada vez.

---

## Las dos llaves del cruce (lo más importante de este documento)

El conteo y Shopify se emparejan por **dos identificadores exactos**, en
este orden de prioridad:

| # | Llave | En el Excel | En Shopify | Cobertura |
|---|---|---|---|---|
| 1 | SKU | `No Parte` | `variant.sku` | 371/383 |
| 2 | Código interno | `Codigo B1` | `variant.barcode` | 371/383 |

**Por qué hacen falta las dos:** el `No Parte` falta en ~88 filas del
conteo, y hay 12 productos cuyo SKU en Shopify viene del catálogo del
fabricante (`632252557`) en vez del código interno del POS
(`15ANZUEL658EC`). El `Codigo B1` sí está en el **100%** de las filas y
sin duplicados, así que cierra esos huecos.

El `Codigo B1` se guarda en el campo **"Código de barras"** de Shopify —
que estaba completamente vacío y no se usa para nada más. Se pobló el 15
de agosto de 2026 con `scripts/vincular-codigo-b1.py`.

> **Al dar de alta un producto nuevo en Shopify**, ponle su `Codigo B1`
> en el campo "Código de barras". Con eso se concilia solo desde el primer
> día, sin importar qué SKU le pongas.

Hay un tercer cruce, **por nombre**, como último recurso — pero resuelve
muy poco (1 de 87 en la prueba real) y es deliberadamente estricto. Ver
la sección "Cruce por nombre" más abajo.

---

> **Columnas que usa el script (aclarado al dueño el 23 nov):** solo
> `Codigo B1`, `No Parte`, `Existencia` y, como último recurso,
> `Descripción`. **No lee costos (`ConstoN`) ni precios (`Precio 1–5`)**:
> el inventario nunca cambia precios en Shopify. El archivo puede venir
> sin esas columnas. Los costos solo se usan aparte, a mano, para calcular
> márgenes.

## Qué necesitas de tu lado

1. El **Excel del conteo físico** del día, exportado del sistema de la
   tienda, con al menos estas columnas (no importa el orden):
   `Codigo B1` (el código interno), `No Parte` (el SKU) y `Existencia`
   (la cantidad contada hoy). El resto (`Departamento`, `Descripción`,
   `proveedor`, `ConstoN`, `Ubicacion`) se conservan pero casi no se usan
   — `Descripción` solo entra en el cruce por nombre de último recurso.

   ⚠️ **Asegúrate de exportar con la columna `Codigo B1`.** Sin ella el
   script sigue funcionando, pero pierde la segunda llave y vuelven a
   quedar filas sin conciliar.
2. Un token de **Shopify Admin API** con los scopes `read_products`,
   `write_products`, `read_inventory`, `write_inventory`. Si el token
   activo ya los tiene (revisado la primera vez, 10 de agosto de 2026),
   no hace falta generarlo de nuevo — solo si expiró o se agregó un scope
   nuevo, repite el flujo de
   [`INSTRUCTIVO-APP-SHOPIFY.md`](./INSTRUCTIVO-APP-SHOPIFY.md) pidiendo
   estos 4 scopes (más los que ya tenía la app: legal policies,
   navigation, themes).

   ⚠️ **Fricción del 14 de agosto:** la URL de autorización "de referencia"
   que trae `INSTRUCTIVO-APP-SHOPIFY.md` **no incluye** `read_inventory`
   ni `write_inventory` — ese instructivo documenta el flujo genérico, no
   los scopes de este proceso en particular. Si el token se generó con esa
   URL tal cual, la conciliación falla al ajustar inventario. Hay que
   agregar `,read_inventory,write_inventory` al parámetro `scope=` de la
   URL antes de abrirla.

## Qué le tienes que decir a Claude

Simplemente adjunta el Excel del conteo del día y pide algo como:

> Aquí está el inventario que acabo de contar hoy en la tienda. Actualiza
> Shopify para que coincida, y márcame en el Excel qué está bien, qué
> tuvo movimiento y qué está agotado o no existe en la tienda online.

Si el token de Shopify no está activo en la sesión (contenedores nuevos no
lo conservan de una sesión a otra), Claude te va a pedir que repitas el
OAuth manual — son los mismos 7 pasos de siempre, 5 minutos.

## Qué va a hacer Claude (para que sepas qué esperar)

1. **Cruce por SKU** — `No Parte` contra `variant.sku`. Es la llave
   principal, resuelve la gran mayoría.
2. **Cruce por Código B1** — si la fila no trae `No Parte`, o su SKU no
   existe en Shopify, busca el `Codigo B1` en el campo `barcode`. Exacto
   también, sin adivinar nada.
3. **Cruce por nombre** — solo si fallaron las dos anteriores. Compara la
   `Descripción` contra el título del producto. Únicamente cuenta como
   confiable si:
   - Coincide **exacto** tras normalizar (mayúsculas, sin acentos, sin
     puntuación) y hay un solo producto con ese nombre, o
   - Coincide **por encima del 90%** de parecido, sin empate con otro.

   Si hay ambigüedad, la fila se queda gris — nunca elige entre
   candidatos parecidos.

   **Por qué el umbral es tan alto:** se probó bajarlo y aparecieron
   coincidencias peligrosas, no solo imprecisas. Por ejemplo
   *"ANZUELO MUSTAD #2 94151-NI"* se parece en un 77% a *"Anzuelo Mustad
   94151-NI Live Bait #8"* — es el mismo anzuelo, pero de **talla
   distinta**. Con un catálogo donde decenas de productos se diferencian
   solo por un número (calibre, talla, piezas), un umbral bajo
   actualizaría el inventario del producto equivocado en silencio.

   **No esperes gran cosa de este tercer cruce:** en la prueba real
   resolvió 1 de 87 filas. Las descripciones del POS
   (`"BOLSA CON 500 BULLETS"`) y los títulos de Shopify
   (`"Diábolo Mendoza Combate..."`) usan vocabulario distinto, no son el
   mismo texto con otro formato. La solución de fondo no es mejorar el
   algoritmo: es tener el `Codigo B1` en el campo "Código de barras" del
   producto (paso 2), que sí es exacto.
4. Clasifica cada fila:
   - 🟢 **Verde** — coincide, no se toca nada.
   - 🟡 **Amarillo** — hay diferencia, se actualiza Shopify al conteo de
     hoy.
   - 🔴 **Rojo** — el conteo está en 0 (agotado) o el código no existe
     como producto en la tienda online.
   - ⬜ **Gris** — no se puede vincular con certeza (sin código y sin
     coincidencia confiable por nombre, o código repetido en el Excel
     apuntando a productos distintos). Estas **no se tocan en Shopify** —
     quedan para que las revises tú a mano, con una nota explicando el
     motivo en cada una.
5. Sube los cambios a Shopify vía API (verde y gris no generan ningún
   cambio; solo amarillo y el rojo-que-tenía-existencia-previa).
6. Te regresa el mismo Excel con:
   - **Una pestaña "Cambios" al frente** (desde el 12 oct 2026): solo los
     productos que cambiaron, con existencia antes, conteo de ahora y la
     diferencia. **Entradas (+) en verde, salidas (−) en rojo**, de mayor
     a menor.
   - Cada fila coloreada.
   - Tres columnas nuevas: `Existencia Shopify (antes)`, `Estatus`, `Nota`
     (la nota dice con qué llave se vinculó cada fila cuando no fue por
     SKU, y con qué producto).
   - Una pestaña **Resumen** con los totales, incluido cuántas filas se
     vincularon por código B1 y cuántas por nombre.
7. **Revisa que todos los kits y combos armados estén completos.** Este
   paso es obligatorio y se hace siempre, inmediatamente después del 6.
   Ver la [regla de kits y combos](#regla-de-kits-y-combos-obligatoria-en-cada-inventario)
   abajo.

## Regla de kits y combos (obligatoria en cada inventario)

**Desde el 12 de octubre de 2026, a pedido del dueño.** Los kits "listos
para pescar" y los combos armados a mano (Corux, Revenger 2.40m, Blue
Fox Power Boat) **no existen como pieza física en el conteo.** Se arman
con piezas que también se venden sueltas: la caña, el carrete, el hilo,
los plomos. Shopify no los conecta entre sí, así que la regla es esta:

### Cuando se vende un kit o un combo

**Descontar sus piezas** en el punto de venta (y, si no hay inventario
de por medio, también en Shopify). La lista exacta de piezas de cada kit
está en su descripción ("Incluye:") y en `scripts/crear-kits.py`.

### Cada vez que el dueño manda un inventario

Se vende una pieza suelta (por ejemplo, la caña Clarus) y nadie se
acuerda de que esa caña iba en un kit. **El kit queda publicado con una
existencia que ya no se puede armar.** Para que eso no dependa de la
memoria, en cada conciliación Claude corre:

```bash
python3 scripts/crear-kits.py --revisar-existencias            # revisa
python3 scripts/crear-kits.py --revisar-existencias --aplicar  # corrige
```

Qué hace:

1. Lee las existencias **ya conciliadas** de cada pieza.
2. Reparte las piezas sin prometer la misma dos veces: **primero los
   combos manuales y después los kits**, en el orden de `crear-kits.py`.
3. Para cada combo y kit dice cuántos se pueden armar, qué pieza lo
   limita y si su existencia en Shopify coincide (✓) o no (✗).
4. Con `--aplicar` **corrige la existencia** de los que no coinciden:
   - **la baja** si se vendió una pieza (si llega a 0, el kit deja de
     venderse solo y sale de los anuncios por el filtro "in stock");
   - **la sube** si se reabastecieron las piezas.

**Claude le reporta al dueño** qué kit o combo cambió y por qué pieza.
Si un kit queda en 0 por una pieza que **se puede sustituir** por otra
equivalente en existencia, Claude lo propone; no lo cambia sin permiso.

> Por qué en este orden: los combos manuales ya estaban publicados antes
> que los kits, y sus piezas se reservaron primero desde el principio
> (`COMBOS_MANUALES` en `crear-kits.py`).

### Después: Mercado Libre (obligatorio desde el 20 oct de 2026)

Los 5 kits y los 3 combos Okuma también están publicados en Mercado Libre
(MANUAL §110–§121), **sin sincronización con Shopify**. Por eso cada
inventario termina en dos lugares, en este orden y con este reparto:

| Paso | Quién | Qué |
|---|---|---|
| 1. Conciliar piezas en Shopify | **Sesión en la nube** (la Mac tiene un plugin que bloquea escribir en la Admin API de Shopify) | `conciliar-inventario.py` en seco, luego en firme |
| 2. Recalcular kits y combos | Sesión en la nube | `crear-kits.py --revisar-existencias --aplicar`: si falta una pieza indispensable, el kit o combo queda en lo que se pueda armar, o en 0 |
| 3. Tabla para Mercado Libre | Sesión en la nube | Existencia final en Shopify de las 8 publicaciones de ML, con su número MLM (lista en `MERCADO-LIBRE-LISTADOS.md`, "Estado vigente") |
| 4. Actualizar Mercado Libre | **Sesión de la Mac**, con Chrome | Poner esa misma cantidad en cada publicación; **si queda en 0, pausarla** (no borrarla). La copia de catálogo del Revenger 2.45 comparte stock con la original |
| 5. Base de la vigilancia | Sesión en la nube | Actualizar `scratchpad/sec/existencias-base.json` con las existencias nuevas, para que la tarea de vigilancia no confunda el ajuste con una venta en ML |

Si entre el conteo y el paso 4 se vende algo en Mercado Libre, ese
producto se ajusta con el conteo **menos** esa venta. Ante la duda,
pausar la publicación de ML: una pausa no cuesta nada; una cancelación
descuenta $170 de la garantía de Despegue.

## Qué revisar tú al final

- **El reporte de kits y combos:** cuál quedó incompleto y por qué
  pieza. Si quieres seguir vendiendo un kit que quedó en 0, dime si se
  reabastece la pieza o con cuál se sustituye.
- Las filas **grises** — son las únicas que Claude no pudo resolver solo.
  La nota de cada una dice el motivo exacto: sin ninguna de las dos llaves
  y sin coincidencia de nombre confiable, nombre parecido a **más de un**
  producto, o un mismo `No Parte` usado para más de un producto (error de
  captura en el POS que vale la pena corregir ahí, no solo en Shopify).
- La mayoría de las grises son de artículos que **solo existen en la
  tienda física**, no en la web — ahí no hay nada que hacer, es normal.
  Si una gris corresponde a un producto que sí vendes online, la solución
  es ponerle su `Codigo B1` en el campo "Código de barras" del producto en
  Shopify; a partir de ahí se concilia solo.
- 📄 **[`PRODUCTOS-PENDIENTES.md`](./PRODUCTOS-PENDIENTES.md)** — lista
  viva de los productos de Shopify que todavía no tienen su `Codigo B1`
  asignado y por eso no se concilian solos. Ahí está cada uno con su
  candidato propuesto, para irlos cerrando.
- Si ves muchas filas en **rojo por "no existe en Shopify"**, probablemente
  sea normal — la tienda física maneja más SKUs de los que están puestos
  a la venta online. Pero si esperabas ver alguno ahí y no aparece, dilo.
- Si el conteo trae algún **número negativo**, Claude lo va a tratar como
  agotado (0) en vez de subirlo tal cual — pero vale la pena revisar el
  POS, porque un conteo negativo casi siempre significa que se vendió
  algo sin existencia suficiente registrada.

## Cómo se corre (script)

```bash
export SHOPIFY_ADMIN_TOKEN=shpat_...
python3 scripts/conciliar-inventario.py conteo-de-hoy.xlsx resultado.xlsx
python3 scripts/crear-kits.py --revisar-existencias --aplicar   # SIEMPRE después
```

Lee el Excel, cruza por SKU → código B1 → nombre (ver arriba), sube los
cambios, y escribe `resultado.xlsx` con las 3 columnas nuevas, cada fila
coloreada, y una pestaña "Resumen" con los totales por estatus y con qué
llave se vinculó cada grupo.

### `--dry-run`: ver los cambios antes de escribirlos

```bash
python3 scripts/conciliar-inventario.py --dry-run conteo-de-hoy.xlsx resultado.xlsx
```

Hace exactamente lo mismo **menos escribir en Shopify**: descarga el
catálogo, cruza, colorea el Excel, arma el "Resumen", e imprime la lista
de variantes que cambiarían (`SKU: antes -> después`) y cuántas
quedarían en 0.

La lista de cambios ya está armada completa **antes** del primer envío a
Shopify, así que el modo seco muestra exactamente lo que se escribiría —
no es una aproximación.

**Conviene siempre en la primera corrida del día**, sobre todo si hay
campaña por encender: lo que quede en 0 sale del conjunto anunciable de
Meta y de la colección `combos` (que filtra por disponibilidad desde el
25 de agosto), y eso es mejor verlo antes que descubrirlo pagando.

### Vincular códigos B1 (solo cuando haga falta)

Este segundo script escribe el `Codigo B1` del conteo en el campo
`barcode` de Shopify. **Ya se corrió el 15 de agosto de 2026** (371
productos), así que normalmente no hay que volver a usarlo — solo si
entran muchos productos nuevos de golpe:

```bash
export SHOPIFY_ADMIN_TOKEN=shpat_...        # necesita write_products
python3 scripts/vincular-codigo-b1.py conteo-de-hoy.xlsx --dry-run
python3 scripts/vincular-codigo-b1.py conteo-de-hoy.xlsx
```

Solo escribe donde el producto ya casa por SKU (ahí el vínculo es
seguro). Los que no casan los reporta al final para revisión manual —
esos son los que viven en
[`PRODUCTOS-PENDIENTES.md`](./PRODUCTOS-PENDIENTES.md).

## Notas técnicas (por si la sesión de Claude cambia y hay que retomar)

- Traer productos: `GET /admin/api/2024-01/products.json?limit=250` con
  paginación por el header `Link` — **nunca uses `status=any`**, ese
  parámetro específico devuelve 0 productos sin error visible. Sin el
  parámetro `status` trae todos los estados igual.
- El `location_id` para ajustar inventario se saca de
  `GET /shop.json → primary_location_id`, no de `/locations.json` (ese
  endpoint pide el scope protegido `read_locations`, que necesita
  aprobación manual de Shopify y no sirve para este flujo).
- Ajuste de existencia: `POST /admin/api/2024-01/inventory_levels/set.json`
  con `{location_id, inventory_item_id, available}` — el
  `inventory_item_id` viene en cada variante del producto.
- Escribir el código B1: `PUT /admin/api/2024-01/variants/{id}.json` con
  `{"variant": {"id": ..., "barcode": "..."}}`. Requiere `write_products`
  (no basta con los scopes de inventario).
- El `Codigo B1` mezcla dos formatos y **ambos son válidos**: ~1045
  códigos internos de 4 dígitos (`4747`) y ~162 códigos de barras reales
  EAN-13/UPC-A (`793676021461`). Lo importante es que es único y está en
  el 100% de las filas — no hay que normalizarlo ni validarlo.
- Matching por nombre (`build_title_index` / `find_by_name` en el
  script): solo indexa productos con **exactamente 1 variante** — con
  más de una no hay forma de saber a cuál aplicar el conteo, así que se
  excluyen del cruce por nombre (siguen resolviéndose por SKU o código B1
  si los traen). Normalización: mayúsculas, sin acentos (`unicodedata`),
  sin puntuación, espacios colapsados. Umbral de coincidencia aproximada:
  `difflib.get_close_matches(..., cutoff=0.90)` — no bajar este número,
  ver la sección de arriba sobre por qué es peligroso.
- Con ~140 actualizaciones, calcula medio segundo entre llamada y llamada
  para no chocar con el límite de la API (2 req/s en el bucket estándar).

## Historial de corridas

| Fecha | Filas conteo | Verde | Amarillo | Rojo | Gris | Actualizaciones |
|---|---|---|---|---|---|---|
| 10 ago 2026 | 1,207 | 228 | 109 | 766 | 104 | 143 |
| 12 ago 2026 | 1,175 | 306 | 20 | 746 | 103 | 23 |
| 13 ago 2026 | 1,204 | 319 | 12 | 769 | 104 | 12 |
| 14 ago 2026 | 1,178 | 310 | 16 | 748 | 104 | 17 |
| 15 ago 2026 | 1,178 | 301 | 22 | 751 | 104 | 25 |
| 25 ago 2026 | 1,183 | 254 | 83 | 743 | 103 | 87 |
| 4 sep 2026 | 1,215 | 299 | 40 | 772 | 104 | 43 |
| 10 sep 2026 | 1,187 | 303 | 30 | 750 | 103 | 33 |
| 25 sep 2026 | 1,187 | 259 | 74 | 750 | 103 | 77 |
| 7 oct 2026 | 1,191 | 261 | 72 | 755 | 103 | 76 |
| 10 oct 2026 | 1,191 | 316 | 17 | 755 | 103 | 17 |
| 22 oct 2026 | 1,188 | 293 | 48 | 755 | 92 | 50 (+2 kits) |
| 12 nov 2026 | 1,137 | 256 | 56 | 731 | 94 | 65 (kits sin cambio; destorcedor #5 → #4 en Revenger y Tundra) |
| 15 nov 2026 | 1,211 | 305 | 25 | 788 | 93 | 31 (+1 combo: Corux a 0) |
| 21 nov 2026 | 1,216 | 267 | 66 | 790 | 93 | 68 (+1 kit: Tolten a 0) |
| 23 nov 2026 | 1,318 | 333 | 3 | 872 | 110 | 4 (kits sin cambio) |
| 24 nov 2026 | 1,318 | 326 | 8 | 874 | 110 | 10 (kits sin cambio) |
| 25 nov 2026 | 1,319 | 325 | 12 | 872 | 110 | 12 (kits sin cambio) |
| 26 nov 2026 | 1,319 | 327 | 10 | 872 | 110 | 10 (kits sin cambio) |
| 28 nov 2026 | 1,320 | 320 | 16 | 874 | 110 | 17 (kits sin cambio) |
| 30 nov 2026 | 1,320 | 325 | 10 | 875 | 110 | 11 (kits sin cambio) |
| 1 dic 2026 | 1,320 | 320 | 14 | 876 | 110 | 15 (kits sin cambio) |
| 3 dic 2026 | 1,320 | 327 | 7 | 876 | 110 | 7 (kits sin cambio) |
| 4 dic 2026 | 1,213 | 311 | 2 | 796 | 104 | 2 (kits sin cambio) |
| 4 dic 2026 (completo) | 1,320 | 334 | 0 | 876 | 110 | 0 |
| 8 dic 2026 (catálogo completo) | 5,146 | 319 | 14 | 2,410 | 2,403 | 14 (kits sin cambio) |
| 19 dic 2026 (catálogo completo) | 5,160 | 258 | 79 | 2,420 | 2,403 | 82 (81 + Combo Corux 0 → 1) |
| 23 dic 2026 (catálogo completo) | 5,160 | 312 | 23 | 2,422 | 2,403 | 25 (kits sin cambio) |
| 26 dic 2026 (catálogo completo) | 5,160 | 315 | 17 | 2,425 | 2,403 | 20 (kits sin cambio) |
| 28 dic 2026 (catálogo completo) | 5,160 | 316 | 15 | 2,426 | 2,403 | 16 (Kit Revenger sin flotador, por decidir) |

> **15 de agosto, más tarde:** se agregó el cruce por `Codigo B1` y se
> poblaron 371 códigos de barras en Shopify (0 errores). La cobertura de
> conciliación automática pasó de 366 a **371 de 383 productos (97%)**.
> Los 12 restantes están en
> [`PRODUCTOS-PENDIENTES.md`](./PRODUCTOS-PENDIENTES.md).
>
> El cruce por nombre, agregado el mismo día, resolvió 1 de 87 filas —
> quedó como último recurso, ver la sección 3 de "Qué va a hacer Claude".

> **25 de agosto:** primera corrida con `--dry-run` antes de escribir, y
> la de más movimiento desde el arranque (87 cambios, contra 12-25 de las
> corridas diarias) — eran **10 días** sin conciliar, no uno.
>
> **`Vinculados por código B1: 0` no es un fallo.** Significa que el cruce
> por SKU resolvió todo lo que existe en Shopify y el B1 no tuvo que
> rescatar nada. Es el resultado bueno: la segunda llave es una red de
> seguridad, no un camino esperado.
>
> **4 de septiembre:** 43 cambios, 0 errores. Los grises se mantienen en
> 104 (88 sin llave + 16 por código duplicado en el POS), o sea que **los
> 7 códigos duplicados del 25 de agosto siguen sin corregirse en el
> POS** — mientras sigan así, esas 16 filas nunca se conciliarán solas.
>
> **El Excel de esta corrida traía ~1,043,000 filas vacías con formato**
> (1,216 con datos de 1,044,691 numeradas, 57 MB de XML). No hizo falta
> tocar el script: **openpyxl descarta las filas sin celdas** y reporta
> `max_row: 1216`. Lo único que se nota es la carga, ~14 segundos. Se
> anota porque a simple vista el archivo parece roto y no lo está.

> **10 de septiembre:** el archivo llegó limpio — 1,187 filas, sin la
> fila vacía masiva que trajo el del 4 de septiembre (~1M de filas con
> formato pero sin datos). Confirma que aquel fue un caso aislado del
> export, no un patrón nuevo del POS; no hizo falta ningún ajuste al
> script. Los grises bajaron de 104 a 103 (una fila menos sin llave o
> duplicada) — no se investigó a fondo, es una observación, no un
> hallazgo que cambie nada.
>
> Esta corrida se acompañó, por primera vez, de una **verificación de
> los combos armados a mano**: comparar el stock de cada combo contra
> el mínimo de sus componentes. Ver la sección 57 del manual para el
> método — incluye una trampa nueva del lado de la API de Shopify
> (`variants.json?sku=` de REST no filtra de verdad).

> **25 de septiembre:** llegaron dos archivos. El bueno, por indicación del
> dueño, fue `inventario_25_setiembre_` (1,187 filas, formato de siempre);
> el otro era una exportación distinta de 5,108 filas con precios y se
> descartó. 77 variantes actualizadas, 0 errores; el re-ensayo posterior
> dio **0 pendientes** (74 amarillos → verdes). Antes de aplicar se cruzó
> el ensayo contra la campaña: **ningún cambio tocó los 12 productos del
> conjunto anunciado ni el Combo Elite Pro** (sigue en 0). Los tres combos
> armados a mano siguen cuadrando con el mínimo de sus componentes (1 cada
> uno). Saltos a revisar en el POS: **Destorcedor Gimbel 5610N #9 de 17 a
> 161** (×9.5) y Plomo Gimbel Pera 1/2 Oz de 20 a 84.

> **Desglose del 25 de agosto** (esta cifra no llevaba fecha explícita
> y se agrega ahora para no confundirla con la corrida del 10 de
> septiembre, que también dio 103 pero no se desglosó): los 103 grises
> de entonces se repartían en **87 sin ninguna llave** (artículos que
> solo existen en piso de venta) y **16 por `No Parte` duplicado en el
> POS**, concentrados en 7 códigos: `9291PS`, `IGT57` (3 filas cada uno),
> `53003`, `MN094`, `10005701BZ00`, `P611004925557`, `15SENUEL012QI`.
> Esos 7 conviene corregirlos en el POS, no en Shopify — mientras el
> mismo código apunte a productos distintos, esas filas nunca se van a
> conciliar solas. **No se verificó si el 103 del 10 de septiembre tiene
> la misma composición** — coincidir en el total no prueba que sean las
> mismas filas; si alguien retoma esto, desglosarlo de nuevo en vez de
> asumir que sigue igual.
