# PRD — EAM Lite (MVP)

> Fuente: `docs/prd/alcance-mvp.md` (alcance consensuado). Documento de **producto**: no contiene modelo de datos,
> endpoints, arquitectura ni tecnologías. Lo marcado como `[SUPUESTO]` no está validado. Caso de estudio, no un
> cliente real. Nombre del producto: **EAM Lite**, una herramienta EAM ligera.

## 1. Problema y contexto

Muchos equipos de Arquitectura Empresarial (AE) no tienen presupuesto para herramientas EAM comerciales (LeanIX,
Bizzdesign, MEGA) ni para el soporte de Essential. Por eso mantienen sus catálogos en varios Excel: dominios,
capacidades de negocio, aplicaciones y stack tecnológico.

- **Mantenimiento pesado y repetitivo:** el mismo dato se copia a mano en varios archivos.
- **Sin fuente de verdad:** las versiones divergen y nadie sabe cuál es la buena.
- **Copias que caducan:** quien recibe un extracto lo sigue usando sin saber que ha cambiado.
- **Consulta dependiente:** los stakeholders de fuera del equipo tienen que pedir el archivo al equipo de AE.

**Episodio de referencia:** un PO pidió la lista de aplicaciones de un dominio y la siguió usando un mes después.
Mientras tanto, otro equipo había construido una aplicación nueva dentro de ese dominio, y su impacto no se tuvo en
cuenta.

## 2. Usuarios, roles y jobs-to-be-done

| Rol | Quién | Jobs-to-be-done |
|---|---|---|
| **Admin** | Jefe del área de AE | Cuando alguien se incorpora o deja el área o una función de control, quiero darle o quitarle acceso con el rol adecuado, para que solo el equipo de AE modifique los catálogos. |
| **Editor** | Arquitectos de AE de negocio, de aplicaciones, de tecnología y otros del área | Cuando cambia el panorama (una aplicación nueva, una capacidad que se digitaliza, una tecnología que se adopta), quiero registrarlo una sola vez en un único sitio, para no mantener varios Excel ni repartir copias. |
| **Consulta** | Stakeholders de otras áreas de TI y de negocio; el principal es **Auditoría Interna** | Cuando necesito saber qué aplicaciones soportan una capacidad, qué hay en un dominio o qué se ve afectado por una tecnología, quiero consultarlo yo mismo con datos actualizados, para decidir sin depender del equipo de AE ni de un archivo viejo. |

- Una sola organización.
- Un Admin también puede editar y consultar, y un Editor también puede consultar.

## 3. Propuesta de valor y caso de uso principal

**Propuesta de valor:** una única fuente de verdad, siempre actualizada, que sustituye al Excel.
- **Relaciones explícitas y en un solo sitio:** qué dominio explota qué capacidad, y con qué aplicación, se declara
  una vez como un vínculo dominio-capacidad-aplicación. Todas las vistas leen ese mismo vínculo, así que no hay listas
  paralelas que diverjan.
- **Autoservicio:** los stakeholders consultan por su cuenta, cuando lo necesitan, en lugar de quedarse con una copia
  que caduca. Siempre ven la fecha de la última actualización.
- **Coste:** sin licencias de pago. Para la demo funciona en una PC, y se proyecta para un despliegue corporativo.

**Qué hace y qué no hace el MVP frente al episodio del PO:**
- **Lo minimiza:** el PO ya no depende de una lista entregada hace un mes. Consulta la herramienta cuando la necesita
  y ve el estado actual.
- **No lo elimina por completo:** solo funciona si alguien del equipo de AE da de alta la aplicación nueva, con sus
  vínculos, en cuanto se planifica.
- **Queda para después del MVP:** en un EAM completo, la carga y edición también las hacen stakeholders de fuera del
  equipo de AE, mediante flujos de trabajo digitalizados. Eso no forma parte del MVP.

**Caso de uso principal: Auditoría consulta la cobertura de una capacidad**

| Paso | El usuario introduce | El sistema devuelve |
|---|---|---|
| 1 | Entra con su cuenta de Consulta | Acceso de solo lectura a los catálogos |
| 2 | Busca o elige la capacidad «X» | La ficha de la capacidad: descripción, sus vínculos (qué dominios la explotan y con qué aplicaciones) y la fecha de última actualización |
| 3 | Revisa las aplicaciones que la cubren | La lista de aplicaciones vinculadas a «X», con su ciclo de vida y su criticidad, en la misma ficha |
| 4 | Abre una de esas aplicaciones | La ficha de la aplicación: sus vínculos (capacidades y dominios), sus tecnologías y su fecha de última actualización |

**Caso de uso del editor que lo alimenta:** cuando se planifica una aplicación nueva, un editor la da de alta y
declara el vínculo «Dominio D – Capacidad X – Aplicación nueva». A partir de ese momento, la aplicación aparece en la
ficha del dominio D, en la de la capacidad X y en el listado de aplicaciones.

## 4. Alcance / Fuera de alcance

### Alcance

**Catálogos:** dominios, capacidades de negocio, tecnologías y aplicaciones. Cada uno tiene su ficha mínima:

| Elemento | Información mínima |
|---|---|
| Dominio | Nombre, descripción, responsable (nombre completo) |
| Capacidad de negocio | Nombre, descripción |
| Tecnología | Nombre, descripción, vendor (opcional), fecha de disponibilidad en el mercado (opcional) |
| Aplicación | Nombre, descripción, responsable/PO (opcional, nombre completo), ciclo de vida, criticidad, al menos una tecnología |

