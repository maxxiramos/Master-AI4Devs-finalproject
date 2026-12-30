# Alcance del MVP — EAM Lite

> Alcance consensuado (Paso 1 de la guía), base del PRD (`docs/prd/eam-lite-mvp.md`). Alineado con el PRD tras la
> revisión adversarial; ante cualquier duda, el detalle está en el PRD.
> Nivel de producto: sin modelo de datos, endpoints ni tecnología. Lo marcado como `[SUPUESTO]` no está validado.
> Es un **caso de estudio**, no un cliente real. Nombre del producto: **EAM Lite**, una herramienta EAM ligera.

## 1. Problema

Los equipos de Arquitectura Empresarial sin presupuesto para herramientas EAM comerciales (LeanIX, Bizzdesign, MEGA)
ni para el soporte de Essential llevan sus catálogos de arquitectura en varios Excel: dominios, capacidades de
negocio, aplicaciones y stack tecnológico.

- Los Excel se mantienen a mano, con trabajo pesado y repetitivo.
- Las versiones divergen y nadie sabe cuál es la buena.
- Las copias que circulan caducan sin que nadie lo note.
- Los stakeholders de dentro y de fuera del equipo no tienen una forma sencilla de consultarlos: dependen de pedir el
  archivo al equipo de AE.

**Episodio que lo ilustra:** un PO pidió la lista de aplicaciones de un dominio y la siguió usando un mes después.
Mientras tanto, otro equipo había construido una aplicación nueva dentro de ese dominio, y su impacto no se tuvo en
cuenta.

## 2. Usuarios

| Rol | Quién | Qué necesita |
|---|---|---|
| **Admin** | Jefe del área de AE | Decidir quién accede a la herramienta y con qué rol |
| **Editor** | Arquitectos de AE de negocio, de aplicaciones, de tecnología y otros del área | Mantener los catálogos en un único sitio, sin duplicar trabajo |
| **Consulta** | Stakeholders de otras áreas de TI y de negocio; el más importante es **Auditoría Interna** | Consultar los catálogos actualizados por su cuenta, en solo lectura |

Hay una sola organización.

## 3. Propuesta de valor

Una **única fuente de verdad, siempre actualizada, que sustituye al Excel**.

- **Relaciones explícitas y en un solo sitio:**
  - qué dominio explota qué capacidad, y con qué aplicación, se declara una vez como un vínculo
    *Dominio – Capacidad – Aplicación*;
  - todas las vistas leen ese mismo vínculo, así que no hay listas paralelas que diverjan.
- **Autoservicio:** el stakeholder consulta la herramienta cuando lo necesita, en lugar de quedarse con una copia que
  caduca, y siempre ve la fecha de última actualización. Puede responder por su cuenta:
  - qué aplicaciones soportan una capacidad y en qué ciclo de vida están;
  - qué aplicaciones tiene un dominio;
  - qué capacidades no están cubiertas ni previstas;
  - qué se ve afectado si se retira una tecnología.
- **Coste:** no requiere licencias de pago.
- **Disponibilidad:** para la demo funciona en una PC. Después del MVP se proyecta desplegarlo en IaaS/PaaS, con
  acceso desde una URL restringida por VPN.

**Frente al episodio del PO, el MVP lo minimiza, no lo elimina:**
- El PO deja de depender de una lista antigua y consulta el estado actual.
- Eso solo funciona si el equipo de AE da de alta cada aplicación nueva en cuanto se planifica.
- La carga por otros stakeholders, mediante flujos de trabajo, queda para después del MVP.

## 4. Alcance (in)

### Identificación de los elementos

- Cada elemento tiene un identificador que **asigna el sistema**. El usuario no lo introduce ni lo edita.
- Los usuarios reconocen los elementos **por su nombre**, que es único dentro de su catálogo y se puede editar.
- Si se intenta usar un nombre que ya existe, el sistema avisa. Los nombres se comparan sin distinguir mayúsculas ni
  acentos, con la misma regla que la búsqueda.

### Reglas de negocio entre catálogos

