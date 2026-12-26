# Graph Report - agente-whatsapp  (2026-12-26)

## Corpus Check
- 30 files · ~41,361 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .csv 1, .toml 1)

## Summary
- 356 nodes · 739 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a32370f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- tienda.ts
- conversacion.ts
- webhook.ts
- ayudas.ts
- Conversacion
- package.json
- INSTRUCCIONES-AGENTE.md
- compilerOptions
- conocimiento.test.ts
- Control
- ControlDO
- cartuchos.test.ts
- agente.ts
- .nucleo

## God Nodes (most connected - your core abstractions)
1. `Conversacion` - 25 edges
2. `atender()` - 16 edges
3. `fetch()` - 15 edges
4. `Control` - 15 edges
5. `horaMexico()` - 15 edges
6. `crearTienda()` - 12 edges
7. `ControlDO` - 11 edges
8. `compilerOptions` - 11 edges
9. `ConversacionDO` - 10 edges
10. `AlmacenMemoria` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Cómo funciona` --references--> `formatoWhatsApp()`  [INFERRED]
  README.md → src/agente.ts
- `armarConversacion()` --calls--> `Control`  [EXTRACTED]
  test/ayudas.ts → src/control.ts
- `armarConversacion()` --calls--> `Conversacion`  [EXTRACTED]
  test/ayudas.ts → src/conversacion.ts
- `AlmacenMemoria` --implements--> `Almacen`  [EXTRACTED]
  test/ayudas.ts → src/control.ts
- `config()` --calls--> `leerConfig()`  [EXTRACTED]
  test/ayudas.ts → src/config.ts

## Import Cycles
- None detected.

## Communities (15 total, 3 thin omitted)

### Community 0 - "tienda.ts"
Cohesion: 0.09
Nodes (29): buscarAdmin(), buscarEnIndice(), CacheCatalogo, CATALOGO_FRESCO_MS, catalogoAdmin(), consultarAdmin(), crearTienda(), conCache() (+21 more)

### Community 1 - "conversacion.ts"
Cohesion: 0.08
Nodes (21): LlamarClaude, MensajeHistorial, Avisar, Config, Modo, normalizar(), Almacen, EstadoControl (+13 more)

### Community 2 - "webhook.ts"
Cohesion: 0.25
Nodes (10): hmacSha256Hex(), igualesSeguro(), Evento, eventoKapso(), extraerEventos(), firmaValida(), Json, soloDigitos() (+2 more)

### Community 3 - "ayudas.ts"
Cohesion: 0.12
Nodes (15): vitest, TEXTO_NO_LEIDO, TEXTOS, AlmacenMemoria, armarConversacion(), claudeConGuion(), config(), herramienta() (+7 more)

### Community 4 - "Conversacion"
Cohesion: 0.17
Nodes (10): Conversacion, quitar(), notaPromesa(), enHorario(), enmascarar(), horaDeContacto(), horaMexico(), horaUltimoAviso() (+2 more)

### Community 5 - "package.json"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/sdk@^1.3.0, description, devDependencies, @cloudflare/workers-types@^5.20261027.1, tsx@^4.23.15, @types/node@^26.6.5, typescript@^7.0.2 (+19 more)

### Community 6 - "INSTRUCCIONES-AGENTE.md"
Cohesion: 0.12
Nodes (16): Cartuchos de Alcampo: solo informas, Cuándo no contestar nada: `no_responder`, Cuándo NO contestas tú: `pasar_al_dueno`, Cómo escribes, Cómo llevar la plática, El link de pago, Este número lo comparten dos negocios: primero Alcampo, después Intemperie, Investigar: la ficha de la tienda y luego internet (+8 more)

### Community 7 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, skipLibCheck (+4 more)

### Community 8 - "conocimiento.test.ts"
Cohesion: 0.23
Nodes (6): aqui, armarCartuchos(), armarConocimiento(), raiz, HANDLES_GUIA, INSTRUCCIONES

### Community 11 - "cartuchos.test.ts"
Cohesion: 0.08
Nodes (33): anuncio, args, claude, historial, nombre, calibreDeClave(), CALIBRES, consultarCartuchos() (+25 more)

### Community 12 - "agente.ts"
Cohesion: 0.08
Nodes (32): Agente de WhatsApp de Intemperie México, Cómo funciona, Despliegue (Fase 3), Modos (`AGENTE_MODO` en `wrangler.toml`), Topes (para que el costo extra sea $0), Trabajo local, atender(), avisarDueno() (+24 more)

### Community 13 - ".nucleo"
Cohesion: 0.11
Nodes (21): RFC-2047, Aviso, crearAvisador(), encodeHeader(), revisar(), textoTelegram(), validarLlegadas(), validarSubida() (+13 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-2047`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 135 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Conversacion` connect `Conversacion` to `conversacion.ts`, `ayudas.ts`, `.nucleo`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **What connects `RFC-2047` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `tienda.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08974358974358974 - nodes in this community are weakly interconnected._
- **Why does `@anthropic-ai/sdk` connect `package.json` to `cartuchos.test.ts`, `agente.ts`, `.nucleo`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `conversacion.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08250355618776671 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `ayudas.ts` to `tienda.ts`, `webhook.ts`, `package.json`, `conocimiento.test.ts`, `cartuchos.test.ts`, `agente.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `ayudas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1225071225071225 - nodes in this community are weakly interconnected._