**Identificación de los elementos:**
- Cada elemento tiene un identificador que **asigna el sistema**. El usuario no lo introduce ni lo edita.
- Los usuarios reconocen los elementos **por su nombre**, que es único dentro de su catálogo: no puede haber dos
  aplicaciones, dos dominios, dos capacidades ni dos tecnologías con el mismo nombre.
- El nombre se puede editar.

**Reglas de negocio:**
- **Dominio, capacidad y aplicación se relacionan mediante un vínculo de tres posiciones**: *Dominio – Capacidad –
  Aplicación*. Se declara de forma explícita; nada se deduce. Admite tres formas:

  | Forma | Qué declara |
  |---|---|
  | **Completo:** Dominio D – Capacidad C – Aplicación A | El dominio D explota la capacidad C, que digitaliza la aplicación A |
  | **Sin dominio:** – Capacidad C – Aplicación A | La aplicación A digitaliza la capacidad C, pero ningún dominio la explota |
  | **Sin aplicación:** Dominio D – Capacidad C – | El dominio D abarca la capacidad C, pero ninguna aplicación la digitaliza |

- La capacidad es obligatoria en todo vínculo, junto con al menos un dominio o una aplicación.
- Una capacidad puede aparecer en vínculos con varios dominios y varias aplicaciones, o en ninguno.
- **Los dominios de una aplicación** son los que comparten vínculo con ella. **Las aplicaciones de un dominio** son las
  que comparten vínculo con él.
- Una aplicación está construida con una o varias tecnologías.
- **Ciclo de vida de la aplicación:**
  - *Retirada* es una **baja lógica**: la aplicación y sus vínculos se conservan, pero deja de estar operativa.
  - *Deprecada* sigue estando operativa.
  - **Eliminar** un elemento es un **borrado definitivo**.
- **Cobertura:** una capacidad está **«cubierta o prevista»** si tiene al menos un vínculo con una aplicación que no
  esté *Retirada*. Cuentan todos los demás valores del ciclo de vida, también *Planificada* y *En desarrollo*: por eso
  se dice «o prevista». Una capacidad está **«sin cobertura»** si no tiene ninguna aplicación vinculada, o si todas
  están *Retiradas*.

**Funcionalidades:**
- Must-have: E1 a E5 (ver sección 5).
- Should-have: E6 y E7 (ver sección 5).

### Fuera de alcance

| Fuera del MVP | Motivo |
|---|---|
| Multi-tenant | Una sola organización |
| ArchiMate y diagramas | Es el terreno de las herramientas comerciales; el dolor que se resuelve es el Excel |
| Workflows de aprobación, y carga o edición por stakeholders de fuera del equipo de AE | Son parte de un EAM maduro, pero multiplican el esfuerzo del MVP; en el MVP los editores son el propio equipo de AE |
| Integraciones con CMDB o ServiceNow | Dependen de sistemas externos que el caso de estudio no tiene |
| SSO corporativo y social login | Proyectados para después del MVP; las cuentas propias bastan para el caso de estudio, y RNF-11 deja abierta la delegación |
| Recuperación de contraseña por correo, invitaciones por correo, autenticación multifactor, bloqueo por intentos fallidos, políticas de contraseña avanzadas y registro de accesos | Endurecimiento posterior. En el MVP no se envían correos: el Admin restablece contraseñas (RF-29) y solo se exige una longitud mínima (RF-28). El registro de accesos va con el historial de cambios |
| Filtros avanzados y búsqueda ampliada: filtros de aplicaciones por dominio, capacidad, tecnología, criticidad o responsable; varios valores de ciclo de vida; filtros combinados; filtro de capacidades por dominio; filtros dentro de las fichas; búsqueda en la descripción y búsqueda global | Las fichas responden las preguntas guía que dependen de una relación (RF-24). Con dos filtros simples, E4 cabe en el plazo |
| Informes avanzados | E4 y E7 cubren las necesidades detectadas |
| Historial de cambios y auditoría detallada | No cabe en el plazo (ver Puntos abiertos) |
| Importación recurrente o sincronización con Excel | La importación se hace una sola vez |
| Importación desde archivos Excel, varios catálogos en un mismo archivo, y actualización de elementos existentes mediante una importación | El MVP importa solo CSV, con un archivo por catálogo o por tipo de relación, en un catálogo vacío (RF-15, RF-16). Simplifica la validación y cabe en el plazo |
| Despliegue en IaaS/PaaS con acceso por una URL restringida por VPN | Proyectado para después del MVP. Para la demo, el MVP funciona en una PC (sección 8) |
| Responsables de capacidades y tecnologías | Fuera del MVP por decisión de producto |
| Catálogo de vendors | El vendor es un dato de la tecnología |
| Jerarquía de capacidades, ciclo de vida de tecnologías, otros catálogos (interfaces, datos, proveedores, costes) | Crecimiento futuro |
| Notificaciones de cambios | La consulta en vivo y la fecha de última actualización minimizan el episodio |
| Estado de completitud de los elementos (p. ej. fichas incompletas) | Proyectado para después del MVP |
| Interfaz en varios idiomas | Proyectada para después del MVP (ver RNF-6) |

## 5. Épicas (funcionalidades) del MVP

- **E1 «Catálogos de referencia» (F1):** alta, edición y eliminación de dominios, capacidades y tecnologías con su
  ficha mínima, y gestión de los vínculos sin aplicación (Dominio – Capacidad).
- **E2 «Ficha de aplicación» (F2):** alta, edición, retirada (baja lógica) y eliminación de aplicaciones; gestión de
  sus vínculos con capacidades, con o sin dominio, y de sus tecnologías.