- Dominio, capacidad y aplicación se relacionan mediante un **vínculo de tres posiciones**, *Dominio – Capacidad –
  Aplicación*. Se declara de forma explícita; nada se deduce.
  - **Completo (D – C – A):** el dominio explota la capacidad, que digitaliza la aplicación.
  - **Sin dominio (– C – A):** la aplicación digitaliza la capacidad, pero ningún dominio la explota.
  - **Sin aplicación (D – C –):** el dominio abarca la capacidad, pero ninguna aplicación la digitaliza.
- La capacidad es obligatoria en todo vínculo, junto con al menos un dominio o una aplicación.
- No se admiten vínculos duplicados ni redundantes.
- Una aplicación está construida con **una o varias tecnologías**, siempre al menos una.
- **Ciclo de vida de la aplicación:**
  - *Deprecada* sigue operativa y cuenta para la cobertura.
  - *Retirada* es una **baja lógica**: conserva la aplicación y sus vínculos, pero no cuenta para la cobertura.
  - Valores del MVP: *Planificada, En desarrollo, En producción, Deprecada, Retirada*. Criticidad: *Alta, Media,
    Baja*. Pueden revisarse después del MVP.
- **Cobertura:** una capacidad está **«cubierta o prevista»** si tiene al menos una aplicación vinculada que no esté
  *Retirada*, también si está *Planificada* o *En desarrollo*. Si no, está **«sin cobertura»**.
- **Eliminar** un elemento es un borrado definitivo.

### Fichas mínimas

| Elemento | Información mínima |
|---|---|
| Dominio | Nombre, descripción, responsable (nombre completo: nombres y apellidos) |
| Capacidad de negocio | Nombre, descripción (sin responsable en el MVP) |
| Tecnología | Nombre, descripción, vendor (opcional), fecha de disponibilidad en el mercado (opcional); sin responsable en el MVP |
| Aplicación | Nombre, descripción, responsable/PO (opcional; nombre completo), ciclo de vida, criticidad, al menos una tecnología |

El responsable se escribe libremente en el MVP, pidiendo nombre completo.

### Funcionalidades must-have

- **F1 — Catálogos de referencia.** Como editor, quiero dar de alta, editar y eliminar dominios, capacidades y
  tecnologías con su ficha mínima, y declarar vínculos Dominio – Capacidad sin aplicación. Así el mapa de referencia
  vive en un solo sitio.
- **F2 — Ficha de aplicación.** Como editor, quiero mantener cada aplicación con su información mínima, retirarla o
  eliminarla, y declarar sus vínculos con capacidades (con o sin dominio) y sus tecnologías. Así cada relación se
  declara una sola vez.
- **F3 — Importación inicial.** Como editor, quiero cargar una sola vez los catálogos y sus vínculos desde archivos
  **CSV**, relacionados por nombre, con validación e informe de las filas rechazadas y sin cargas a medias. Así dejo
  el Excel sin reescribirlo todo.
  - **F3.1 Importar un catálogo:**
    - un archivo CSV por catálogo (dominios, capacidades, tecnologías o aplicaciones);
    - solo si ese catálogo está vacío;
    - las aplicaciones se cargan junto con un archivo aparte de relaciones *Aplicación – Tecnología*;
    - ese archivo tiene una aplicación y una tecnología existente por fila, y se cargan los dos archivos o ninguno.
  - **F3.2 Importar vínculos:**
    - un archivo CSV en el que cada fila indica un dominio, una capacidad y una aplicación; el dominio o la aplicación pueden ir vacíos;
    - solo nombra elementos que ya existen, y solo se importa si todavía no hay vínculos;
    - una fila duplicada o redundante es un error.
  - **Orden fijo:** tecnologías → dominios → capacidades → aplicaciones con sus relaciones Aplicación – Tecnología →
    vínculos.
  - **Plantillas:** una plantilla CSV descargable por cada tipo de archivo.
  - **Formato:** los CSV siguen la especificación oficial RFC 4180, tanto al importar como al exportar.
  - **Todo o nada:** cada archivo, o la pareja aplicaciones y relaciones Aplicación – Tecnología, se carga entero o no
    se carga.
