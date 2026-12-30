# Registro de uso de IA — Proyecto Final AI4Devs

> Log completo y automático de prompts: [`docs/ai-log/prompts-log.md`](docs/ai-log/prompts-log.md).
> Este archivo recoge solo los prompts y workflows clave (entre 3 y 5 por sección), curados con `/registrar-prompt`.

## Herramientas

| Herramienta | Fases en que se usó | Para qué |
|---|---|---|
| Claude Code | Análisis (fase 1) | Descubrimiento del problema, alcance del MVP, redacción del PRD, revisión adversarial y README (secciones 0 y 1). Modo plan para las propuestas y modo auto para aplicarlas |

## Modelos

| Modelo | Fase | Motivo de la elección |
|---|---|---|
| claude-opus-5-5 | Análisis (fase 1) | El Centro de Ayuda de Claude lo recomienda para razonamiento profundo, decisiones de arquitectura, refactorizaciones multiarchivo y depuración compleja: su razonamiento superior permite entender el impacto global en repositorios grandes y resolver ambigüedades, y se recomienda en la fase de planificación, donde ese razonamiento aporta más valor |

## Contexto avanzado

- `CLAUDE.md`: reglas del proyecto (stack, flujo SDD, calidad, seguridad, registro de IA).
- Hooks (`.claude/settings.json` + `.claude/hooks/harness.mjs`): registro automático de prompts (`UserPromptSubmit`), modelo de la sesión (`SessionStart`) y guardarraíl que bloquea el acceso a `.env` (`PreToolUse`).
- Comandos: `/registrar-prompt`, `/checklist-entrega`, `/documentar-pr`.
- OpenSpec (`/opsx:*`): _pendiente_.

## Criterio humano

> Resumen de las correcciones y decisiones propias más relevantes sobre el output de la IA (alucinaciones, recortes de alcance, cambios de arquitectura…).

**Fase de análisis: alcance del MVP (`docs/prd/alcance-mvp.md`)**

- **Supuesto corregido.** La IA supuso que dominios, capacidades y tecnologías eran listas planas. Lo corregí: cada uno tiene ficha propia, con sus atributos mínimos en el MVP.
- **Relaciones entre catálogos.** Las definí yo:
  - un dominio explota capacidades, y una capacidad puede pertenecer a varios dominios o a ninguno (la IA había supuesto «como máximo uno»);
  - una capacidad puede estar cubierta por aplicaciones o por ninguna.
- **Pertenencia deducida.** Decidí que los dominios de una aplicación, y las aplicaciones de un dominio, se deducen de las capacidades que digitaliza, en lugar de asignarse a mano. Elegí la opción que ataca la causa del problema: listas de aplicaciones por dominio que quedan desactualizadas. *Lo revisé después en el PRD: ver «vínculo explícito de tres posiciones».*
- **Fichas mínimas.** Las precisé yo:
  - el dominio tiene responsable;
  - la capacidad y la tecnología no lo tienen en el MVP;
  - la tecnología lleva vendor y fecha de disponibilidad en el mercado.
- **Fronteras del MVP.** Fijé lo que queda fuera: ArchiMate, diagramas, workflows de aprobación, integraciones CMDB/ServiceNow, multi-tenant, SSO corporativo e informes avanzados.
- **Riesgo de plazo.** Acepté el recorte parcial de la importación inicial (F3) que propuso la IA, y fui más allá: si el plazo aprieta, F3 puede salir del MVP por completo. Además pedí a la IA un recorte parcial de la consulta (F4) que conservara las 5 preguntas guía, y lo acepté.

**Fase de análisis: PRD (`docs/prd/eam-lite-mvp.md`), tras la revisión adversarial**

- **Política de aceptación.** De los hallazgos de la revisión adversarial acepté las contradicciones internas y los que decidí yo. Los que eran decisiones de producto los llevé a Puntos abiertos, y aplacé el troceo de E3, E4 y E5 para verlo uno a uno.
- **Vínculo explícito de tres posiciones.** La IA detectó que la deducción de dominios daba falsos positivos cuando una capacidad la explotan varios dominios. Sustituí la deducción por un vínculo *Dominio – Capacidad – Aplicación* que se declara explícitamente:
  - el dominio es opcional (aplicación que digitaliza una capacidad que ningún dominio explota);
  - la aplicación es opcional (dominio que abarca una capacidad sin digitalizar);
  - pedí detallar el alta, la modificación y la baja de los vínculos sin aumentar la complejidad del MVP.