- **E3 «Importación inicial» (F3):** carga única de catálogos y vínculos **en formato CSV**, con un archivo por
  catálogo y en un orden fijo. Incluye validación, informe de filas rechazadas y ninguna carga a medias. Se divide en
  dos historias:
  - E3.1 Importar un catálogo;
  - E3.2 Importar vínculos.
- **E4 «Consulta del catálogo» (F4):** listados con búsqueda por nombre, ficha de cada elemento con sus relaciones y
  su fecha de última actualización, y los dos filtros que piden las preguntas guía. Se divide en tres historias:
  - E4.1 Listar y buscar;
  - E4.2 Ficha con relaciones;
  - E4.3 Filtros de las preguntas guía.

  La ficha de cada elemento responde por sí misma tres de las cinco preguntas guía (RF-24).
- **E5 «Acceso por roles» (F5):** acceso con cuenta y control de lo que puede ver y hacer cada rol (Admin, Editor,
  Consulta). Se divide en tres historias:
  - E5.1 Iniciar y cerrar sesión;
  - E5.2 Gestionar usuarios;
  - E5.3 Permisos por rol.

  La autenticación queda preparada para delegarse más adelante (RNF-11).
- **E6 «Exportación de consultas» (S1) [should-have]:** exportación del resultado de una consulta a CSV con
  fecha de extracción.
- **E7 «Heatmap de capacidades» (S2) [should-have]:** vista por dominio de la cobertura de sus capacidades, coloreada
  por ciclo de vida o criticidad.

## 6. Requisitos funcionales

### E1 — Catálogos de referencia

- **RF-1 (E1):** Un Editor puede dar de alta un dominio, una capacidad o una tecnología con su ficha mínima.
  - Es obligatorio el nombre en los tres; en el dominio, también el responsable.
  - El responsable se escribe libremente, pero el sistema pide su **nombre completo** (nombres y apellidos). No
    comprueba que dos escrituras distintas sean la misma persona.
  - El identificador lo asigna el sistema al guardar.
- **RF-2 (E1):** El nombre es único dentro de cada catálogo. Si un Editor escribe un nombre que ya existe en ese
  catálogo, el sistema le avisa, indica qué elemento lo usa y no guarda hasta que lo cambie. La regla vale para el alta
  y la edición en los cuatro catálogos, incluido el de aplicaciones.
  - **Cómo se comparan los nombres:** con la misma regla que la búsqueda (RF-19), es decir, sin distinguir mayúsculas
    ni acentos.
  - Para la unicidad, la coincidencia tiene que ser completa, no parcial: «Ventas» y «ventas» son el mismo nombre;
    «Ventas» y «Ventas online» no.
- **RF-3 (E1):** Un Editor puede editar cualquier dato de la ficha de un dominio, una capacidad o una tecnología,
  incluido el nombre. El identificador no se puede editar.
- **RF-4 (E1):** **Vínculos sin aplicación.** Desde la ficha de un dominio o de una capacidad, un Editor puede
  declarar un vínculo *Dominio – Capacidad* sin aplicación. El elemento de la ficha viene fijado y el otro se elige
  por su nombre entre los existentes. Las reglas de los vínculos están en RF-11 y RF-12.
- **RF-5 (E1):** Un Editor puede **eliminar** un dominio, una capacidad o una tecnología. Es un borrado definitivo.
  - Si un dominio o una capacidad participan en algún vínculo, o si alguna aplicación usa la tecnología, el sistema
    impide la eliminación y muestra cuáles son esos vínculos o aplicaciones.
  - Si no hay nada que lo impida, el sistema pide confirmación antes de eliminar.
- **RF-6 (E1):** La fecha de disponibilidad en el mercado de una tecnología, si se informa, debe ser una fecha
  existente; el sistema rechaza fechas imposibles. El vendor es un dato opcional que el editor escribe libremente.

### E2 — Ficha de aplicación

- **RF-7 (E2):** Un Editor puede dar de alta una aplicación con su ficha mínima.
  - Son obligatorios el nombre, el ciclo de vida, la criticidad y al menos una tecnología.
  - El responsable/PO es opcional. Si no se informa, la aplicación se muestra como «Sin responsable». Si se informa,
    se escribe libremente con su nombre completo, como el responsable del dominio (RF-1).
  - El identificador lo asigna el sistema al guardar.
  - El nombre es único (RF-2).
- **RF-8 (E2):** El ciclo de vida y la criticidad solo admiten valores de una lista cerrada; el sistema rechaza
  cualquier otro.
  - Ciclo de vida: *Planificada, En desarrollo, En producción, Deprecada, Retirada*. *Retirada* es una baja lógica
    (RF-13).
  - Criticidad: *Alta, Media, Baja*.
  - Son los valores del MVP y pueden revisarse después.
- **RF-9 (E2):** **Vínculos con aplicación.** Un Editor puede declarar un vínculo *Capacidad – Aplicación*, con
  dominio (vínculo completo) o sin él.
  - Puede hacerlo desde la ficha de la aplicación, de la capacidad o del dominio.
  - El elemento de la ficha viene fijado y los demás se eligen por su nombre entre los existentes.
  - Desde un vínculo no se crean elementos nuevos.
- **RF-10 (E2):** Un Editor puede vincular una aplicación a una o varias tecnologías, y desvincularla. Una aplicación
  tiene siempre al menos una tecnología: el sistema no permite guardar el alta sin tecnología ni quitar la última.