- **F4 — Consulta.** Como stakeholder de consulta, quiero buscar en los catálogos y ver la ficha de cada elemento con
  sus vínculos y su fecha de última actualización. Así respondo a mis preguntas sin pedir el archivo al equipo de AE.
  **La ficha es el pivote de la consulta, no los filtros.**
  - **F4.1 Listar y buscar:**
    - un listado por catálogo, ordenado por nombre;
    - búsqueda por nombre;
    - mensaje si el catálogo está vacío.
  - **F4.2 Ficha con relaciones:**
    - una única ficha por elemento, que se abre en modo lectura;
    - el Editor mantiene el elemento desde la misma ficha;
    - el alta se inicia desde el listado.
  - **F4.3 Filtros de las preguntas guía**, solo dos y no combinables:
    - aplicaciones por un valor de ciclo de vida;
    - capacidades por cobertura: «cubierta o prevista» o «sin cobertura».
  - **Las preguntas guía se responden con una ficha o con un listado filtrado:**

    | Pregunta guía | Cómo se responde |
    |---|---|
    | Aplicaciones de un dominio | Ficha del dominio |
    | Aplicaciones deprecadas | Listado de aplicaciones filtrado por *Deprecada* |
    | Aplicaciones que soportan la capacidad X | Ficha de la capacidad X |
    | Capacidades sin cobertura | Listado de capacidades filtrado por «sin cobertura» |
    | Aplicaciones afectadas si se retira la tecnología Y | Ficha de la tecnología Y |
- **F5 — Acceso por roles.** Como admin, quiero gestionar los usuarios con los roles Admin, Editor y Consulta, para
  que solo el equipo de AE modifique los datos y el resto pueda leerlos. Sin cuenta no se accede a nada.
  - **F5.1 Iniciar y cerrar sesión:**
    - correo y contraseña;
    - caducidad tras 30 minutos de inactividad;
    - mensaje de error genérico;
    - cambio de la contraseña propia, obligatorio en el primer acceso;
    - contraseña de al menos 15 caracteres.
  - **F5.2 Gestionar usuarios:**
    - el Admin da de alta usuarios, cambia su rol, los desactiva y reactiva, y restablece su contraseña;
    - un Admin no puede desactivarse a sí mismo, y siempre queda al menos un Admin activo.
  - **F5.3 Permisos por rol:**
    - se aplican en toda acción;
    - el primer Admin se crea al poner en marcha la herramienta.
  - **Autenticación delegable:**
    - el usuario se identifica por su correo, y su acceso y su rol se deciden siempre dentro de la herramienta;
    - así, después del MVP se podrá delegar la autenticación en un SSO corporativo o un social login, sin rehacer
      usuarios, roles ni permisos.

### Funcionalidades should-have

- **S1 — Exportación.** Como stakeholder, quiero exportar el resultado de una consulta a CSV (RFC 4180), con la fecha
  de extracción en el nombre del archivo, para usarlo fuera sabiendo de cuándo es.
- **S2 — Heatmap de capacidades.** Como arquitecto o auditor, quiero ver por dominio qué capacidades están cubiertas
  o previstas por aplicaciones no retiradas, coloreadas por ciclo de vida o criticidad, para detectar huecos y riesgos de un
  vistazo.

### Supuestos

- [SUPUESTO] Los responsables de dominio y de aplicación son un dato descriptivo de la ficha, no usuarios con cuenta.
- [SUPUESTO] Las plantillas CSV de importación las define la herramienta. Adaptar los Excel actuales a ellas, y
  guardarlos como CSV, es trabajo manual previo.
- [SUPUESTO] La tecnología tiene una única fecha, la de disponibilidad en el mercado.
- [SUPUESTO] A Auditoría le basta la fecha de última actualización como señal de frescura de los datos.
- [SUPUESTO] El equipo de AE da de alta cada aplicación nueva, con sus vínculos, en cuanto se planifica.