- **Alcance honesto del episodio del PO.** Reformulé la propuesta de valor: el MVP *minimiza* el episodio porque el PO consulta el estado actual, siempre que AE dé de alta la aplicación en cuanto se planifica. La carga por otros stakeholders, mediante flujos de trabajo, la dejé para después del MVP.
- **Retirada frente a eliminación.**
  - *Retirada* es un valor del ciclo de vida y equivale a una baja lógica: la aplicación conserva sus vínculos. Eliminar es un borrado físico.
  - Una aplicación *Deprecada* sigue cubriendo sus capacidades; una *Retirada* no.
  - Las aplicaciones retiradas siguen apareciendo en su dominio y se excluyen con el filtro de ciclo de vida.
  - Las 5 preguntas guía se responden con listados y filtros.
- **Tecnología obligatoria.** Toda aplicación tiene al menos una tecnología desde el alta, y en la importación una aplicación sin tecnología es un fallo. El estado de completitud lo dejé para después del MVP.
- **Identificación por nombre.** El identificador lo asigna el sistema. Los usuarios identifican los elementos por su nombre, que es único dentro de su catálogo y editable, y el sistema avisa si se repite.
- **E3 recortada como previsión.** Acepté la sugerencia de la IA: el PRD presenta la versión recortada de la importación como lo más probable, no como contingencia.
- **Supuesto sobre Auditoría.** Lo fijé como cierto: a Auditoría le basta la fecha de última actualización, así que el historial de cambios queda fuera del MVP.
- **Reglas de acceso y consulta.**
  - Un Admin no puede desactivarse a sí mismo.
  - Un catálogo vacío muestra un mensaje que lo indica.
- **Otras aclaraciones.**
  - El responsable/PO de una aplicación es opcional: no saberlo es parte de madurar el gobierno de TI.
  - La interfaz del MVP está en español, con varios idiomas previstos para después.
- **Troceo de E5 (hallazgo H7).**
  - Decidí que la autenticación debe quedar preparada para delegarse después del MVP a un SSO corporativo o a un social login.
  - Pedí trocear E5 en lo mínimo que cabe en el plazo. Acepté la propuesta de la IA:
    - E5 se mantiene como una única épica, para conservar 5 must-have, dividida en tres historias: E5.1 Iniciar y cerrar sesión, E5.2 Gestionar usuarios y E5.3 Permisos por rol;
    - el usuario se identifica por su correo, y su acceso y su rol se deciden siempre dentro de la herramienta (RNF-11);
    - quedan fuera la recuperación de contraseña por correo, la autenticación multifactor, el bloqueo por intentos fallidos y el registro de accesos.
- **Simplificación de E4 (hallazgo H8).**
  - Pedí simplificar la búsqueda y la consulta de los catálogos a lo mínimo que cabe en el plazo. Pedí aclarar qué filtros tiene cada pantalla y qué es una «ficha». Acepté la propuesta de la IA:
    - la ficha es el pivote de la consulta: las fichas del dominio, la capacidad y la tecnología responden 3 de las 5 preguntas guía sin filtros;
    - E4 se divide en tres historias: E4.1 Listar y buscar (solo por nombre), E4.2 Ficha con relaciones y E4.3 Filtros de las preguntas guía;
    - E4.3 tiene solo dos filtros, no combinables: ciclo de vida de las aplicaciones (un valor) y cobertura de las capacidades;
    - cada elemento tiene una única ficha, en modo lectura, desde la que el Editor también lo mantiene; el alta se inicia desde el listado;
    - lo que antes era el recorte parcial de E4 es ahora su alcance base, y E4 ya no forma parte de la contingencia de plazo.
- **Simplificación de E3 (hallazgo H9).**
  - Decidí que la importación sea solo en formato CSV. Acepté la propuesta de la IA:
    - E3 se divide en dos historias: E3.1 Importar un catálogo (un archivo CSV por catálogo, solo si el catálogo está vacío) y E3.2 Importar vínculos (Dominio, Capacidad y Aplicación, solo con elementos que ya existen);
    - los archivos se cargan en un orden fijo (tecnologías → dominios → capacidades → aplicaciones → vínculos), sin referencias a filas del mismo archivo; cada archivo se carga entero o no se carga;
    - desaparece la «versión recortada»: la contingencia pasa a ser importar solo aplicaciones y vínculos y, después, sacar E3 del MVP;
    - por coherencia, también acepté dejar E6 (Exportación) solo en CSV.
