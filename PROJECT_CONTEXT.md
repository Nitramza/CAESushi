# Contexto operativo del proyecto

Este documento permite que otro agente, chat o desarrollador retome el proyecto sin reconstruir todo el historial de conversaciones.

## Resumen del producto

- Sitio one-page para **CAE Sushi**, restaurante de sushi ubicado en San Andres Cholula, Puebla.
- Proposito: presentar el negocio, promocionar la carta, permitir seleccionar productos y crear un pedido para recoger por WhatsApp.
- Formato: experiencia one-page dividida en slides, responsiva, con scroll interno por seccion.
- Navegacion: menu fijo superior, hash de seccion, teclado y swipe horizontal movil.
- Framework: Next.js con App Router.
- Lenguaje: TypeScript y React.
- Estilos: CSS global con variables semanticas y Tailwind disponible.
- Animaciones: Framer Motion.
- Exportacion: sitio estatico mediante `output: "export"`.

## Archivos principales

### `src/app/layout.tsx`

Contiene:

- Metadata global SEO.
- OpenGraph y Twitter Cards.
- Canonical.
- JSON-LD de tipo `Restaurant`.
- Fuentes Barlow y Barlow Condensed.
- Script opcional de Google Analytics.
- Script opcional de verificacion de Google Search Console.

Cambiar aqui:

- Titulos globales.
- Descripcion SEO.
- URL canonica.
- Datos estructurados globales.
- Integracion analitica.

No se recomienda cambiar aqui el contenido visible de secciones.

### `src/app/page.tsx`

Es el punto de entrada de la pagina principal.

- Renderiza `SiteExperience`.
- No debe contener logica visual compleja.

### `src/app/globals.css`

Contiene todo el sistema visual:

- Variables cromaticas.
- Tipografia global.
- Contenedores y espaciado.
- Hero.
- Header y navegacion.
- Menu.
- Tarjetas de producto.
- Modal de detalle.
- Modal de pedido.
- Promociones.
- Quienes somos.
- Ubicacion.
- Footer.
- Breakpoints mobile, tablet, desktop, 2K y 4K.
- Estados hover, seleccionado y reduced-motion.

Cambiar aqui:

- Tamaños visuales.
- Espaciados.
- Colores.
- Responsive.
- Posicion de componentes.
- Transiciones CSS.

### `src/components/site-experience.tsx`

Es el componente principal de experiencia.

Componentes internos:

- `SiteNavigation`: nav overlay y hamburguesa mobile.
- `MenuSection`: filtros, seleccion, cantidades y previews.
- `PromotionSection`: promocion destacada.
- `AboutSection`: Quienes somos.
- `LocationSection`: direccion, horario, redes y mapa.
- `SlideFooter`: footer y redes opcionales.
- `SiteExperience`: montaje general de las secciones.

Cambiar aqui:

- Orden de secciones.
- Navegacion.
- Logica de seleccion y cantidades.
- Modal de detalle.
- Modal y mensaje de pedido.
- Textos visibles principales.

Para cambios de copy o precios masivos, preferir `src/data/siteData.ts`.

### `src/data/siteData.ts`

Es la fuente principal de contenido y datos del negocio.

Contiene:

- Nombre y descripcion del negocio.
- Redes sociales.
- Numero de WhatsApp.
- Telefono visible.
- Logo.
- Imagen del hero.
- Imagen de promociones.
- Imagen de Quienes somos.
- Direccion.
- Horarios.
- Coordenadas.
- Categorias del menu.
- Productos, precios, ingredientes y etiquetas.
- Promocion vigente.
- Excerptos o datos de Google si se mantienen.

Tipos principales:

- `MenuCategory`: categorias disponibles del menu.
- `MenuItem`: estructura de cada producto.
- `siteData`: objeto principal tipado y usado por componentes.
- `withBasePath()`: agrega basePath a rutas locales.
- `getWhatsAppUrl()`: construye enlaces de WhatsApp.

Cambiar aqui:

- Nuevo producto.
- Precio.
- Categoria.
- Ingredientes.
- Imagen de producto.
- Numero de contacto.
- Horario.
- Promocion.
- Direccion.
- Redes sociales.

### `src/app/robots.ts`

Genera `robots.txt` estatico.

- Permite todos los user-agents.
- Apunta al sitemap configurado.

### `src/app/sitemap.ts`

Genera `sitemap.xml` estatico.

