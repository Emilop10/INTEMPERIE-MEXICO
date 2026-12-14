# Graph Report - agente-whatsapp  (2026-12-14)

## Corpus Check
- 24 files · ~33,419 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .toml 1)

## Summary
- 316 nodes · 642 edges · 14 communities (11 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b246c9de`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- tienda.ts
- conversacion.ts
- worker.ts
- ayudas.ts
- Conversacion
- package.json
- INSTRUCCIONES-AGENTE.md
- compilerOptions
- conocimiento.test.ts
- Control
- ControlDO
- simular.ts
- Agente de WhatsApp de Intemperie México
- tienda.test.ts

## God Nodes (most connected - your core abstractions)
1. `Conversacion` - 25 edges
2. `atender()` - 15 edges
3. `Control` - 15 edges
4. `crearTienda()` - 12 edges
5. `horaMexico()` - 12 edges
6. `fetch()` - 12 edges
7. `ControlDO` - 11 edges
8. `compilerOptions` - 11 edges
9. `leerConfig()` - 10 edges
10. `Almacen` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Cómo funciona` --references--> `formatoWhatsApp()`  [INFERRED]
  README.md → src/agente.ts
- `config()` --calls--> `leerConfig()`  [EXTRACTED]
  test/ayudas.ts → src/config.ts
- `AlmacenMemoria` --implements--> `Almacen`  [EXTRACTED]
  test/ayudas.ts → src/control.ts
- `armarConversacion()` --calls--> `Control`  [EXTRACTED]
  test/ayudas.ts → src/control.ts
- `armarConversacion()` --calls--> `Conversacion`  [EXTRACTED]
  test/ayudas.ts → src/conversacion.ts

## Import Cycles
- None detected.

## Communities (14 total, 3 thin omitted)

### Community 0 - "tienda.ts"
Cohesion: 0.05
Nodes (52): atender(), avisarDueno(), Beta, Bloque, costoDeUso(), ejecutarHerramienta(), formatoWhatsApp(), HERRAMIENTAS (+44 more)

### Community 1 - "conversacion.ts"
Cohesion: 0.08
Nodes (28): LlamarClaude, MensajeHistorial, Motivo, Avisar, Config, Env, leerConfig(), Modo (+20 more)

### Community 2 - "worker.ts"
Cohesion: 0.12
Nodes (18): CATALOGO_FRESCO_MS, hmacSha256Hex(), igualesSeguro(), Evento, eventoKapso(), extraerEventos(), firmaValida(), Json (+10 more)

### Community 3 - "ayudas.ts"
Cohesion: 0.10
Nodes (19): RFC-2047, vitest, Aviso, crearAvisador(), encodeHeader(), revisar(), textoTelegram(), AlmacenMemoria (+11 more)

### Community 4 - "Conversacion"
Cohesion: 0.17
Nodes (10): Resultado, Conversacion, quitar(), enHorario(), enmascarar(), horaDeContacto(), horaMexico(), horaUltimoAviso() (+2 more)

### Community 5 - "package.json"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/sdk@^1.3.0, description, devDependencies, @cloudflare/workers-types@^5.20261027.1, tsx@^4.23.15, @types/node@^26.6.5, typescript@^7.0.2 (+19 more)

### Community 6 - "INSTRUCCIONES-AGENTE.md"
Cohesion: 0.12
Nodes (15): Cuándo no contestar nada: `no_responder`, Cuándo NO contestas tú: `pasar_al_dueno`, Cómo escribes, Cómo llevar la plática, El link de pago, Este número lo comparten dos negocios, Investigar: la ficha de la tienda y luego internet, Lo que nunca prometes (+7 more)

### Community 7 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, skipLibCheck (+4 more)

### Community 8 - "conocimiento.test.ts"
Cohesion: 0.25
Nodes (5): aqui, armarConocimiento(), raiz, HANDLES_GUIA, INSTRUCCIONES

### Community 11 - "simular.ts"
Cohesion: 0.25
Nodes (6): anuncio, args, claude, historial, nombre, textoTransferencia()

### Community 12 - "Agente de WhatsApp de Intemperie México"
Cohesion: 0.29
Nodes (6): Agente de WhatsApp de Intemperie México, Cómo funciona, Despliegue (Fase 3), Modos (`AGENTE_MODO` en `wrangler.toml`), Topes (para que el costo extra sea $0), Trabajo local

## Knowledge Gaps
- **1 isolated node(s):** `RFC-2047`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 122 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Conversacion` connect `Conversacion` to `conversacion.ts`, `worker.ts`, `ayudas.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **What connects `RFC-2047` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `tienda.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05268065268065268 - nodes in this community are weakly interconnected._
- **Why does `@anthropic-ai/sdk` connect `package.json` to `tienda.ts`, `worker.ts`, `simular.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `conversacion.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07560975609756097 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `ayudas.ts` to `tienda.ts`, `worker.ts`, `package.json`, `conocimiento.test.ts`, `tienda.test.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `worker.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11932773109243698 - nodes in this community are weakly interconnected._