# CLAUDE.md — Proyecto Final AI4Devs

> Harness del proyecto. Se lee al inicio de cada sesión. Mantenerlo corto: lo que sea
> una invariante (seguridad, registro de prompts) vive en un **hook** (`.claude/settings.json`),
> no solo aquí. Lo de este archivo es interpretado; lo del hook se ejecuta.

## 1. Contexto

- Proyecto Final del Master AI4Devs (LIDR). Plantilla base: `README.md` (ficha técnica) y `prompts.md` (registro de IA).
- Producto: **EAM Lite**, herramienta EAM ligera (Enterprise Architecture Management). PRD en `docs/prd/eam-lite-mvp.md`.
  Problema: equipos de Arquitectura Empresarial sin presupuesto para LeanIX, Bizzdesign/MEGA o el soporte de Essential
  gestionan sus catálogos (aplicaciones, capacidades, tecnologías…) en Excel, con mantenimiento pesado y repetitivo,
  y los stakeholders dentro y fuera del equipo no tienen una forma sencilla de consultarlos.
- Autor: Carlos Maximo Ramos (iniciales `cmr`). Repo: https://github.com/maxxiramos/Master-AI4Devs-finalproject
- Alcance MVP: **3 a 5 funcionalidades must-have**, cada una es una historia de usuario. Todo lo demás es should-have o queda fuera.
- Idioma: documentación, commits y comentarios de negocio en **español**. Identificadores de código en inglés.
- Entorno del desarrollador: **Windows** (PowerShell). No asumas `make`, `sed` ni rutas POSIX en instrucciones para el usuario; los scripts del proyecto van en `package.json` (npm scripts) o Node.

## 2. Stack (rellenar en la Fase 2)

- Frontend: [p. ej. React + TypeScript + Vite]
- Backend: [p. ej. Node.js + TypeScript + Express/NestJS]
- Base de datos: [p. ej. PostgreSQL + Prisma]
- Tests: [p. ej. Vitest/Jest + Supertest + Playwright]
- Despliegue: [p. ej. Render/Railway + Vercel]

No introduzcas librerías, frameworks ni patrones fuera de esta lista sin preguntarme antes.

## 3. Flujo de trabajo (SDD)

1. **Explore → Plan → Execute.** Antes de escribir código o documentos largos: explora, propón un plan breve y espera mi OK.
2. **Un ticket a la vez.** Specs → Arquitectura → Código. Nada de saltar directo al código.
3. **OpenSpec** para cambios que perduran, tocan varias capas o necesitan trazabilidad (`/opsx:propose` → `/opsx:apply` → `/opsx:verify` → `/opsx:archive`).
   Para cambios acotados o bug fixes obvios: delegación directa. En `openspec/changes/*`, solo `tasks.md` es editable durante la implementación.
4. **Si te desvías de una spec, para y pregunta.** No improvises requisitos.
5. Nunca crees ramas, commits, PRs ni hagas push sin que te lo pida explícitamente.
6. Premisas del curso (detalle en `docs/PREMISAS-DEL-CURSO.md`): lo acordado se guarda en archivo antes del siguiente paso y el siguiente paso lee el archivo, no el chat; los nombres de archivo e IDs que fijo en un prompt se respetan literalmente; el PRD y las historias se quedan a nivel de producto (sin tablas, endpoints ni status codes); lo que sea supuesto se marca `[SUPUESTO]`; no inventes cifras.
7. Implementación: tests de contrato primero (uno por Scenario, sin leer la implementación), verlos en rojo, congelarlos y después implementar sin tocarlos. Si un test parece incorrecto, para y avísame.
8. Base de datos: valores permitidos con CHECK en BD, toda FK con su ON DELETE justificado, toda migración con `down` probado. Datos de seed siempre ficticios (dominios example.com), nunca de empresas reales.

## 4. Fuentes de verdad de la documentación

| Documento | Contenido | Secciones del `README.md` |
|---|---|---|
| `docs/prd/` (alcance-mvp.md, eam-lite-mvp.md) | Problema, usuarios, funcionalidades MoSCoW, fuera de alcance | 0, 1 |
| `docs/arquitectura/` | Diagramas (mermaid/C4), ADRs, infraestructura, seguridad | 2 |
| `docs/datos/modelo-datos.md` | ER en mermaid con PK/FK, tipos y restricciones | 3 |
| `docs/api/openapi.yaml` | Endpoints principales (máx. 3 en el readme) | 4 |
| `docs/backlog/` | Historias (con criterios de aceptación Given/When/Then) y tickets BE/FE/DB | 5, 6 |

Cuando cambies uno de estos documentos, **actualiza también la sección correspondiente del `README.md`** para que no diverjan, y avísame.
Sustituye siempre los textos guía de la plantilla (las líneas `>`) por contenido real.

## 5. Calidad y tests

- Pirámide de tests, **empezando por el funcional/contrato** (lo que dice la spec) y bajando a integración y unitarios solo donde haga falta.
- Entrega final: unitarios + integración (API + BD) + **al menos un E2E del flujo principal**.
- Un test que nunca estuvo en rojo no prueba nada: escribe primero el test que falla.
- Mantén **datos de prueba (seed) del entorno DEV** reproducibles (`npm run seed`) y credenciales de prueba documentadas en el readme.
- Antes de dar una tarea por terminada: ejecuta lint + tests y muéstrame el resultado real.

## 6. Seguridad (invariantes)

- Nunca escribas ni leas secretos reales. `.env` está bloqueado por hook; usa `.env.example` con variables vacías.
- No pegues tokens, contraseñas ni datos personales reales en código, docs, prompts.md ni commits.

## 7. Registro de IA — `prompts.md` (obligatorio para la entrega)

- **Captura automática:** un hook `UserPromptSubmit` añade cada prompt que escribo a `docs/ai-log/prompts-log.md` (fecha, rama, modelo, prompt). No lo edites a mano salvo para borrar datos sensibles.
- **Curado:** `prompts.md` NO es el log completo. Sigue la estructura de la plantilla oficial (secciones 1-7, **entre 3 y 5 prompts por sección**) más las secciones iniciales de Herramientas, Modelos, Contexto avanzado y Criterio humano.
- **Regla:** cuando terminemos un hito que genere un artefacto de las secciones 1-7 (PRD, arquitectura, modelo de datos, API, historias, tickets, PR, tests, despliegue), **propónme** registrarlo con `/registrar-prompt` indicando qué prompt del log usarías y en qué sección. Si la sección ya tiene 5, propón cuál reemplazar.
- Cada entrada curada lleva: objetivo, herramienta, modelo, modo, fase del ciclo de vida, el prompt literal, impacto en el proyecto y **criterio humano (qué ajuste hice)**. Si no sabes el ajuste humano, pregúntamelo; no lo inventes.
- Objetivo de evaluación: evidenciar IA en al menos **4 de las 6 fases** (análisis, diseño, implementación, testing, despliegue, mantenimiento).

## 8. Entregas

- Ramas: `feature/entrega-1-cmr`, `feature/entrega-2-cmr`, `final-project-cmr`. La entrega es **rama + Typeform**, no PR.
- Antes de cada entrega ejecuta `/checklist-entrega <n>` y muéstrame qué falta.