- **RF-11 (E1, E2):** **Reglas comunes de los vínculos** Dominio – Capacidad – Aplicación:
  - la capacidad es obligatoria, junto con al menos un dominio o una aplicación;
  - no puede haber dos vínculos iguales: si se intenta, el sistema avisa y no lo crea;
  - **no hay vínculos redundantes:**
    - si existe «D – C sin aplicación» y se declara «D – C – A», el sistema completa el vínculo existente en lugar de
      crear otro, y lo indica;
    - lo mismo ocurre con «C – A sin dominio» al declarar «D – C – A»;
    - si ya existe «D – C – A», no se permite declarar «D – C sin aplicación» ni «C – A sin dominio», y el sistema
      explica que esa relación ya está declarada.
- **RF-12 (E1, E2):** **Modificación y baja de vínculos.**
  - La capacidad de un vínculo no se cambia. Para cambiarla, se elimina el vínculo y se declara otro.
  - Un Editor puede añadir, cambiar o quitar el dominio o la aplicación de un vínculo, siempre que el resultado cumpla
    RF-11.
    - Al quitar una de las dos posiciones, el vínculo pasa a la forma incompleta que corresponda.
    - Si esa forma ya está declarada por otro vínculo completo, el vínculo desaparece sin que se pierda información.
  - Para eliminar un vínculo, el sistema pide confirmación y muestra los elementos implicados.
  - Cualquier cambio en un vínculo se ve de inmediato en las fichas de sus elementos y en los listados.
- **RF-13 (E2):** **Edición, retirada y eliminación de una aplicación.**
  - Un Editor puede editar cualquier dato de la ficha, incluido el nombre, salvo el identificador.
  - **Retirar** es poner el ciclo de vida en *Retirada*: es una baja lógica.
    - La aplicación y todos sus vínculos se conservan y siguen visibles, marcados como *Retirada*.
    - La aplicación deja de contar para la cobertura (sección 4).
    - Se revierte cambiando de nuevo el ciclo de vida.
  - **Eliminar** es un borrado definitivo, con confirmación previa que muestra los vínculos afectados.
    - Los vínculos completos «D – C – A» pasan a «D – C sin aplicación», salvo que fuera redundante (RF-11). Así el
      dominio no pierde la capacidad.
    - Los vínculos sin dominio y los de tecnología desaparecen.
    - Dominios, capacidades y tecnologías siguen existiendo.

### E3 — Importación inicial

E3 se divide en dos historias:
- E3.1 Importar un catálogo;
- E3.2 Importar vínculos.

**Solo formato CSV, un archivo por catálogo o por tipo de relación.** Los archivos se cargan en este orden:

1. tecnologías;
2. dominios;
3. capacidades;
4. aplicaciones, **junto con** el archivo de relaciones *Aplicación – Tecnología*;
5. vínculos Dominio – Capacidad – Aplicación.

Así, cada archivo solo nombra elementos que ya existen o que se cargan en la misma operación.

- **RF-14 (E3):** **Plantillas CSV.** El sistema ofrece una plantilla CSV descargable para cada tipo de archivo:
  - dominios;
  - capacidades;
  - tecnologías;
  - aplicaciones;
  - relaciones Aplicación – Tecnología;
  - vínculos.

  Cada plantilla llega vacía e indica qué datos hay que rellenar:
  - en los catálogos, los de la ficha mínima;
  - en las relaciones Aplicación – Tecnología, una aplicación y una tecnología por fila;
  - en los vínculos, sus tres posiciones.

  Los elementos se relacionan **por su nombre**. El sistema asigna los identificadores al cargar.

  **Formato:** los archivos CSV de importación y de exportación siguen la especificación oficial **RFC 4180**. Es la
  regla con la que se validan, y no el comportamiento de una hoja de cálculo concreta. Los acentos y las eñes se
  conservan; RFC 4180 no fija cómo, y se decide en el diseño.
- **RF-15 (E3.1):** **Importar un catálogo.** Un Editor puede cargar un archivo CSV que da de alta los elementos de
  un solo catálogo.
  - Solo se permite si ese catálogo está vacío; si no, el sistema rechaza el archivo y lo explica.
  - **Aplicaciones:** como toda aplicación tiene al menos una tecnología (RF-10), su archivo se carga en la misma
    operación que el archivo de relaciones *Aplicación – Tecnología*.
    - Cada fila de ese archivo declara una aplicación del archivo de aplicaciones y una tecnología que ya existe.
    - Una aplicación con varias tecnologías ocupa varias filas.
    - Se cargan los dos archivos o ninguno.
  - [SUPUESTO] Esto concreta el «una sola vez» del alcance: cada catálogo se importa como mucho una vez.
- **RF-16 (E3.2):** **Importar vínculos.** Un Editor puede cargar un archivo CSV de vínculos, en el que cada fila
  indica un dominio, una capacidad y una aplicación.
  - El dominio o la aplicación pueden ir vacíos, según las tres formas de la sección 4.
  - Cada fila solo puede nombrar elementos que ya existen.
  - Solo se permite si todavía no hay ningún vínculo.
  - Una fila que repite otra, o que es redundante con otra según RF-11, es un error: el sistema no completa ni
    fusiona filas por su cuenta.
- **RF-17 (E3):** **Validación.** Antes de guardar nada, el sistema valida cada fila:
  - que estén los datos obligatorios de la ficha;
  - que no haya nombres repetidos dentro del archivo;
  - que el ciclo de vida y la criticidad tengan valores de la lista cerrada (RF-8);
  - que cada aplicación tenga al menos una fila en el archivo *Aplicación – Tecnología*;
  - que no haya filas *Aplicación – Tecnología* repetidas;
  - que todo nombre al que se hace referencia exista en su catálogo o en el archivo que se carga con él;
  - que cada vínculo cumpla RF-11.
