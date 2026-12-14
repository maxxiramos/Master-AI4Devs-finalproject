---
description: Genera la descripción de una PR y su resumen para la sección 7 del readme
argument-hint: "[rama o número de PR]"
---

Documenta la PR / rama **$ARGUMENTS**.

1. Revisa el diff contra `main` (`git diff main...HEAD --stat` y el diff completo).
2. Redacta la descripción de la PR: qué historia/ticket resuelve, cambios por capa (BD, backend, frontend, tests), cómo probarlo y riesgos.
3. Prepara una entrada para `README.md` → sección 7 (`**Pull Request N**`) de 4-6 líneas. Si ya hay 3, pregúntame si reemplazar.
4. No crees la PR ni hagas push: muéstrame el texto y espera mi OK.
5. Si esta PR fue clave en el uso de IA, propón registrarla con `/registrar-prompt 7`.