- Sitio one-page: solo registra la URL canonica.
- No registrar fragmentos `#menu`, `#ubicacion`, etc. como URLs distintas.

### `public/images/`

Contiene assets finales referenciados por el sitio.

Ejemplos:

- `cae-logo-transparent.png`: logo.
- `fondo-platillos.webp`: fondo del hero.
- `promo.webp`: promocion.
- `restaurante.jpg`: Quienes somos.
- Imágenes de productos y bebidas.

Usar nombres claros y estable, preferiblemente sin espacios.

Formato recomendado:

- Hero y secciones grandes: WebP.
- Logos: PNG transparente.
- Fotos de productos: JPG/WebP bien optimizados.

No subir directamente archivos temporales, capturas o wireframes a esta carpeta.

### `public/_headers`

Contiene cabeceras de seguridad estaticas para hosting compatible.

Incluye:

- Bloqueo de framing.
- Prevencion de sniffing MIME.
- Referrer policy.
- Permissions policy.
- Content-Security-Policy compatible con Next.js, Analytics y Google Maps.
- Cross-Origin-Opener-Policy.

### `next.config.ts`

Configuracion Next.js:

- `output: "export"`.
- `allowedDevOrigins` para acceso LAN/iphone.
- `basePath` configurable.
- `assetPrefix` configurable.
- Imagenes sin optimizacion de servidor.

No activar optimizacion dinamica en este proyecto sin cambiar estrategia de despliegue.

### `package.json`

Scripts principales:

- `npm run dev`: servidor local.
- `npm run typecheck`: valida TypeScript sin emitir.
- `npm run build`: build estatico.
- `npm run start`: solo para entornos que soporten servidor Next, no es el flujo principal del export.

## Arquitectura de componentes

### Experiencia por slides

- Cada seccion principal ocupa un slide independiente: Inicio, Menu, Promos, Quienes somos y Ubicacion.
- Solo el slide activo es visible e interactivo.
- Navegacion por hash, menu fijo, CTAs, teclado, historial del navegador y swipe movil.
- Los componentes permanecen montados para conservar categorias, cantidades y seleccion.
- No hay flechas visuales entre slides.

### Hero

Tecnica: card principal contenido, basado en wireframe.

- Texto y fotografia en dos columnas en web.
- Imagen principal de mayor proporcion en 2K y 4K.
- Dos CTA principales.
- Tres resúmenes navegables debajo en web.
- En movil los tres resúmenes se sustituyen por el enlace `Como llegar`.
- Resumen de promocion resaltado con fondo naranja y texto de alto contraste.

### Navegacion

Desktop:

- Header fijo superior con fondo blanco.
- Logo original a la izquierda y links a la derecha.
- Estado activo con acento naranja y `aria-current`.

Mobile:

- Header fijo compacto con hamburguesa.
- Panel desplegable a ancho completo.
- Swipe horizontal de 56 px o mas entre secciones, sin interferir controles ni modales.
- Sin flechas decorativas.

### Menu

Desktop:

- Tabs compactas por categoria, sin categoria `Todos`.
- Muestra inicialmente 3 productos, 4 desde 1400 px y 5 desde 1800 px.
- El grid usa la misma cantidad de columnas que los productos visibles.
- `Ver mas` expande toda la categoria; `Ver menos` restaura la cantidad compacta.
- Tarjetas horizontales con imagen, nombre, resumen, precio MXN y seleccion.
- Scroll vertical del slide al expandir la categoria.

Mobile:

- Una columna y hasta 3 productos iniciales.
- Cards compactas con miniatura izquierda.
- Scroll interno del slide; no desplaza la pagina exterior.
- Precio ubicado abajo a la derecha.

Prioridad inicial de rollos:

- Naturales: Dragon, 777, California.
- Empanizados: Aguachile, Tokio, Flaka.
- Horneados: To-Te, Salmoncito Especial, Aca y Alla.

### Pedido

- Checkbox selecciona el producto.
- Quantity stepper ajusta entre 1 y 20.
- Estado almacenado por ID categoria-nombre.
- Boton flotante aparece solo con seleccionados.
- Boton desktop conserva texto "Revisar pedido".
- Mobile usa boton flotante compacto de WhatsApp con contador.
- Modal de resumen permite modificar cantidades y mostrar total estimado.
- Preview y resumen se montan mediante portal en `body` para quedar por encima del footer y no heredar el scroll del slide.
- Al abrir un modal se bloquea el fondo y se conserva la posicion del menu.
- El contenido interno conserva scroll movil con `overscroll-behavior` controlado.
- Confirmacion genera mensaje de WhatsApp con cantidades, subtotales y texto final solicitado.