- **RF-18 (E3):** **Todo o nada.** Cada carga se aplica entera o no se aplica (RNF-4): un archivo, o la pareja de
  aplicaciones y relaciones *Aplicación – Tecnología*.
  - Si hay errores, el sistema no carga nada y devuelve un informe con el número de cada fila rechazada y el motivo.
  - Si no hay errores, muestra un resumen con cuántos elementos o vínculos se han creado.

### E4 — Consulta del catálogo

E4 se divide en tres historias:
- E4.1 Listar y buscar;
- E4.2 Ficha con relaciones;
- E4.3 Filtros de las preguntas guía.

**La ficha es el pivote de la consulta, no los filtros.** Solo dos listados tienen filtro, y las fichas no tienen
ninguno.

| Pantalla | Búsqueda por nombre | Filtro | Qué muestra |
|---|---|---|---|
| Listado de dominios | Sí | — | Dominios con su responsable |
| Listado de capacidades | Sí | Cobertura (RF-23) | Capacidades |
| Listado de tecnologías | Sí | — | Tecnologías con su vendor |
| Listado de aplicaciones | Sí | Ciclo de vida (RF-22) | Aplicaciones con su ciclo de vida y su criticidad |
| Ficha de cada elemento | — | — | Sus datos y sus relaciones (RF-20) |

#### E4.1 — Listar y buscar

- **RF-19 (E4.1):** Cualquier usuario con cuenta puede ver el listado de cada catálogo, ordenado por nombre.
  - Dentro de cada listado puede buscar por **nombre**. La búsqueda encuentra coincidencias parciales y no distingue
    mayúsculas ni acentos. RF-2 usa la misma regla para comparar los nombres.
  - Si un catálogo está vacío, el listado muestra un mensaje que lo indica.
  - Desde el listado se abre la ficha de cada elemento (RF-20).

#### E4.2 — Ficha con relaciones

- **RF-20 (E4.2):** Cada elemento tiene **una única ficha**, que sirve para consultarlo y para mantenerlo.
  - **Qué muestra la ficha:** los datos del elemento, sus relaciones y su fecha de última actualización.
    - Cada relación lleva a la ficha del elemento relacionado.
    - Las relaciones se ordenan por nombre.
    - Las aplicaciones *Retiradas* aparecen marcadas como tales.
  - **Relaciones según el tipo de elemento:**
    - **Dominio:** sus aplicaciones, sin repetir, y sus capacidades con las aplicaciones que digitalizan cada una.
    - **Capacidad:** los dominios que la explotan y las aplicaciones que la digitalizan, con su ciclo de vida y su
      criticidad.
    - **Tecnología:** las aplicaciones que la usan, con su ciclo de vida y su criticidad.
    - **Aplicación:** sus vínculos (capacidades, con su dominio si lo tienen) y sus tecnologías.
  - **Modo de lectura y acciones por rol:**
    - La ficha se abre siempre en modo lectura.
    - Consulta solo la lee.
    - Un Editor ve en la misma ficha las acciones de edición, retirada, eliminación y vínculos (E1, E2).
    - El alta se inicia desde el listado del catálogo, que abre una ficha vacía.
- **RF-21 (E4.2):** La fecha de última actualización de un elemento cambia cuando se edita su ficha o cuando se añade,
  modifica o elimina un vínculo en el que participa.

#### E4.3 — Filtros de las preguntas guía

- **RF-22 (E4.3):** El listado de aplicaciones se puede filtrar por **un** valor de ciclo de vida. Sin filtro, las
  aplicaciones *Retiradas* aparecen en el listado marcadas como tales.
- **RF-23 (E4.3):** El listado de capacidades se puede filtrar por cobertura, con dos opciones: **«cubierta o
  prevista»** o **«sin cobertura»**, según la regla de la sección 4. Una capacidad vinculada solo a aplicaciones
  *Retiradas* cuenta como sin cobertura.
- **RF-24 (E4):** Las 5 preguntas guía se responden con una ficha o con un listado filtrado:

  | Pregunta guía | Cómo se responde |
  |---|---|
  | Aplicaciones de un dominio | Ficha del dominio (RF-20) |
  | Aplicaciones deprecadas | Listado de aplicaciones filtrado por ciclo de vida *Deprecada* (RF-22) |
  | Aplicaciones que soportan la capacidad X | Ficha de la capacidad X (RF-20) |
  | Capacidades sin cobertura | Listado de capacidades filtrado por «sin cobertura» (RF-23) |
  | Aplicaciones afectadas si se retira la tecnología Y | Ficha de la tecnología Y (RF-20) |

- **RF-25 (E4):** Un usuario de Consulta no ve ninguna acción de alta, edición, retirada, eliminación, vínculo ni
  importación.
  Aunque intente modificar algo de otra forma, el sistema lo rechaza.

### E5 — Acceso por roles

E5 se divide en tres historias:
- E5.1 Iniciar y cerrar sesión;
- E5.2 Gestionar usuarios;
- E5.3 Permisos por rol.

En todas, el usuario se identifica por su **correo**, y su acceso y su rol los decide siempre el Admin dentro de la
herramienta (RNF-11).

#### E5.1 — Iniciar y cerrar sesión

- **RF-26 (E5.1):** Sin iniciar sesión no se accede a ninguna información de los catálogos.
  - El usuario inicia sesión con su correo y su contraseña, y puede cerrarla cuando quiera.
  - Si el correo o la contraseña no son correctos, o si el usuario está desactivado, el sistema muestra un mensaje
    genérico que no revela cuál de esos motivos es.
