# Blueprint: JNM Mobility

## Visión General

"JNM Mobility" es una aplicación web para un concesionario de coches de lujo. El objetivo es crear una experiencia de usuario premium, visualmente atractiva y moderna que refleje la calidad de los vehículos que se venden. La aplicación permitirá a los usuarios explorar el inventario de coches, registrarse para guardar sus configuraciones y acceder a su perfil.

## Diseño y Estilo

*   **Paleta de Colores:** Tema oscuro/gris con texto blanco y acentos sutiles para una apariencia limpia y profesional.
    *   Fondo: `#f0f0f0` (Gris claro)
    *   Header/Footer: `#e0e0e0` (Gris medio)
    *   Texto principal: `#333333` (Gris oscuro)
    *   Botones/Acentos: `#cccccc` (Gris claro)
*   **Tipografía:**
    *   Títulos y Navegación: Una fuente sans-serif limpia y moderna como "Inter" o similar.
*   **Imágenes:** Una imagen principal de un coche de lujo en un entorno escénico.
*   **Layout:**
    *   **Header:** Logo a la izquierda y enlaces de navegación a la derecha (Inicio, Acerca de JNM, Clientes, Contacto).
    *   **Hero Section:** Una imagen grande y llamativa con un eslogan superpuesto: "BIENVENIDO A JNM MOBILITY. El futuro de la velocidad, elevado."
    *   **Call to Action (CTA):** Un botón prominente "EXPLORAR MODELOS" sobre la imagen principal.
    *   **Sección de Interacción:** Dos tarjetas una al lado de la otra en la parte inferior:
        *   **Registro:** Con un texto descriptivo y un botón "REGISTRARME".
        *   **Perfil:** Con un texto descriptivo y un botón "ACCEDER".

## Plan de Implementación Actual

### Fase 1: Configuración del Proyecto (Completada)

1.  **Crear el Esqueleto del Proyecto:** Generar un nuevo proyecto de Angular.
2.  **Crear el Componente Principal (`app.component`):** Configurar el componente principal como un componente standalone con `ChangeDetectionStrategy.OnPush`.
3.  **Establecer un Diseño Visual Moderno:** Crear un archivo `styles.css` global.
4.  **Documentar el Plan:** Crear este archivo `blueprint.md`.

### Fase 2: Construcción de la Página de Inicio

1.  **Crear Componente `Hero`:** Generar un componente para la sección principal que contiene la imagen de fondo y el eslogan.
2.  **Actualizar el `Header`:** Modificar el `HeaderComponent` para incluir el logotipo de JNM y los enlaces de navegación.
3.  **Crear Tarjetas de `Registro` y `Perfil`:** Generar dos nuevos componentes para las tarjetas de registro e inicio de sesión.
4.  **Ensamblar la Página de Inicio:** Integrar los nuevos componentes (`Hero`, `Header`, `LoginCard`, `RegisterCard`) en el `AppComponent` para construir la página de inicio.
5.  **Añadir Estilos:** Aplicar los estilos necesarios para que coincida con el diseño de la imagen proporcionada.
