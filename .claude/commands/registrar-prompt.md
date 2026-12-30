---
description: Cura un prompt del log automático y lo registra en prompts.md con el formato de la entrega
argument-hint: "[sección 1-7] [id del log P-... o 'último'] [ajuste humano opcional]"
---

Registra un prompt clave en `prompts.md` (registro de IA obligatorio del Proyecto Final).

Argumentos: $ARGUMENTS

Pasos:
1. Lee `docs/ai-log/prompts-log.md`. Si no se indicó id, toma el último prompt relevante (ignora prompts triviales tipo "ok", "sigue", "sí").
2. Lee `prompts.md` y localiza la sección pedida (1 Descripción general, 2.x Arquitectura, 3 Modelo de datos, 4 API, 5 Historias, 6 Tickets, 7 Pull Requests). Si no se indicó sección, propón la más adecuada y pregúntame.
3. Si la sección ya tiene 5 prompts, muéstrame los existentes y pregúntame cuál reemplazar. No borres nada sin mi OK.
4. Rellena el siguiente `**Prompt N:**` libre con este formato exacto:

   **Prompt N:** _[título corto]_

   - **Objetivo:** [una oración: propósito y contexto del prompt]
   - **Herramienta:** Claude Code
   - **Modelo:** [modelo del log o del transcript]
   - **Modo:** [plan | auto | normal…]
   - **Fase del ciclo de vida:** análisis | diseño | implementación | testing | despliegue | mantenimiento

   ```text
   [prompt literal del log; si es un workflow, un bloque por prompt con su id P-…]
   ```

   - **Impacto en el proyecto:** [pocas líneas: resultado y artefacto generado con su ruta]
   - **Criterio humano:** [qué corregí o decidí yo; remite a los puntos de la sección «Criterio humano» cuando corresponda]

5. Si no me pasaste el ajuste humano, **pregúntamelo antes de escribir**; no lo inventes.
6. Actualiza, si procede, las secciones iniciales de `prompts.md` (Herramientas, Modelos, Contexto avanzado) cuando aparezca algo nuevo.
7. Muéstrame el diff final.