- **RF-27 (E5.1):** La sesión termina al cerrarla o tras **30 minutos de inactividad**. Después hay que volver a
  iniciar sesión. El plazo sigue la recomendación de mercado para aplicaciones de riesgo bajo (OWASP), en el extremo
  más cómodo para el usuario.
- **RF-28 (E5.1):** Cualquier usuario puede cambiar su propia contraseña.
  - Tras recibir una contraseña inicial o restablecida por un Admin (RF-29), el usuario está obligado a cambiarla en su
    primer acceso, antes de poder hacer nada más.
  - La contraseña tiene **al menos 15 caracteres**, que es lo que recomienda NIST cuando la contraseña es el único
    factor de autenticación. No se exigen combinaciones obligatorias de mayúsculas, números o símbolos, en línea con
    esa misma recomendación.

#### E5.2 — Gestionar usuarios

- **RF-29 (E5.2):** Un Admin gestiona los usuarios:
  - los da de alta con nombre, correo, rol (Admin, Editor o Consulta) y una contraseña inicial; el correo es único;
  - les cambia el rol;
  - los desactiva y los reactiva; un usuario desactivado no puede iniciar sesión;
  - les restablece la contraseña asignándoles una nueva contraseña inicial.

  No hay autorregistro ni recuperación de contraseña sin pasar por un Admin.
- **RF-30 (E5.2):** Siempre queda al menos un Admin activo.
  - Un Admin no puede desactivarse a sí mismo.
  - El sistema impide quitar el rol de Admin al último Admin activo.

#### E5.3 — Permisos por rol

- **RF-31 (E5.3):** Permisos por rol, que se cumplen en toda acción y no solo ocultando las opciones no permitidas:
  - **Consulta:** solo puede consultar (E4, E6, E7) y cambiar su propia contraseña (RF-28).
  - **Editor:** además, mantiene catálogos e importa (E1, E2, E3).
  - **Admin:** además, gestiona usuarios (E5.2).
- **RF-32 (E5.3):** El primer Admin se crea al poner en marcha la herramienta, fuera de su interfaz. Las credenciales
  de los usuarios de demo, ficticias (RNF-1), quedan documentadas para poder probar el producto.

### E6 — Exportación de consultas [should-have]

- **RF-33 (E6):** Cualquier usuario puede exportar a CSV (RFC 4180, como RF-14) el resultado del listado que está
  viendo, con la búsqueda y los filtros aplicados.
- **RF-34 (E6):** El **nombre del archivo** exportado indica:
  - el catálogo;
  - la búsqueda o el filtro aplicados, si los hay;
  - la fecha y hora de extracción.

  Así, quien recibe el archivo sabe de cuándo es sin abrirlo.

### E7 — Heatmap de capacidades [should-have]

- **RF-35 (E7):** Cualquier usuario puede ver, por dominio, sus capacidades, cada una marcada como «cubierta o
  prevista» o «sin cobertura» según la regla de la sección 4. Las aplicaciones *Retiradas* no cubren.
- **RF-36 (E7):** El usuario puede colorear las capacidades cubiertas o previstas por el ciclo de vida o la criticidad
  de las aplicaciones que las cubren. Así se distingue lo que está cubierto hoy de lo que solo está previsto.
  La regla de agregación cuando hay varias aplicaciones está por decidir (ver Puntos abiertos).
- **RF-37 (E7):** Al seleccionar una capacidad del heatmap se ve su detalle (RF-20).

## 7. Requisitos no funcionales

- **RNF-1 Privacidad y datos de demo:**
  - todos los datos de demostración y de prueba son ficticios;
  - los nombres de organizaciones, personas y aplicaciones son inventados;
  - los correos usan el dominio example.com;
  - no aparecen datos de empresas ni personas reales en ninguna versión del producto ni en su documentación.
- **RNF-2 Datos personales mínimos:** de cada usuario solo se conservan los datos necesarios para darle acceso:
  nombre, correo y rol. Los responsables de dominios y aplicaciones son un dato descriptivo de la ficha.
- **RNF-3 Seguridad de acceso:**
  - nadie, ni siquiera un Admin, puede ver la contraseña de otro usuario;
  - una sesión inactiva caduca (RF-27);
  - los permisos de RF-31 se cumplen siempre: no basta con ocultar las acciones no permitidas.
- **RNF-4 Integridad:** ninguna operación deja los catálogos a medias. Una importación o una edición con relaciones se
  aplica entera o no se aplica.
- **RNF-5 Usabilidad:** un usuario de Consulta responde cada pregunta guía partiendo de la pantalla inicial en
  [SUPUESTO] 3 interacciones o menos.
  - **Qué es una interacción:** una acción del usuario que cambia lo que ve. Por ejemplo, elegir una opción del menú,
    lanzar una búsqueda, elegir un valor de filtro o abrir un elemento de un listado o de una ficha.
  - **Qué no cuenta:** escribir el texto de la búsqueda (cuenta solo como una interacción, al lanzarla), desplazarse
    por la pantalla o iniciar sesión.
  - **Ejemplo:** «Aplicaciones que soportan la capacidad X» = abrir el listado de capacidades, buscar «X» y abrir su
    ficha: 3 interacciones.
  - **Mensajes de error:** dicen qué falla y cómo corregirlo, salvo en el inicio de sesión, donde el mensaje es
    genérico por seguridad (RF-26).