- **Cierre de puntos abiertos del PRD.** Decidí:
  - nombre del producto: EAM Lite;
  - mantener por ahora los valores propuestos de ciclo de vida y criticidad, revisables después del MVP;
  - volumen de referencia: entre 400 y 500 aplicaciones y entre 20 y 50 dominios;
  - para la demo, el MVP funciona en una PC; se proyecta un despliegue en IaaS/PaaS con una URL restringida por VPN;
  - aceptar los valores de buenas prácticas que propuso la IA: 30 minutos de inactividad (OWASP) y contraseñas de al menos 15 caracteres (NIST);
  - cambiar «cubierta» por «cubierta o prevista», porque las aplicaciones *Planificadas* y *En desarrollo* cuentan;
  - mantener el responsable escrito libremente, pidiendo nombre completo (nombres y apellidos);
  - comparar los nombres para la unicidad con la misma regla que la búsqueda;
  - poner la fecha de extracción en el nombre del archivo exportado;
  - cargar las relaciones Aplicación – Tecnología en un archivo CSV aparte;
  - pedir que se aclare qué es una «interacción»;
  - que los CSV de importación y de exportación sigan la especificación oficial RFC 4180, en lugar de validarlos contra una hoja de cálculo concreta.
  - Ajuste de la IA que acepté: como toda aplicación necesita al menos una tecnología, el archivo de aplicaciones y el de relaciones Aplicación – Tecnología se cargan juntos, todo o nada.

---

> Detalla en esta sección los prompts principales utilizados durante la creación del proyecto, que justifiquen el uso de asistentes de código en todas las fases del ciclo de vida del desarrollo. Esperamos entre 3 a 5 por sección, principalmente los de creación inicial o  los de corrección o adición de funcionalidades que consideres más relevantes.
> Puedes añadir adicionalmente la conversación completa como link o archivo adjunto si así lo consideras


## Índice

