# Premisas del curso aplicadas al Proyecto Final

> Qué se reutiliza de los prompts de cada sesión (PDFs `PROMPTS-*`) y de los proyectos de ejemplo, en qué fase del proyecto, y qué riesgo evita. **Prioridad absoluta: lo que pide el Proyecto Final (Lección 1).** Cuando una práctica del curso no aporta a un entregable, se queda fuera.

## 1. Requisitos del Proyecto Final (lo que se evalúa)

| Requisito (Lección 1) | Dónde lo cubrimos |
|---|---|
| 3-5 funcionalidades must-have, cada una = 1 historia | PRD (Paso 1) + backlog (Paso 3) |
| README: ficha, descripción, arquitectura, modelo de datos, API, historias, tickets (BE, FE, BD), PRs | `docs/` como fuente + volcado a `README.md` |
| prompts.md: herramientas, modelos, contexto avanzado, 3-5 prompts clave, criterio humano | Hook de log + `/registrar-prompt` |
| IA en ≥4 de 6 fases del ciclo de vida | Roadmap de la guía |
| Final: unitarios + integración + ≥1 E2E, evidencia, seed, `.env.example`, credenciales de prueba | Fases 4-6 |
| Ramas `feature/entrega-1-cmr`, `feature/entrega-2-cmr`, `final-project-cmr` + Typeform | `/checklist-entrega` |

## 2. Premisas reutilizadas por sesión

| Sesión | Premisa que reutilizamos | Riesgo que evita | Fase del proyecto |
|---|---|---|---|
| **S1** Harness | Reglas en `CLAUDE.md` + verificación posterior; un subagente revisor es una *guía*, un hook es *garantía*. El resumen vive en el PR, no en el chat. | Agente sin memoria del proyecto; información perdida en la conversación | 0 (hecho) |
| **S2** SDD / PRD | Plan mode para explorar; **5 preguntas, una sola ronda**; "quédate a nivel de producto"; **alcance escrito a disco antes del PRD** (`docs/prd/alcance-mvp.md`); PRD con secciones numeradas, `[SUPUESTO]` en lugar de cifras inventadas; revisión adversarial **priorizada por riesgo**; política de aceptación (solo contradicciones internas; decisiones de producto a *puntos abiertos*); historias INVEST → criterios DADO/CUANDO/ENTONCES **sin endpoints ni status codes** → tickets que **heredan** criterios y **nombran la capa sin diseñar**; grafo de dependencias; orden por **valor + dependencia** (la primera historia es la que habilita las demás); tallas S/M/L sin horas. | PRD que baja a tablas/endpoints; scope creep; alcance que vive solo en el chat; backlog "bonito" pero no ejecutable; falsa precisión en estimaciones | 1 y 3 |
| **S3** OpenSpec | `openspec init --tools claude`; `/opsx:propose → apply → verify → archive`; specs vivas con `Requirement`/`Scenario` WHEN/THEN; `verify` es IA opinando, no una puerta; no usar OpenSpec para cambios acotados o spikes. Implementar por capas (`apply` solo backend, luego frontend). | Agente que improvisa en vez de seguir la spec; burocracia en cambios pequeños | 4 y 5 |
| **S4** Verificación / adversarial | Tests verdes ≠ correcto; revisor que **refuta**, no valida; cada hallazgo se contrasta con la spec antes de aplicarlo; matriz de trazabilidad requisito → test. | Falsa confianza en la suite; aplicar hallazgos sin criterio | 5 |
| **S5** Guardrails | Auditar las reglas de `CLAUDE.md`: cuáles se cumplen solas, cuáles no se comprueban; lo crítico va en hook o CI; los secretos no llegan a PRs desde forks. | Reglas decorativas; guardarraíles que se apagan | 0, 5 |
| **S6** Legacy | Inventariar antes de cambiar; hallazgos numerados y priorizados. | — (sin legacy) solo el método de inventario | 5 |
| **S8** Evals | Una regla escrita no es una regla cumplida; un grader que nunca estuvo en rojo no prueba nada; comparar contra línea base. | Creer que el registro de prompts o las reglas funcionan sin medirlo | 5 (opcional, plus) |
| **S9** Ética y privacidad | Inventario de datos personales y secretos; seed con datos **seudonimizados** (dominios `example.com`); análisis de amenazas en `docs/seguridad/`. | Datos reales de empresas/personas en el repo público | 2 (seguridad), 4 (seed) |
| **S10** Base de datos | Leer el esquema antes de escribir consultas; valores permitidos con **CHECK** en BD; toda FK declara `ON DELETE` y su porqué; toda migración con `down` probada ida-vuelta-ida; no borrar/renombrar columnas con datos en el mismo cambio. | Catálogos con valores inválidos (p. ej. ciclo de vida libre); migraciones irreversibles | 2 (modelo), 4 |
| **S11** Backend | **Tests de contrato primero**, uno por Scenario, por un subagente que **no lee la implementación**; ver el rojo; **congelar** los tests (hash); otro subagente implementa sin tocar tests. Validator = forma; servicio = reglas que consultan la BD. | Verde falso; el agente relaja los tests para pasar | 4 y 5 |
| **S12** Frontend | Inventario del catálogo de componentes; piezas nuevas desde el catálogo (no a mano), sin colores/valores inventados; skill `frontend-feature`. | UI inconsistente; valores mágicos | 4 y 5 |
| **Transversal** | **Fijar nombres en el prompt** (archivos, IDs, rutas) cuando un paso posterior los consume; la IA no es determinista: se compara la *forma*, no el texto. | Pasos encadenados que no encuentran lo que el anterior creó | Todas |

## 3. Lo que tomamos de los proyectos de ejemplo

| Ejemplo | Qué replicamos | Qué no |
|---|---|---|
| **Example1** (BootBookingCamp, PHP + React) | Documentación numerada que calca la plantilla (0-ficha → 6-tickets) enlazada desde el README; *mock/seed first* (funciona sin depender de datos reales); **Repository Pattern** para desacoplar persistencia; tests en backend y frontend con cobertura medida; README con "Instalación en 2 minutos". | Instrucciones XAMPP/PHP. |
| **Example2** (chatbot RAG, FastAPI + GCP) | `prompts.md` siguiendo las secciones de la plantilla, con prompts **largos y con contexto real** (rol + problema + restricciones + "enfócate en el QUÉ, no en el CÓMO"); prompts de corrección que dicen qué no inventar; enlace a la conversación completa (nuestro `docs/ai-log/prompts-log.md`); seguridad y privacidad documentadas. | Infraestructura GCP (sobredimensionada para nuestro MVP). |

## 4. Reglas que se derivan para este proyecto

1. El PRD es **de producto**: sin tablas, endpoints ni tipos. El diseño técnico vive en `docs/arquitectura`, `docs/datos`, `docs/api`.
2. Lo acordado se guarda **en archivo antes del siguiente paso**; el siguiente prompt lee el archivo, no el chat.
3. IDs y nombres de archivo los fijamos nosotros en el prompt (`EAM-xx`, `docs/prd/...`).
4. Revisión adversarial en cada artefacto clave (PRD, modelo de datos, API, implementación).
5. Tests de contrato antes que implementación, y congelados.
6. Datos de demo seudonimizados; ninguna información de clientes o empleadores reales.
