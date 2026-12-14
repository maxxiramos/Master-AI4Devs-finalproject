---
description: Verifica el repositorio contra el checklist oficial de una entrega (1, 2 o final)
argument-hint: "[1 | 2 | final]"
---

Audita el repositorio contra el checklist de la entrega **$ARGUMENTS** del Proyecto Final AI4Devs.
No cambies nada: solo informa. Para cada punto responde ✅ / ⚠️ / ❌ con la evidencia (ruta o comando ejecutado).

**Entrega 1 — Documentación técnica (0% código)**
- `README.md` secciones 0 a 6 con contenido propio (sin los textos guía `>` de la plantilla).
- Ficha (0), objetivo y 3-5 funcionalidades must-have (1), diagrama y componentes de arquitectura (2), modelo de datos en mermaid con PK/FK (3), API en OpenAPI (máx. 3 endpoints) (4), 3 historias de usuario con criterios de aceptación (5), 3 tickets: uno backend, uno frontend y uno de base de datos (6), stack tecnológico.
- Coherencia: cada endpoint usa entidades del modelo de datos; cada ticket cuelga de una historia; cada historia de una funcionalidad must-have.
- IA planificada o usada en al menos 4 de las 6 fases del ciclo de vida.
- `prompts.md` con registro inicial (Herramientas, Modelos, Contexto avanzado, prompts de secciones 1-6, Criterio humano).

**Entrega 2 — Código funcional** (incluye todo lo de la Entrega 1)
- Scaffolds de frontend, backend y BD conectados.
- Al menos una funcionalidad operativa de extremo a extremo (indica cómo comprobarlo y compruébalo).
- `.env.example` presente, ningún secreto en el repo (busca claves/tokens en el historial de git también).

**Final** (incluye todo lo anterior)
- 3-5 funcionalidades 100% operativas.
- Tests unitarios + integración + al menos un E2E del flujo principal; ejecútalos y muestra el resultado.
- Evidencia: URL pública, video 2-3 min o pasos de revisión local con credenciales de prueba.
- `README.md`: instalación, seed de datos, `.env.example`, docker-compose si aplica, credenciales de prueba, sección 7 con 3 PRs.
- `prompts.md` completo: 3-5 prompts/workflows clave, criterio humano.

**Siempre**
- Rama actual y nombre esperado: `feature/entrega-1-xx`, `feature/entrega-2-xx` o `final-project-xx` (iniciales en minúsculas).
- Recordatorio final: la entrega es rama + Typeform (https://lidr.typeform.com/proyectoai4devs), con el mismo correo del calendario de formación.

Termina con una lista priorizada de lo que falta.