### Preview de producto

- Se abre al pulsar la imagen.
- Desktop: dos columnas: imagen y detalle.
- Mobile: sheet inferior con imagen arriba y texto abajo.
- Swipe horizontal mobile.
- Flechas laterales mobile.
- Cantidades sincronizadas con el pedido general.
- Sin contador 1/44 junto a la X.

### Promocion

- Card split desktop con margenes homologados al Menu.
- Imagen natural grande.
- Copy centrado sobre fondo blanco y precio destacado con MXN.
- Etiqueta "Promo de noviembre".
- Precio destacado.
- Nota de promocion valida por dias y rollos seleccionados.

### Quienes somos

- Desktop: texto completo y foto grande.
- Mobile: foto arriba y resumen corto.
- Titulo principal con escala compartida por las demas secciones.
- Posicion: despues de promociones y antes de ubicacion.

### Ubicacion

- Card con mapa separado por bordes y margenes homologados al Menu.
- Mobile: titulo, mapa, direccion, horarios, contacto, redes y Google Maps.
- Horarios diarios a la izquierda y centrados visualmente: lunes a sabado 2:00 p. m. a 10:00 p. m., miercoles cerrado y domingo 1:00 p. m. a 8:00 p. m.
- Contacto con titulo naranja.
- Numero visible homologado con tipografia de horario.
- Un solo footer persistente aparece en todas las secciones y usa el fondo activo.

## Flujo responsive

- Mobile: `<=680px`.
- Tablet: `681px` a `1023px`.
- Desktop: `>=1024px`.
- 2K: `>=1800px`.
- 4K: `>=2600px`.
- Mobile conserva scroll vertical completo.
- Desktop puede usar scroll interno en el menu.

## Paleta y homologa visual

- Fondo: `#eff3ee`.
- Card: `#f9eee2`.
- Azul principal: `#253367`.
- Naranja acento: `#dc4d28`.
- Texto secundario: `#65708b`.
- Borde: `rgba(37, 51, 103, 0.14)`.

La interfaz usa blanco, azul y naranja como acentos sobre superficies claras.

## Reglas de cambio seguro

Cambiar datos:

- Productos/precios: `src/data/siteData.ts`.
- Horarios/direccion/telefono: `src/data/siteData.ts`.
- Imagen del hero: `src/data/siteData.ts` y archivo de `public/images/`.
- Promocion: `src/data/siteData.ts` y imagen asociada.
- Redes sociales: `src/data/siteData.ts`.

Cambiar diseño:

- Colores y espaciado: `src/app/globals.css`.
- Layout de secciones: `src/components/site-experience.tsx`.
- Modal y cantidades: `src/components/site-experience.tsx`.
- Breakpoints: `src/app/globals.css`.

Cambiar SEO:

- Metadata: `src/app/layout.tsx`.
- Sitemap: `src/app/sitemap.ts`.
- Robots: `src/app/robots.ts`.
- Datos estructurados: `src/app/layout.tsx` y `src/data/siteData.ts`.

## Recomendaciones para futuros cambios

- Cambiar una seccion sin reescribir las otras.
- Mantener la misma jerarquia h1/h2/h3.
- Mantener texto alternativo real en imagenes y botones.
- Mantener `rel="noopener noreferrer"` en enlaces externos nuevos.
- No duplicar redes sociales en footer y seccion de ubicacion sin necesidad.
- No introducir scroll horizontal en mobile.
- Verificar que el nombre completo de un producto quepa sin dividir palabras internamente.
- Mantener el control de cantidad separado del WhatsApp FAB.
- Ejecutar `npm run typecheck` y `npm run build` despues de cambios.

## Comandos habituales

```sh
npm run dev
npm run typecheck
npm run build
npm audit --omit=dev
```

## Deploy y version actual

- La salida estatica se genera en `out/`.
- `develop` integra cambios.
- `release` contiene la version destinada a publicacion.
- Las ramas locales y remotas `develop` y `release` deben apuntar al mismo commit.
- Release actual: `425a212` (`feat: finalizar experiencia responsive y modales`).
- Validacion de release: typecheck, build estatico, `git diff --check` y `npm audit --omit=dev` sin vulnerabilidades.
- No incluir archivos temporales, capturas o fuentes de `IMAGENES/` en la rama publicada.
