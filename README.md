# Master-AI4Devs-finalproject
Repositorio del Proyecto Final del programa "Master AI4Devs" de la academia LIDR. 

---

## Índice

0. [Ficha del proyecto](#0-ficha-del-proyecto)
1. [Descripción general del producto](#1-descripción-general-del-producto)
2. [Arquitectura del sistema](#2-arquitectura-del-sistema)
3. [Modelo de datos](#3-modelo-de-datos)
4. [Especificación de la API](#4-especificación-de-la-api)
5. [Historias de usuario](#5-historias-de-usuario)
6. [Tickets de trabajo](#6-tickets-de-trabajo)
7. [Pull requests](#7-pull-requests)

---

## 0. Ficha del proyecto

### **0.1. Tu nombre completo:**

Carlos Maximo Ramos

### **0.2. Nombre del proyecto:**

EAM Lite

### **0.3. Descripción breve del proyecto:**

Herramienta EAM (Enterprise Architecture Management) ligera para equipos de Arquitectura Empresarial sin presupuesto para herramientas comerciales. 
Sustituye los Excel con los que se mantienen los catálogos de dominios, capacidades de negocio, aplicaciones y tecnologías por una única fuente de verdad, siempre actualizada. En ella, el equipo de AE mantiene los vínculos *Dominio – Capacidad – Aplicación*, y el resto de stakeholders los consulta por su cuenta.

### **0.4. URL del proyecto:**

Pendiente.

### 0.5. URL o archivo comprimido del repositorio

`https://github.com/maxxiramos/Master-AI4Devs-finalproject`


---

## 1. Descripción general del producto

> Fuente: [`docs/prd/eam-lite-mvp.md`](docs/prd/eam-lite-mvp.md) (PRD) y [`docs/prd/alcance-mvp.md`](docs/prd/alcance-mvp.md) (alcance del MVP).

### **1.1. Objetivo:**

**Propósito.** EAM Lite es la única fuente de verdad, siempre actualizada, de los catálogos de arquitectura de una organización. Sustituye a los Excel con los que hoy se mantienen.

**Qué soluciona.** Los equipos de Arquitectura Empresarial (AE) sin presupuesto para LeanIX, Bizzdesign/MEGA o el soporte de Essential llevan sus catálogos en varios Excel. Eso provoca cuatro problemas:
- el mismo dato se copia a mano en varios archivos, con un mantenimiento pesado y repetitivo;
- las versiones divergen y no hay fuente de verdad;
- las copias que circulan caducan sin que nadie lo note;
- los stakeholders de fuera del equipo dependen de pedir el archivo al equipo de AE.

*Episodio de referencia:* un PO siguió usando durante un mes una lista de aplicaciones de un dominio, y no tuvo en cuenta una aplicación nueva que otro equipo había construido en ese dominio.

**Qué valor aporta.**
- **Relaciones explícitas y en un solo sitio:** qué dominio explota qué capacidad, y con qué aplicación, se declara una vez como un vínculo *Dominio – Capacidad – Aplicación*. Todas las vistas leen ese mismo vínculo.
- **Autoservicio:** cada stakeholder consulta por su cuenta, cuando lo necesita, y siempre ve la fecha de última actualización. La herramienta responde a cinco preguntas guía:
  - las aplicaciones de un dominio;
  - las aplicaciones deprecadas;
  - las aplicaciones que soportan una capacidad;
  - las capacidades sin cobertura;
  - las aplicaciones afectadas si se retira una tecnología.
- **Coste:** sin licencias de pago.

**Para quién.**

| Rol | Quién |
|---|---|
| **Admin** | Jefe del área de AE: decide quién accede y con qué rol |
| **Editor** | Arquitectos de AE (de negocio, de aplicaciones, de tecnología…): mantienen los catálogos |
| **Consulta** | Stakeholders de otras áreas de TI y de negocio, con **Auditoría Interna** como usuario principal: consultan en solo lectura |

Es un caso de estudio para una sola organización, con datos de demo ficticios.

### **1.2. Características y funcionalidades principales:**

**Must-have:**
- **E1 «Catálogos de referencia»:** alta, edición y eliminación de dominios, capacidades y tecnologías, y vínculos
  *Dominio – Capacidad* sin aplicación.
- **E2 «Ficha de aplicación»:** alta, edición, retirada (baja lógica) y eliminación de aplicaciones, sus vínculos con
  capacidades, con o sin dominio, y sus tecnologías (siempre al menos una). El sistema impide los vínculos
  duplicados y redundantes.
- **E3 «Importación inicial»:** carga única desde archivos CSV (RFC 4180), con un archivo por catálogo o por tipo de
  relación, en un orden fijo. Valida todo antes de guardar, devuelve un informe de filas rechazadas y nunca deja
  una carga a medias.
- **E4 «Consulta del catálogo»:**
  - listados con búsqueda por nombre;
  - una ficha por elemento, con sus relaciones y su fecha de última actualización;
  - dos filtros: aplicaciones por ciclo de vida y capacidades por cobertura («cubierta o prevista» o «sin cobertura»).

  La ficha es el pivote de la consulta: responde por sí misma tres de las cinco preguntas guía.
- **E5 «Acceso por roles»:**
  - inicio y cierre de sesión;
  - gestión de usuarios por el Admin;
  - permisos por rol (Admin, Editor, Consulta) en toda acción.

  La autenticación queda preparada para delegarse más adelante en un SSO corporativo o en un social login.

**Should-have:**
- **E6 «Exportación de consultas» [should-have]:** exportación a CSV del listado que se está viendo. El nombre del
  archivo indica la fecha y hora de extracción.
- **E7 «Heatmap de capacidades» [should-have]:** vista por dominio de la cobertura de sus capacidades, coloreada por
  ciclo de vida o criticidad.

### **1.3. Diseño y experiencia de usuario:**

Pendiente (Entrega 2).

### **1.4. Instrucciones de instalación:**

Pendiente (Entrega 2).

---

## 2. Arquitectura del Sistema

### **2.1. Diagrama de arquitectura:**
> Usa el formato que consideres más adecuado para representar los componentes principales de la aplicación y las tecnologías utilizadas. Explica si sigue algún patrón predefinido, justifica por qué se ha elegido esta arquitectura, y destaca los beneficios principales que aportan al proyecto y justifican su uso, así como sacrificios o déficits que implica.


### **2.2. Descripción de componentes principales:**

> Describe los componentes más importantes, incluyendo la tecnología utilizada

### **2.3. Descripción de alto nivel del proyecto y estructura de ficheros**

> Representa la estructura del proyecto y explica brevemente el propósito de las carpetas principales, así como si obedece a algún patrón o arquitectura específica.

### **2.4. Infraestructura y despliegue**

> Detalla la infraestructura del proyecto, incluyendo un diagrama en el formato que creas conveniente, y explica el proceso de despliegue que se sigue

### **2.5. Seguridad**

> Enumera y describe las prácticas de seguridad principales que se han implementado en el proyecto, añadiendo ejemplos si procede

### **2.6. Tests**

> Describe brevemente algunos de los tests realizados

---

## 3. Modelo de Datos

### **3.1. Diagrama del modelo de datos:**

> Recomendamos usar mermaid para el modelo de datos, y utilizar todos los parámetros que permite la sintaxis para dar el máximo detalle, por ejemplo las claves primarias y foráneas.


### **3.2. Descripción de entidades principales:**

> Recuerda incluir el máximo detalle de cada entidad, como el nombre y tipo de cada atributo, descripción breve si procede, claves primarias y foráneas, relaciones y tipo de relación, restricciones (unique, not null…), etc.

---

## 4. Especificación de la API

> Si tu backend se comunica a través de API, describe los endpoints principales (máximo 3) en formato OpenAPI. Opcionalmente puedes añadir un ejemplo de petición y de respuesta para mayor claridad

---

## 5. Historias de Usuario

> Documenta 3 de las historias de usuario principales utilizadas durante el desarrollo, teniendo en cuenta las buenas prácticas de producto al respecto.

**Historia de Usuario 1**

**Historia de Usuario 2**

**Historia de Usuario 3**

---

## 6. Tickets de Trabajo

> Documenta 3 de los tickets de trabajo principales del desarrollo, uno de backend, uno de frontend, y uno de bases de datos. Da todo el detalle requerido para desarrollar la tarea de inicio a fin teniendo en cuenta las buenas prácticas al respecto. 

**Ticket 1**

**Ticket 2**

**Ticket 3**

---

## 7. Pull Requests

> Documenta 3 de las Pull Requests realizadas durante la ejecución del proyecto

**Pull Request 1**

**Pull Request 2**

**Pull Request 3**

