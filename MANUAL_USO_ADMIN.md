# Manual de Uso — Panel de Administración y Publicación de Propiedades (SBR.cl)

Este documento describe de forma clara y operativa el funcionamiento de los botones **ADMINISTRACIÓN** y **PUBLICAR PROPIEDAD** en el sitio web oficial de **SBR.cl (Servicios de Bienes Raíces)**.

---

## 1. ¿Quién puede usar estos botones?

Ambos botones están protegidos por autenticación segura en la base de datos (**PocketBase**).

- Los **visitantes públicos** del sitio solo pueden ver propiedades, filtrar el catálogo, revisar información institucional y enviar formularios de contacto.
- **Solo los administradores autenticados** pueden ingresar al panel, publicar nuevas propiedades, editar propiedades existentes, gestionar fotografías, eliminar publicaciones o revisar la bandeja de mensajes recibidos.

### Datos de Acceso Administrativo
- **URL del Panel Web**: `https://sbrclweb.vercel.app/admin` (o haciendo clic en **Administración** en el sitio)
- **Usuario / Correo**: `admin@sbr.cl`
- **Contraseña**: *(entregada de forma confidencial al administrador)*

---

## 2. Botón **ADMINISTRACIÓN**

### Ubicación
- En la **barra de navegación superior derecha** (botón oscuro con ícono de usuario y texto `Administración`).
- En el **menú móvil** bajo el nombre `Panel Administrador`.
- En el **pie de página (Footer)** en la sección *Navegación → Acceso Administrador*.

### ¿Qué permite hacer?
Al hacer clic en **Administración** e iniciar sesión, se accede al **Panel de Control** de SBR.cl, que ofrece:

1. **Resumen de Indicadores (Métricas)**:
   - **Total Propiedades**: Cantidad total de inmuebles registrados en la base de datos.
   - **En Venta**: Total de activos publicados para compraventa.
   - **En Arriendo**: Total de activos en arriendo y cantidad de inmuebles disponibles.
   - **Mensajes Recibidos**: Total de consultas y solicitudes enviadas desde los formularios web.

2. **Gestión de Propiedades (Pestaña *Propiedades*)**:
   - **Buscador interno**: Permite filtrar rápidamente por título, ubicación, comuna o tipo de propiedad.
   - **Botón Actualizar**: Sincroniza en tiempo real los registros con la base de datos.
   - **Acciones por cada propiedad**:
     - **Ver (ícono de ojo)**: Abre la ficha pública de la propiedad en una nueva pestaña tal como la ven los clientes.
     - **Editar (ícono de lápiz azul)**: Abre una **página completa de edición** (sin pop-ups) donde puede modificar cualquier campo: título, precio, moneda (UF/CLP), descripción, medidas, amenidades, estado (`Disponible`, `Reservada`, `Vendida`, `Arrendada`), destacar en portada, eliminar fotografías antiguas o subir nuevas fotos.
     - **Eliminar (ícono de papelera rojo)**: Solicita confirmación y elimina la propiedad de forma permanente.

3. **Bandeja de Consultas (Pestaña *Mensajes & Consultas*)**:
   - Muestra en formato tabla todas las solicitudes enviadas por potenciales clientes desde las páginas de **Contacto**, **Servicios** o directamente desde la **ficha de una propiedad** (incluyendo fecha, nombre, correo, teléfono, asunto y mensaje).

4. **Guía de Uso Integrada (Pestaña *Guía de Uso*)**:
   - Permite consultar un resumen rápido de este manual directamente dentro del panel administrativo.

5. **Cerrar Sesión**:
   - Botón ubicado en la esquina superior derecha del panel. Se recomienda cerrar sesión siempre al terminar de trabajar, especialmente en equipos compartidos.

---

## 3. Botón **PUBLICAR PROPIEDAD**

### Ubicación
- En la **barra superior oscura (TopBar)** en la esquina derecha (botón naranja `Publicar Propiedad`).
- Dentro del **Panel de Administración** mediante el botón naranja `+ Publicar Nueva Propiedad`.

### ¿Cómo funciona paso a paso?
1. Al hacer clic en **Publicar Propiedad**:
   - Si **ya inició sesión** como administrador, lo lleva directamente al formulario de creación a página completa (`/admin/propiedades/nueva`).
   - Si **no ha iniciado sesión**, el sistema lo redirige automáticamente a la pantalla de inicio de sesión (`/admin/login`) para resguardar la seguridad del sitio.
2. **Completar el formulario de nueva propiedad** (organizado en bloques claros):
   - **Información Principal**: Título comercial (*obligatorio*), Operación (`Venta` o `Arriendo`), Tipo de Inmueble (`Casa`, `Oficina`, `Departamento`, `Local Comercial`, `Terreno / Sitio`, `Industrial / Galpón`, `Agrícola`), Categoría, Estado y casilla **Destacar en Portada**.
   - **Precio y Valorización**: Monto numérico (*obligatorio*), Moneda (`UF`, `CLP` o `$`) y texto mostrado opcional (ej. `UF 19 / mes`).
   - **Ubicación y Dirección**: Comuna (*obligatorio*), Región y Dirección exacta.
   - **Medidas y Superficies**: M² totales, M² útiles, Dormitorios/Privados, Baños, Estacionamientos y Bodegas.
   - **Descripción Detallada y Equipamiento**: Descripción comercial completa (*obligatorio*), etiquetas de características/amenidades (puede agregar o quitar las que necesite) y enlace opcional de referencia (por ejemplo, Portal Inmobiliario).
   - **Fotografías del Inmueble (Columna derecha)**:
     - Haga clic en el recuadro de carga para seleccionar una o varias fotos simultáneamente (formatos `JPG`, `PNG`, `WEBP`; hasta 30 imágenes).
     - Puede previsualizar las miniaturas y quitar cualquiera antes de publicar haciendo clic en la `X`.
   - **Agente Responsable**: Prellenado por defecto con los datos oficiales de **Mauricio Bittencourt Guitart** (`+56 9 9299 0961`, `CONTACTO@SBR.cl`), editable si corresponde a otro ejecutivo.
3. **Guardar y Publicar**:
   - Haga clic en el botón naranja **Guardar y Publicar** (disponible tanto en la barra superior fija como al final de la columna derecha).
   - La propiedad y sus fotografías se suben directamente a la base de datos y **quedan visibles de inmediato** en el catálogo público (`/propiedades`) y en la página de inicio.

---

## 4. Recomendaciones para Mejores Resultados
- **Fotografías**: Suba imágenes horizontales bien iluminadas; la primera imagen seleccionada se usará como foto principal de portada en las tarjetas del catálogo.
- **Estados**: Cuando una propiedad se venda o arriende, en lugar de borrarla inmediatamente, puede editar su estado a `Vendida`, `Arrendada` o `Reservada` para demostrar dinamismo comercial, o eliminarla cuando ya no desee mostrarla.
- **Respaldo de base de datos**: Todo el catálogo y sus imágenes están alojados de forma segura en el servidor PocketBase (`https://sbr.noweb.cl`).
