# SBR.cl — Servicios Bienes Raíces (Talca y Región del Maule)

Sitio web corporativo e inmobiliario para **SBR.cl (Servicios de Bienes Raíces)** desarrollado en **React 18 + Vite + TypeScript + Tailwind CSS + React Router + PocketBase**.

---

## 🏢 Información Corporativa

- **Empresa**: SBR.cl — Servicios de Bienes Raíces (Más de 20 años de trayectoria)
- **Broker Responsable**: Mauricio Bittencourt Guitart
- **Servicios Oficiales**:
  1. Gestión e Inteligencia Inmobiliaria
  2. Valorizaciones y Tasaciones de Precisión
  3. Estructuración de Inversiones
  4. Compraventa y Negociación Estratégica
- **Contacto**:
  - **WhatsApp / Teléfono**: +56 9 9299 0961
  - **Correos Corporativos**: `CONTACTO@SBR.cl`, `INVERSIONES@SBR.cl`, `BITTENCOURT@SBR.cl`
  - **Dirección**: Calle 2 Norte 4754, Oficina 34, Talca, Región del Maule, Chile
  - **Horario de Atención**: Lunes a Viernes de 09:00 a 18:00 hrs.

---

## 🔐 Uso de los Botones `ADMINISTRACIÓN` y `PUBLICAR PROPIEDAD`

> Para ver el instructivo paso a paso completo orientado al administrador, consulte el archivo [`MANUAL_USO_ADMIN.md`](./MANUAL_USO_ADMIN.md) o ingrese a la pestaña **Guía de Uso** dentro del propio Panel de Administración.

### 1. Botón **ADMINISTRACIÓN** (`/admin`)
- **Dónde se encuentra**: Esquina superior derecha de la barra de navegación, menú móvil y pie de página (*Acceso Administrador*).
- **Para qué sirve**: Abre el panel privado (protegido por usuario y contraseña en PocketBase) desde donde el administrador puede:
  - Revisar indicadores en tiempo real (total de propiedades, ventas, arriendos y consultas).
  - Buscar, visualizar, **editar a página completa** (incluyendo fotos, precios, descripción y estado) o eliminar propiedades del catálogo.
  - Consultar los mensajes y solicitudes de corretaje/tasación enviados por los clientes en la pestaña **Mensajes & Consultas**.
  - Consultar la **Guía de Uso** integrada y cerrar sesión de manera segura.

### 2. Botón **PUBLICAR PROPIEDAD** (`/admin/propiedades/nueva`)
- **Dónde se encuentra**: Barra superior oscura (*TopBar*) a la derecha y dentro del Panel de Administración (`+ Publicar Nueva Propiedad`).
- **Para qué sirve**: Acceso directo al formulario a **página completa** (sin pop-ups) para crear y publicar una nueva propiedad en la base de datos:
  - Requiere haber iniciado sesión como administrador (si no está autenticado, redirige automáticamente a `/admin/login`).
  - Permite ingresar título, tipo de operación (Venta/Arriendo), tipo de inmueble, precio (UF/CLP), ubicación, superficies, descripción, características y subir hasta 30 fotografías con previsualización inmediata.
  - Al guardar, la propiedad aparece publicada al instante en el catálogo oficial (`/propiedades`).

---

## 🚀 Tecnologías

- **React 18** + **React Router DOM** (navegación multipágina: `/`, `/propiedades`, `/propiedad/:id`, `/nosotros`, `/servicios`, `/contacto`, `/admin`)
- **Vite 6** + **TypeScript 5**
- **Tailwind CSS 3** (paleta corporativa SBR `#FF5722` y `#0040FF`)
- **PocketBase SDK** (base de datos, autenticación y almacenamiento de imágenes en `https://sbr.noweb.cl`)
- **Lucide React** (iconografía vectorial)

---

## 🛠️ Instalación y Uso Local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Compilar para producción
npm run build

# 4. Vista previa de la compilación de producción
npm run preview
```