- **RNF-6 Idioma:**
  - la interfaz del MVP está en español;
  - después del MVP está previsto mostrarla en varios idiomas, entre ellos el inglés;
  - el MVP no debe impedirlo: los textos de la interfaz no pueden estar ligados a un único idioma de forma que haya
    que rehacerla para traducirla.
- **RNF-7 Plataforma:** se usa desde un navegador web de escritorio actual, sin instalar nada. El uso en móvil no es
  objetivo del MVP.
- **RNF-8 Rendimiento:**
  - **Volumen de referencia:** una cartera de entre 400 y 500 aplicaciones y entre 20 y 50 dominios.
  - Con ese volumen, listados, búsquedas, filtros y fichas responden sin espera perceptible para el usuario.
  - Los datos de demo se dimensionan con ese volumen para poder comprobarlo.
  - El volumen de capacidades y tecnologías no está fijado; se dimensiona en proporción a esa cartera.
- **RNF-9 Coste:** el MVP funciona sin licencias de pago.
- **RNF-10 Evolución:** el producto debe poder incorporar nuevos catálogos y atributos sin rehacer los existentes. El
  MVP no los trae, pero no debe impedirlos.
- **RNF-11 Autenticación delegable:** el producto separa **quién es el usuario** de **qué puede hacer**.
  - El usuario se identifica por su correo. En el MVP lo demuestra con una contraseña.
  - Después del MVP está previsto que pueda hacerlo con un SSO corporativo o con un social login.
  - Con cualquier método, solo accede quien un Admin ha dado de alta. Rol y permisos se asignan siempre dentro de la
    herramienta (RF-29, RF-31).
  - Delegar la autenticación no debe obligar a rehacer usuarios, roles ni permisos.
  - Como RNF-10, no es verificable dentro del MVP, y se declara así.
- **RNF-12 Despliegue proyectable:** para la demo, el MVP funciona en una PC.
  - Después del MVP está previsto desplegarlo en una infraestructura o plataforma en la nube (IaaS/PaaS).
  - Allí será accesible desde una URL restringida por VPN.
  - El MVP no debe impedirlo: pasar de la PC a ese despliegue no debe obligar a rehacer el producto.
  - Como RNF-10, no es verificable dentro del MVP, y se declara así.

## 8. Restricciones

- Proyecto individual: una sola persona diseña, construye, prueba y documenta.
- Plazo: unas 6 semanas a tiempo parcial.
- Despliegue: para la demo, el MVP funciona en una PC. Se proyecta para poder desplegarse en IaaS/PaaS, con acceso
  desde una URL restringida por VPN (RNF-12).
- El stack y las tecnologías no se fijan en este documento; se definen en la fase de diseño.
- El MVP tiene entre 3 y 5 funcionalidades must-have (E1-E5). E6 y E7 solo se abordan si el plazo lo permite.
- Por ser un caso de estudio no hay usuarios reales: la validación se hace con datos y usuarios de demo.

## 9. Métricas de éxito

Por ser un caso de estudio, se miden sobre la demo y no sobre una adopción real.

| Métrica | Cómo se verifica | Objetivo |
|---|---|---|
| **M1 Autoservicio** | Un usuario de Consulta responde las 5 preguntas guía solo con la herramienta, sin el Excel | 5 de 5 |
| **M2 Vínculos coherentes** | Se declara el vínculo «D – C – A» habiendo ya un «D – C sin aplicación» | Queda un único vínculo completo, visible en las fichas de D, C y A. Ningún intento de crear un vínculo duplicado o redundante tiene éxito |
| **M3 Importación fiable** | Se cargan en orden los archivos CSV de demo que admita la versión de E3 que se entregue | Se cargan todos los elementos y vínculos que incluyen. Con un archivo con errores no se carga nada y el informe señala cada fila errónea |
| **M4 Datos frescos** | Toda ficha consultada | Muestra la fecha de última actualización |
| **M5 Control de acceso** | Un usuario de Consulta intenta modificar datos | Ningún intento tiene éxito |
| **M6 Coste** | Revisión del despliegue de la demo | 0 licencias de pago |

Indicadores fuera de la demo, solo con una adopción real [SUPUESTO]:
- el equipo de AE deja de mantener el Excel en el primer mes;
- se reducen las peticiones del archivo al equipo de AE.

## 10. Riesgos y supuestos

### Riesgos

| Riesgo | Impacto | Respuesta |
|---|---|---|
| **E3 es la funcionalidad más pesada y puede no caber en el plazo** | Alto | Ya está simplificada: solo CSV, un archivo por catálogo o por tipo de relación, un orden fijo y referencias solo a elementos que ya existen (RF-14 a RF-18). Si el plazo aprieta, por este orden: (1) importar solo aplicaciones (con sus relaciones Aplicación – Tecnología) y vínculos, que es donde está el volumen, y dar de alta a mano dominios, capacidades y tecnologías con E1; (2) sacar E3 del MVP y hacer toda la carga inicial a mano. E4 ya no es contingencia: está en su mínimo |
| E4 crece por la variedad de filtros y búsquedas | Medio | E4 ya está en su mínimo: búsqueda por nombre, la ficha como pivote y dos filtros simples, ninguno combinable (RF-19 a RF-24). Las 5 preguntas guía tienen respuesta. No tiene más recorte: sin E4, Consulta no tiene producto |
| Si una aplicación no se da de alta cuando se planifica, el episodio del PO se repite | Alto | Sin mitigación en el MVP: depende de la disciplina del equipo de AE. La carga por otros stakeholders mediante flujos de trabajo queda para después del MVP |
| Declarar vínculos de tres posiciones es más laborioso que una lista suelta | Medio | Se declaran desde cualquiera de las tres fichas, con el elemento de la ficha fijado (RF-4, RF-9), y el sistema completa los vínculos redundantes en lugar de duplicarlos (RF-11) |
| Funcionando en una PC, la demo solo está disponible cuando esa PC está encendida y accesible | Bajo para una demo | Se acepta y se documenta. El despliegue en IaaS/PaaS con VPN queda proyectado (RNF-12) |
| Sin recuperación de contraseña por correo, cada olvido obliga a que intervenga un Admin | Medio | Se acepta en el MVP: el Admin restablece la contraseña (RF-29). La recuperación autónoma llega con el endurecimiento posterior o al delegar la autenticación (RNF-11) |
| Una hoja de cálculo configurada en español separa los datos con punto y coma, así que al abrir directamente un CSV RFC 4180, separado por comas, puede mostrar todo en una sola columna o los acentos mal | Medio | Se acepta: la validación se hace contra RFC 4180, no contra un programa. La documentación de usuario explica cómo abrir y guardar el archivo con la opción de importar datos de la hoja de cálculo |
| Los vínculos de tres posiciones y sus reglas (RF-11, RF-12) multiplican los casos de prueba | Medio | Las 5 preguntas guía (RF-24) y M2 son los casos de prueba de referencia |