1. [Descripción general del producto](#1-descripción-general-del-producto)
2. [Arquitectura del sistema](#2-arquitectura-del-sistema)
3. [Modelo de datos](#3-modelo-de-datos)
4. [Especificación de la API](#4-especificación-de-la-api)
5. [Historias de usuario](#5-historias-de-usuario)
6. [Tickets de trabajo](#6-tickets-de-trabajo)
7. [Pull requests](#7-pull-requests)

---

## 1. Descripción general del producto

**Prompt 1:** _Descubrimiento con un product partner escéptico_

- **Objetivo:** Que la IA, actuando como product partner escéptico, me hiciera las 5 preguntas que más reducían la incertidumbre sobre el problema, los usuarios y el alcance de mi idea, antes de proponer nada.
- **Herramienta:** Claude Code
- **Modelo:** claude-opus-5-5
- **Modo:** Auto (prompt inicial) y Plan (mis respuestas).

_Prompt — `P-20261217214905`_

```text
Actúa como product partner escéptico. Este repositorio está vacío salvo el harness (CLAUDE.md, .claude/, docs/): no hay código ni modelo de datos todavía. Esta es mi idea para el Proyecto Final del Master AI4Devs: «Soy arquitecto empresarial. En muchas empresas los equipos de Arquitectura Empresarial no tienen presupuesto para herramientas EAM comerciales (LeanIX, Bizzdesign, MEGA) ni para el soporte de Essential, así que llevan sus catálogos de arquitectura en Excel: mantenerlos es pesado y repetitivo, y los stakeholders de dentro y de fuera del equipo no tienen una forma sencilla de consultarlos. Quiero una herramienta EAM web ligera que centralice esos catálogos, facilite su mantenimiento y permita consultas básicas.» 
Antes de proponer nada, hazme las 5 preguntas que más reducirían la incertidumbre sobre el problema, los usuarios y el alcance. No asumas; pregunta. Una sola ronda: con mis respuestas, continúa sin abrir otra tanda de preguntas. Quédate a nivel de producto: nada de modelo de datos, esquema, endpoints ni tecnología, eso se decide más adelante. Restricción dura: el MVP debe tener entre 3 y 5 funcionalidades must-have y construirse por una persona en unas 6 semanas a tiempo parcial.
```

_Mis respuestas a las 5 preguntas — `P-20261217224206`_

```text
- Qué duele hoy: mantener a mano N Excels de dominios/aplicaciones/capacidades/stack-tecnológico, versiones divergentes, nadie sabe cuál es la buena.
- Quién cobra el valor: arquitectos del equipo EA y stakeholders de consulta (otras áreas de TI, negocio, auditoría).
- Episodio concreto: Un PO solicitó la lista de aplicativos de un Dominio, luego de un mes siguió utilizandola, sin tener actualizada la lista, esto ocasionó que no consideré el impacto en una nueva Aplicación dentro del Dominio construida por otro equipo en el transcurso.
- Usuarios y roles: Editores (arquitecto empresarial de Negocio, arquitecto empresarial de Aplicaciones, arquitecto empresarial de Técnología y otros del área de EA) y Consulta (solo lectura, hay varios stakeholders que leen, el más importante son representantes del área de auditoria interna); Admin (el Jefe del área de EA).
- Primer usuario concreto: Es un CASO DE ESTUDIO, no un cliente real. Debe considerarse la escalabilidad del producto, a medida que el mismo vaya madurando y amplie sus capacidades.
- Fronteras: una sola organización (sin multi-tenant); sin ArchiMate ni diagramas libres; sin workflows de aprobación.
- Convive o sustituye: sustituye al Excel como fuente de verdad; la importación es una sola vez.
- Qué decisión cambia para el stakeholder: saber qué aplicaciones soportan una capacidad y su ciclo de vida sin preguntar al equipo EA.
- Éxito a 1 mes: el equipo de EA deja de mantener el Excel; los stakeholders consultan sin pedir el archivo, su OPEX y CAPEX es menor a productos de mercado.
- Qué catálogos entran en el MVP: Dominios, Aplicaciones y capacidades de negocio, tecnologías (stack-tecnológico).
- Qué atributos mínimos tiene una aplicación: ID, nombre, descripción, Dominio al que pretenece, responsable o PO, ciclo de vida, criticidad, capacidades de negocio, tecnologia/s con la que esta construida.
- Cómo se consume el catálogo: búsqueda y filtros varios, por ejemplo por ciclo de vida (qué aplicaciones están deprecadas?) / capacidad («¿qué aplicaciones soportan la capacidad X?») / responsable / vista de detalle, heatmap y exportación, tecnología («¿qué se ve afectado si retiramos la tecnología Y?»).
```

- **Impacto en el proyecto:** fijó el problema real (Excels divergentes sin fuente de verdad), los tres roles (Editor, Consulta, Admin), el episodio del PO que sirve de caso de uso, las fronteras (una organización, sin ArchiMate ni workflows) y los catálogos del MVP. Todo lo posterior parte de aquí.
- **Criterio humano:** el contenido de las respuestas es mío: el dolor, el episodio del PO, los roles, que es un caso de estudio y no un cliente real, y las fronteras. La IA no propuso nada hasta tenerlas, como le pedí («No asumas; pregunta»).

**Prompt 2:** _Propuesta y consolidación del alcance del MVP_

- **Objetivo:** Corregir los supuestos de la IA sobre los catálogos y sus relaciones, y obtener un alcance de MVP recortado (3-5 must-have, 1-2 should-have) guardado en archivo para que no dependiera del chat.
- **Herramienta:** Claude Code
- **Modelo:** claude-opus-5-5
- **Modo:** Plan (correcciones y propuesta) → Auto (consolidación en archivo).

_Corrección: catálogos con ficha propia y relaciones — `P-20261217234048`_

```text
- Los Dominios, Capacidades y Tecnologías no son listas planas. Cada tiene sus detalles, en el MVP es deseable que tenga los 
mínimos.
- Los Dominios, las Capacidades y las Aplicaciones tienen una relación entre ellos. Un Dominio tiene una serie de Capacidades. Una Aplicación cubré o sistematiza ciertas Capacidades. Una Capacidad puede pertecer a un Dominio pero no estar cubierta por ninguna Aplicación. Asi también una Capacidad puede estar cubierta, brindada o digitalizada por una Aplicación pero no esta siendo explotada por ningun Dominio. Asi un Dominio posee N Aplicaciones que son las que cubren o digitalizan parte de sus Capacidades. Por otro lado, una Aplicación puede pertenecer a varios Dominios, que son aquellos que explotan sus Capacidades.

- Fuera del MVP: ArchiMate, diagramas, workflows de aprobación, integraciones CMDB/ServiceNow, multi-tenant, SSO corporativo, informes avanzados.
```

_Respuestas y pedido del alcance — `P-20261218001823`_

```text
- Sí, el Dominio de cada Aplicación se deduce de sus Capacidades. Como asi tambien las Aplicaciones de un Dominio se deduce de las Capacidades digitalizadas por las primeras.
- Una Capacidad puede pertenecer a varios Dominios, o a ninguno.
- Un Dominio tiene Responsable. Pero una Capacidad y una Tecnología (al menos para el MVP) no tienen responsables.
- Una Tecnología puede tener un Vendor, además de su fecha de creación o de disponible al mercado.

Con mis respuestas, propón el alcance de un MVP: problema, usuarios, propuesta de valor, alcance (in) y NO-alcance (out). Sé agresivo recortando: es un MVP, no el producto final. Justifica cada exclusión.
El alcance debe quedar en 3 a 5 funcionalidades must-have y 1 o 2 should-have, cada una formulable como historia de usuario.

Las decisiones dadas por mi persona apúntalas como "criterio humano" para prompts.md.
```

_Consolidación en archivo — `P-20261218003355`_

```text
- Riesgo de plazo: Si el plazo aprieta, F3 puede ser recordato a lo sugerido, he incluso, fuera del MVP.

Consolida lo anterior en un alcance final en 5 bloques (problema, usuarios, propuesta de valor, alcance,
NO-alcance), listo para ser la base de un PRD. En "alcance" numera las funcionalidades must-have como F1..Fn y
las should-have como S1..Sn. Guarda ese alcance consensuado en docs/prd/alcance-mvp.md, para que no dependa
de la conversación. Todavía no escribas el PRD.
```

- **Impacto en el proyecto:** generó [`docs/prd/alcance-mvp.md`](docs/prd/alcance-mvp.md) con los 5 bloques (problema, usuarios, propuesta de valor, alcance F1..F5 y S1..S2, NO-alcance justificado), que es la entrada del PRD.
- **Criterio humano:** ver en «Criterio humano» → *Fase de análisis: alcance del MVP*: «Supuesto corregido», «Relaciones entre catálogos», «Pertenencia deducida» (revisada después en el PRD), «Fichas mínimas», «Fronteras del MVP» y «Riesgo de plazo» (incluido el recorte parcial de F4 que pedí después).

**Prompt 3:** _Redacción del PRD_

- **Objetivo:** Convertir el alcance consensuado en un PRD de producto de 11 secciones, concreto y testable, con épicas trazables a F/S y requisitos RF/RNF numerados, sin diseño técnico ni cifras inventadas.
- **Herramienta:** Claude Code
- **Modelo:** claude-opus-5-5
- **Modo:** Auto.

_Prompt — `P-20261218013622`_

```text
Lee @docs/prd/alcance-mvp.md.
Redacta el PRD del MVP en docs/prd/eam-lite-mvp.md. Estructura: 1) Problema y contexto, 2) Usuarios, roles y
jobs-to-be-done, 3) Propuesta de valor y caso de uso principal (qué introduce el usuario y qué le devuelve el
sistema), 4) Alcance / Fuera de alcance, 5) Épicas (Funcionalidades) del MVP: mapea las F1..Fn y luego las
S1..Sn del alcance a épicas E1..En, en ese mismo orden y con esos identificadores (p. ej. F1→E1, F2→E2…, y las
S a continuación), dando a cada épica un nombre representativo (una línea cada una: Ex «nombre» (Fy/Sy) + qué
agrupa). Marca como [should-have] las épicas que vienen de S1..Sn, 6) Requisitos funcionales a nivel producto
(numerados RF-1…, cada uno referenciando su épica Ex; el qué, NO endpoints ni tablas ni modelo de datos),
7) Requisitos no funcionales (incluida privacidad: los datos de demo serán ficticios), 8) Restricciones
(proyecto individual, ~6 semanas a tiempo parcial; el MVP debe proyectarse para poder desplegarse en un plan
gratuito, y cómo se disponibiliza aún está por decidir; no menciones stack ni tecnologías, se definen más
adelante), 9) Métricas de éxito, 10) Riesgos y supuestos, 11) Puntos abiertos.
Sé concreto y testable. No incluyas diseño técnico (ER, arquitectura, C4): esto es producto. No inventes cifras
de mercado; si algo es supuesto, márcalo como [SUPUESTO].
```

_Seguimiento — `P-20261218190424`_

```text
Revisa el PRD y saca cualquier detalle técnico que se haya colado (nombres de tabla, endpoints, tipos de campo). Súbelo a lenguaje de producto.
```

- **Impacto en el proyecto:** generó [`docs/prd/eam-lite-mvp.md`](docs/prd/eam-lite-mvp.md): épicas E1..E7 (E6 y E7 [should-have]), requisitos funcionales RF-n por épica, no funcionales (incluida la privacidad de los datos de demo), restricciones, métricas, riesgos con [SUPUESTO] y puntos abiertos. Es la fuente de las secciones 0 y 1 del `README.md`.
- **Criterio humano:** fijé en el prompt los nombres de archivo, los identificadores (F→E, RF-n) y el nivel de producto. Al revisarlo pedí sacar los detalles técnicos que se habían colado (tipos de campo, términos de implementación) y subirlos a lenguaje de producto; lo repetí tras los troceos. Las decisiones de contenido llegaron con la revisión adversarial (Prompt 4).

**Prompt 4:** _Revisión adversarial del PRD y aceptación de hallazgos_

- **Objetivo:** Que la IA cambiara de sombrero y atacara el PRD (ambigüedades, supuestos críticos, scope creep, métricas no medibles, épicas no construibles en plazo), y después aplicar solo los hallazgos que yo aceptara.
- **Herramienta:** Claude Code
- **Modelo:** claude-opus-5-5
- **Modo:** Auto.

_Revisión (sin editar el archivo) — `P-20261221203430`_

```text
Ahora cambia de sombrero: sé un revisor de producto adversarial. Lee @docs/prd/eam-lite-mvp.md y atácalo. ¿Qué requisitos son ambiguos o no testables? ¿Qué supuesto, si es falso, tumba el MVP entero? ¿Dónde hay scope creep escondido (una E que esconde dos o tres)? ¿Qué métrica de éxito no se puede medir de verdad? ¿Qué E no se puede construir y probar (unitario, integración y E2E) en el plazo? Prioriza por riesgo. No edites el archivo.
```

_Política de aceptación y decisiones H1–H17 — `P-20261224005048`_

```text
De tus hallazgos acepto los que sean una CONTRADICCIÓN INTERNA del documento (donde el PRD se pide algo que él mismo prohíbe, o promete algo que su alcance impide cumplir) y además de los que decido yo en la lista mas abajo.
Resuélvelos por el lado honesto: si algo no se puede medir o cumplir, se declara así, sin mitigaciones de adorno.
Los que sean decisiones de producto van a "Puntos abiertos", cada uno con tu argumento resumido y lo que haría falta para decidirlo. 
Por ahora, las épicas E1..En que no son [should-have] se quedan DENTRO del alcance salvo que yo diga lo contrario.
Actualiza docs/prd/eam-lite-mvp.md con eso y nada más. No reescribas secciones que ningún hallazgo toque.

Lista de decisiones y definiciones:

H1. La relación entre las entidades Dominios, Capacidades y Aplicaciones, es una relación ternaria. Esta debe setearse explísitamente colocando los tres valores, es decir, DominioX-CapacidadY-AplicaciónZ. Pudiendo ser Dominio opcional, si se declara Capacidad y Aplicación (esta es la manera de declarar que una Aplicación tiene digitalizada una Capacidad pero no esta explotada por ningún Dominio); y también la Aplicación puede ser opcional, si se declara Dominio y Capacidad (esta es la manera de declarar que un Dominio tiene cubre o abarca una Capacidad pero no esta digitalizada por ninguna Aplicación).
Además sobre este asunto, mejora en mayor detalle (sin entrar en aspectos tecnicos, siempre desde el punto funcional) el cómo se realiza el alta, modificación y baja de las relaciones Dominio-Capacidad-Aplicación. Ten en consideración la UX y CX de los usuarios editores, pero que no amplie la complejidad inicial de este MVP. Listame y descríbeme lo propuesto respecto a este punto.

H2. Reformulalo, considerando que esto es un MVP. Parte de un EAM conlleva la digitalizacion de flujos de trabajo donde la edición y carga de diferentes entidades son realizadas por otros stakeholders más allá de un equipo de AE. Pero como se mencionó estó no forma parte del MVP. El MVP ayuda a minimizar el episodio del PO dandole la libertad de consultar la herramienta (obviamente considerando que alguien a cargado la nueva Aplicación al momento de ser planificada).

H4. "Retirada" es un valor del ciclo de vida que se toma como una baja lógica. Sus relaciones deben seguir persistiendo. La *eliminación* si es la borrado físico.
Respecto a las preguntas sin resolver:
- ¿Una aplicación en estado Retirada o Deprecada cuenta como cobertura en «capacidades sin cobertura» y en el heatmap? Que una Aplicación esté deprecada (o en desuso) significa que sigue existiendo y, por lo general, puede seguir funcionando por un tiempo, pero el fabricante o equipo ya no la recomienda y planea dejar de mantenerla, retirarla o reemplazarla por otra alternativa. Por lo cual cuenta en la cobertura de sus capacidades. Esto cambia cuando pasa a estado de Retirada, en el cual ya no cubre sus capacidades para un conteo de estado operativo.
- ¿Aparece entre las aplicaciones deducidas de un dominio? Sí. Si se quiere ver las Aplicaciones utilizadas por un Dominio en estado operativo se debe filtrar por su estado en el Ciclo de Vida (Retirada, es fuera de estado operativo).
- Las 5 preguntas, deben ser respondidas por el uso de consulta de catálogos aplicando los filtros posibles. Ejemplo: Si quiero las "aplicaciones deprecadas", debo listas las Aplicaciones filtrando por su Ciclo de Vida igual a deprecada.

H5. En el RF-10 (E2) Elimina el [SUPUESTO]. Durante el alta de una Aplicacións debe setearse al menos una Tecnología. El estado de completitud de entidades será un requerimiento proyectado a abordar luego del MVP. 
En el caso de la importación, se toma como una falla si una Aplicación no tiene seteada al menos una Tecnología.

H6. Todo ID es autoasignado por el sistema. Todo ID es un identificador para el sistema, los usuarios identifican las entidades (Dominios, Capacidades, Aplicaciones, Tecnologias) por sus nombres. De esta manera, los nombres de las diferentes entidades, son unicos e irrepetibles. Ejemplo el nombre de una Aplicación debe ser unico e irrepetible. Los nombres son editables, el sistema debe dar aviso en caso de querer ingresar un nombre ya existente.

H10. Modifica de forma de tomar tu sugerencia de que el PRD debería decirlo como lo más probable, no como contingencia.

H14. El supuesto se toma como verdadero: «a Auditoría le basta la fecha de última actualización».

H15. Corrige este hallazgo.

H16. Un Admin no puede desactivarse a sí mismo. Realiza las correcciones en función de esta definición.

H17. Cuando un Catalogo esta vacio, la consulta debe mostrar un mensaje que indique este hecho.

Otros aclaraciones:
- El responsable/PO de una Aplicación no es obligatorio. En muchas organizaciones (por falta de maduración o completitud de gobierno) no presentan un Owner para cada Aplicativo. El no saberlo es parte de las preguntas necesarias para madurar el Gobierno TI.
- El RNF-6 Idioma: la interfaz inicial será en español. Se debe contemplar que luego del MVP se proyecta mostrar la interfaz en varios idiomas (inglés entre ellos).


Sobre lo planteado por los hallazgos H7, H8 y H9 saltealos. Los veremos uno a uno luego de esta última instrucción.
```

- **Impacto en el proyecto:** la revisión produjo 17 hallazgos priorizados por riesgo. Con mis decisiones, el PRD cambió en su núcleo: vínculo explícito *Dominio – Capacidad – Aplicación*, *Retirada* como baja lógica, tecnología obligatoria, identificación por nombre único, y las decisiones de producto pendientes pasaron a «Puntos abiertos». `docs/prd/alcance-mvp.md` se alineó con el PRD.
- **Criterio humano:** ver en «Criterio humano» → *Fase de análisis: PRD, tras la revisión adversarial*: «Política de aceptación», «Vínculo explícito de tres posiciones», «Alcance honesto del episodio del PO», «Retirada frente a eliminación», «Tecnología obligatoria», «Identificación por nombre», «E3 recortada como previsión», «Supuesto sobre Auditoría», «Reglas de acceso y consulta» y «Otras aclaraciones». Aplacé H7, H8 y H9 para tratarlos uno a uno (Prompt 5).

**Prompt 5:** _Troceo del scope creep oculto (H7, H8, H9) y cierre de puntos abiertos_

- **Objetivo:** Trocear las tres épicas que escondían varias funcionalidades (E5, E4 y E3) en lo mínimo que cabe en el plazo, y cerrar los puntos abiertos del PRD con mis decisiones.
- **Herramienta:** Claude Code
- **Modelo:** claude-opus-5-5
- **Modo:** Plan (H7 y H8: la IA propone y yo apruebo el plan) y Auto (H9 y cierre de puntos abiertos).

_H7 — troceo de E5 — `P-20261228195853`_

```text
Sí, empecemos por H7. Realiza la corrección de este Scope creep oculto considerando que se proyecta dejar flexible la herramienta para la delegación de la Autenticación a un SSO coorporativo y/o un social login. Plantea la mejor sugerencia para la fragmentación de la E5 de forma de tener las funcionalidades mínimas y necesarias para el MVP y que haga posible llegar con el plazo de tiempo pretendido.
```

_H8 — troceo de E4 — `P-20261228223230`_

```text
Sí, sigamos con H8 y el troceo de E4. Realiza la corrección de este Scope creep oculto. Plantea una forma de simplificar para este MVP la busqueda o consulta sobre los catálogos. Sugiere la forma de llevarlo adelante de forma de tener las funcionalidades mínimas y necesarias para el MVP y que haga posible llegar con el plazo de tiempo pretendido.
```

_H9 — troceo de E3 — `P-20261228232300`_

```text
Sí, sigamos con H9 y el troceo de E3. Realiza la corrección de este Scope creep oculto. Plantea una forma de simplificar para este MVP. Que se plantee solo en formato CSV.
```

_Cierre de puntos abiertos — `P-20261229005139`_

```text
Definamos algunos de los puntos abiertos:

1. Nombre del producto: EAM Lite o EAM-Lite
3. Dejar los sugeridos por el momento. Estos pueden cambiar luego del MVP.
5. Considerar un volumen de entre 400 o 500 aplicaciones y entre 20 y 50 Dominios.
6. Inicialmente el MVP será disponibilizable desde una PC para uso de demo. Se deberá proyectar poder disponibilizarse desde IaaS/PaaS desde una URL restringida por VPN.
7. Se aceptan ambos valores según recomendación de buenas prácticas en el mercado.
8. Para una mejor interpretación, cambiar el alcance de "cubierta" a «cubierta o prevista».
9. Para el alcance del MVP mantener el texto libre solicitando nombre completo (Nombres y Apellidos).
10. 
    1. Para comparan los nombres para la unicidad (RF-2) tomar la misma regla que la búsqueda.
    2. Por ahora como parte del nombre del archivo.
    3. Para cargar la relación entre Aplicaciones y sus Tecnologias, se debe cargar un archivo separado, solo declarando, Aplicación-Tecnologia.
    4. Dar la aclaración de «interacción».

Realiza los combios respectivos según estas definiciones. Manten siempre consistente los archivos.


Por otro lado:
Dar mayor aclaración de a que se refiere con el punto inconcluso de "...con qué hojas de cálculo se comprueba que los archivos se abren y se guardan sin perder datos (RF-14). La regla es la misma para importar y para exportar;"
```

- **Impacto en el proyecto:** E5 quedó en E5.1–E5.3 con la autenticación preparada para delegarse (RNF-11); E4 en E4.1–E4.3, con la ficha como pivote y solo dos filtros; E3 en E3.1–E3.2, solo CSV (RFC 4180), con orden de carga fijo y todo o nada. Los puntos abiertos se redujeron a tres y el resto pasó a una tabla de decididos. El PRD, el alcance y `CLAUDE.md` (nombre EAM Lite) quedaron consistentes.
- **Criterio humano:** ver en «Criterio humano»: «Troceo de E5 (hallazgo H7)», «Simplificación de E4 (hallazgo H8)», «Simplificación de E3 (hallazgo H9)» y «Cierre de puntos abiertos del PRD» (incluida la decisión de usar RFC 4180 en lugar de validar contra una hoja de cálculo). En H8 rechacé el primer plan y pedí aclarar qué filtros tiene cada pantalla y qué es una «ficha» antes de aprobarlo. En el cierre acepté un ajuste de la IA: el archivo de aplicaciones y el de relaciones Aplicación – Tecnología se cargan juntos.

---

## 2. Arquitectura del Sistema

### **2.1. Diagrama de arquitectura:**

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

### **2.2. Descripción de componentes principales:**

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

### **2.3. Descripción de alto nivel del proyecto y estructura de ficheros**

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

### **2.4. Infraestructura y despliegue**

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

### **2.5. Seguridad**

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

### **2.6. Tests**

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

---

### 3. Modelo de Datos

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

---

### 4. Especificación de la API

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

---

### 5. Historias de Usuario

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

---

### 6. Tickets de Trabajo

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**

---

### 7. Pull Requests

**Prompt 1:**

**Prompt 2:**

**Prompt 3:**