### Riesgo de plazo y previsión de entrega

**F3 es la funcionalidad más pesada, y ya está simplificada.** Se limita a CSV, con un archivo por catálogo o por
tipo de relación y un orden fijo, y cada archivo solo nombra elementos que ya existen o que se cargan con él.

Si el plazo aprieta, se aplica, por este orden:

1. **Recorte parcial de F3:** se importan solo aplicaciones (con sus relaciones Aplicación – Tecnología) y vínculos, que es donde está el volumen. Dominios,
   capacidades y tecnologías se dan de alta antes a mano con F1.
2. **Recorte total de F3:** F3 sale del MVP y la carga inicial se hace a mano con F1 y F2.

**F4 ya está en su mínimo**, y lo que antes era su recorte parcial es ahora el alcance base. No tiene más recorte: sin
F4, el rol Consulta no tiene producto. Cualquier recorte que se aplique se anotará como decisión de producto.

## 5. NO-alcance (out)

| Fuera del MVP | Justificación |
|---|---|
| Multi-tenant | Una sola organización por decisión de producto |
| ArchiMate y diagramas | Es el terreno de las herramientas comerciales; el dolor que se resuelve es el Excel |
| Workflows de aprobación, y carga o edición por stakeholders de fuera del equipo de AE | Son parte de un EAM maduro, pero multiplican el esfuerzo del MVP; en el MVP los editores son el propio equipo de AE |
| Integraciones con CMDB o ServiceNow | Dependen de sistemas externos que el caso de estudio no tiene |
| SSO corporativo y social login | Proyectados para después del MVP: las cuentas propias de F5 bastan para el caso de estudio, y F5 deja abierta la delegación |
| Recuperación de contraseña e invitaciones por correo, autenticación multifactor, bloqueo por intentos fallidos, políticas de contraseña avanzadas y registro de accesos | Endurecimiento posterior. En el MVP no se envían correos: el Admin restablece contraseñas y solo se exige una longitud mínima de 15 caracteres. El registro de accesos va con el historial de cambios |
| Filtros avanzados y búsqueda ampliada: filtros de aplicaciones por dominio, capacidad, tecnología, criticidad o responsable; varios valores de ciclo de vida; filtros combinados; filtro de capacidades por dominio; filtros dentro de las fichas; búsqueda en la descripción y búsqueda global | Las fichas responden las preguntas guía que dependen de una relación. Con dos filtros simples, F4 cabe en el plazo |
| Informes avanzados | Las preguntas guía de F4 y la vista S2 cubren las necesidades detectadas |
| Historial de cambios y auditoría detallada | Se asume que a Auditoría le basta la fecha de última actualización; queda como punto abierto para después del MVP |
| Importación recurrente o sincronización con Excel | La importación se hace una sola vez; después, la fuente de verdad es la herramienta |
| Importación desde archivos Excel, varios catálogos en un mismo archivo, y actualización de elementos existentes mediante una importación | El MVP importa solo CSV, con un archivo por catálogo o por tipo de relación, en un catálogo vacío. Simplifica la validación y cabe en el plazo |
| Responsables de capacidades y tecnologías | No los tienen en el MVP (decisión de producto) |
| Catálogo de vendors | El vendor es un dato de la tecnología, no un catálogo con ficha propia |
| Estado de completitud de los elementos | Proyectado para después del MVP |
| Interfaz en varios idiomas | Proyectada para después del MVP; el MVP está en español, pero no debe impedirla |
| Jerarquía de capacidades (niveles) | Crecimiento futuro: el MVP debe poder crecer, no traerlo ya |
| Ciclo de vida de las tecnologías | Crecimiento futuro, por la misma razón |
| Otros catálogos (interfaces, datos, proveedores, costes) | Crecimiento futuro, por la misma razón |
| Notificaciones de cambios | La consulta en vivo y la fecha de última actualización minimizan el episodio del PO |
| Despliegue en IaaS/PaaS con acceso por una URL restringida por VPN | Proyectado para después del MVP; para la demo, el MVP funciona en una PC |