### Supuestos

- [SUPUESTO] Los responsables (de dominio y de aplicación) son un dato descriptivo de la ficha, no usuarios con cuenta.
- [SUPUESTO] Las plantillas CSV de importación las define la herramienta. Adaptar los Excel actuales a ellas y
  guardarlos como CSV es trabajo manual previo.
- [SUPUESTO] La tecnología tiene una única fecha, la de disponibilidad en el mercado.
- [SUPUESTO] Cada catálogo solo se importa si está vacío, y los vínculos solo si aún no hay ninguno (RF-15, RF-16).
- [SUPUESTO] El objetivo de 3 interacciones de RNF-5 es orientativo, no una cifra medida.
- [SUPUESTO] Una longitud mínima de 15 caracteres (RF-28) basta como política de contraseñas en una demo con datos
  ficticios.
- [SUPUESTO] **A Auditoría le basta la fecha de última actualización** como señal de frescura de los datos. Se toma
  como cierto en el MVP: el historial de cambios queda fuera.
- [SUPUESTO] El equipo de AE da de alta cada aplicación nueva, con sus vínculos, en cuanto se planifica. Sin esto, el
  MVP no minimiza el episodio del PO.

## 11. Puntos abiertos

### Abiertos

1. **Historial de cambios para Auditoría.**
   - En el MVP se asume que basta la fecha de última actualización.
   - Después del MVP, decidir qué mínimo necesitaría Auditoría (quién y cuándo, o también el valor anterior) y si es
     lo primero que se aborda.
2. **Regla de color del heatmap (E7):** cuando varias aplicaciones no retiradas cubren una capacidad, ¿qué valor
   manda? Por ejemplo, el peor ciclo de vida o la criticidad más alta.
3. **Métricas autovalidantes.**
   - *Argumento:* M1 y M3 las ejecuta el propio autor, con datos y archivos de importación diseñados por él. M4 y M6
     son en realidad requisitos (RF-20, RNF-9), no métricas.
   - *Lo que se declara:* ninguna métrica mide el problema real (menos esfuerzo de mantenimiento y menos datos
     caducados), porque no hay usuarios reales. El éxito del MVP es funcional, no de negocio.
   - *Para decidir:* si se quiere algo más, que alguien ajeno al proyecto ejecute M1 sobre la demo.

Además, RNF-6 (preparado para varios idiomas), RNF-10 (evolución), RNF-11 (autenticación delegable) y RNF-12
(despliegue proyectable) no son verificables dentro del MVP, y se declaran así.

### Decididos

| Punto | Decisión | Dónde se refleja |
|---|---|---|
| Nombre del producto | **EAM Lite** | Título y cabecera |
| Valores de ciclo de vida y criticidad | Se mantienen los propuestos para el MVP; pueden cambiar después | RF-8 |
| Volumen de cartera de referencia | Entre 400 y 500 aplicaciones y entre 20 y 50 dominios | RNF-8 |
| Cómo se pone a disposición el MVP | Para la demo, en una PC. Proyectado: IaaS/PaaS con una URL restringida por VPN | Sección 8, RNF-12 |
| Caducidad de sesión y longitud mínima de contraseña | 30 minutos de inactividad (recomendación OWASP para riesgo bajo) y 15 caracteres como mínimo (recomendación NIST para contraseña como único factor) | RF-27, RF-28 |
| Cobertura de aplicaciones aún no operativas | Cuentan, y por eso la etiqueta es «cubierta o prevista» | Sección 4, RF-23, RF-35, RF-36 |
| Responsable escrito a mano | Se escribe libremente en el MVP, pidiendo nombre completo (nombres y apellidos) | RF-1, RF-7 |
| Comparación de nombres para la unicidad | Misma regla que la búsqueda, con coincidencia completa | RF-2, RF-19 |
| Dónde figura la fecha de extracción | En el nombre del archivo exportado | RF-34 |
| Varias tecnologías de una aplicación en la importación | Un archivo aparte de relaciones *Aplicación – Tecnología*, una por fila | RF-14, RF-15, RF-17 |
| Hoja de cálculo de referencia para los CSV | Ninguna: los archivos siguen la especificación oficial RFC 4180 | RF-14, RF-33 |
| Qué cuenta como «interacción» | Una acción del usuario que cambia lo que ve | RNF-5 |
