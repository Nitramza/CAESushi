# Especificacion tecnica de diseno - CAE Sushi

Este documento describe la interfaz actual para reutilizar su lenguaje visual en proyectos futuros. Esta orientado a prompts, diseno y implementacion.

## Arquitectura general

- Sitio web de una sola pagina con scroll vertical continuo.
- Sin carrusel principal ni desplazamiento horizontal de secciones.
- Sin barra sticky tradicional fuera del hero.
- Navegacion overlay sobre el hero en escritorio y menu hamburguesa compacto en movil.
- Exportacion estatica con Next.js App Router.
- Contenido de negocio separado en `src/data/siteData.ts`.
- Estilos globales centralizados en `src/app/globals.css`.
- Componentes principales en `src/components/site-experience.tsx`.
- Movimiento con Framer Motion y estados naturales de entrada/salida.

## 1. Paleta cromatica

| Rol | Variable | Uso |
|---|---|---|
| Dominante 60% | `--background: #eff3ee` | Fondo general y secciones claras |
| Secundario 30% | `--card: #f9eee2` | Tarjetas, paneles claros y superficies |
| Texto | `--foreground: #253367` | Titulares, etiquetas y textos principales |
| Primario | `--primary: #253367` | Botones principales, encabezados activos y CTA |
| Acento | `--accent: #dc4d28` | Hover, precio, estados seleccionados y microdetalles |
| Borde | `--border: rgba(37, 51, 103, 0.15)` | Lineas y contornos sutiles |
| Muted | `--muted: #64708c` | Texto secundario y notas |

## 2. Tipografia

- Tipografia base fluida con `clamp()` y raiz responsiva.
- Fuente de texto: Barlow.
- Fuente de titulos: Barlow Condensed.
- Titulos principales en desktop: escala grande, preferentemente entre `clamp(3.6rem, 6vw, 6.5rem)` y `clamp(3rem, 5vw, 5.2rem)` segun el componente.
- Titulos de seccion: 2.5rem a 5rem segun breakpoint.
- Texto del cuerpo: aproximadamente 0.72rem a 0.9rem en tarjetas y secciones compactas.
- Nota auxiliar: 0.56rem a 0.62rem.
- Jerarquia: `h1` para el hero, `h2` para secciones, `h3` para grupos, `h4` para tarjetas.
- Se evita texto pequeno fijo en 11 px; se usan valores `rem`.

## 3. Layouts principales

### Full-bleed hero

Tecnica: `Hero Full-Bleed / imagen de fondo a sangre`.

- Imagen portada ocupa 100% del viewport horizontal y vertical del hero.
- La foto usa `background-size: cover`.
- Tiene una capa oscura semitransparente o `overlay` para legibilidad.
- Contenido centrado o desplazado con `flex`.
- El titulo puede ocupar una o dos lineas.
- Dos CTA: uno primario azul y uno secundario blanco con borde naranja.

### Header overlay

Tecnica: `Absolute navigation overlay`.

- Se posiciona sobre el hero con `position: absolute`.
- Desktop: links visibles a la derecha sobre la fotografia.
- Mobile: boton hamburguesa translucido a la derecha.
- Sin barra fija persistente; no debe alterar el flujo del hero.
- Las opciones del menu mobil usan fondo azul oscuro translucido.

### Page content container

Tecnica: `Centered max-width container`.

- Clase: `.container`.
- Ancho: `100%` con `max-width: 1600px`.
- Centrado con `margin-inline: auto`.
- Padding lateral: 1.5rem, 3rem o 4rem segun breakpoint.

### Seccion compacta

Tecnica: `Section spacing rhythm`.

- Espaciado vertical general: `5.18rem` en desktop.
- Espaciado movil: `3.46rem`.
- Promociones: un poco mas compactas.
- Sin linea divisoria entre secciones por defecto.
- El footer cierra la pagina con una banda clara y redes solo si corresponde.

## 4. Componentes

### Menu navegador por categorias

Tecnica: `Segmented category tabs`.

- Tabs horizontales con bordes claros.
- El activo usa fondo azul primario y texto blanco.
- Sin tab indicator inferior ni layout animation obligatoria.
- Reutiliza `activeCategory` como filtro.
- Mobile: `wrap` cuando no cabe; botones compactos.

### Menu browser container

Tecnica: `Scrollable desktop menu card`.

- Solo web usa `overflow-y: auto` dentro de una card.
- Sticky toolbar para mantener categorias visibles.
- Desktop 3 columnas.
- 2K: hasta 5 columnas.
- 4K: hasta 6 columnas segun ancho.
- Mobile mantiene scroll normal de pagina y una sola columna.

### Menu card horizontal

Tecnica: `Media-left compact product card`.

- Grid: miniatura 6rem + contenido flexible.
- Imagen a la izquierda.
- Nombre arriba.
- Precio abajo a la derecha.
- Descripcion corta truncada con `-webkit-line-clamp`.
- Checkbox en esquina superior derecha.
- Estado seleccionado con borde naranja y halo suave.
- No partir palabras dentro de titulos: `word-break: normal` y `overflow-wrap: normal`.

### Quantity stepper

Tecnica: `Inline quantity control`.

- Tres zonas: menos, cantidad, mas.
- Controles cuadrados compactos.
- Solo aparece despues de seleccionar el producto.
- Limite: 1 a 20 unidades.
- La cantidad se refleja en el resumen y WhatsApp.

### Floating order action

Tecnica: `Floating WhatsApp Action Button / FAB`.

- Fixed en esquina inferior derecha.
- Mobile ocupa ancho completo si es el boton principal largo.
- Cuando cambia a modo compacto: circulo azul con icono WhatsApp y badge naranja.
- Badge muestra unidades totales seleccionadas.
- Se oculta dentro de previews para no competir con controles.

### Product preview modal

Tecnica: `Large media-detail dialog`.

- Desktop: dos columnas, imagen izquierda y ficha derecha.
- Mobile: panel inferior o sheet, imagen arriba y datos abajo.
- Fondo de overlay oscuro con blur.
- Modal con cierre circular, flechas laterales solo mobile y contador eliminado.
- Swipe horizontal solo mobile.
- Imagen, titulo, precio, descripcion e ingredientes cambian como una tarjeta completa.
- Permite agregar y ajustar cantidad desde el mismo modal.
- En mobile incluye un icono flotante de WhatsApp con conteo que abre el resumen.

### Order summary modal

Tecnica: `Bottom sheet / centered order review modal`.

- Desktop: modal centrado.
- Mobile: hoja inferior.
- Lista seleccionada con nombre, precio unitario, cantidad, subtotal y total estimado.
- Permite aumentar/disminuir cantidades.
- Boton final: “Confirmar por WhatsApp”.
- Mensaje generado con cantidades, subtotales y texto de confirmacion.

### Promotion split card

Tecnica: `Split editorial promotion card`.

- Dos columnas en desktop.
- Imagen natural grande a la izquierda.
- Copy blanco claro a la derecha.
- Etiqueta “Promo de noviembre”.
- Oferta destacada: “2 rollos naturales” y `$250`.
- Texto de descripcion corto.
- Pie: `*Promoción válida en días y rollos seleccionados.`
- Mobile: imagen arriba y copy debajo.

### About panel

Tecnica: `Split story section`.

- Desktop: panel blanco con texto completo y foto grande.
- Mobile: foto arriba y resumen corto debajo.
- Jerarquia: eyebrow, h2, subtitulo corto, h3, parrafo y CTA.
- Boton “Ver menú”.

### Location card

Tecnica: `Map and information card`.

- Desktop: informacion a la izquierda y mapa a la derecha.
- Mobile: titulo, mapa, direccion, horarios, contacto, redes y boton Maps.
- “Horarios” usa naranja.
- “Contacto” usa azul.
- El numero visible usa la misma tipografia y tamaño que el horario.
- Redes como iconos circulares sin texto.
- El mapa esta dentro de una card con borde, radio y margin interno.

### Footer

Tecnica: `Minimal footer bar`.

- Copyright centrado o redes compactas a izquierda y derecho.
- Sin navbar repetida.
- Redes en iconos circulares si se usan.

## 5. Estados e interacciones

- Hover desktop: color naranja o fondo azul segun componente.
- Click mobile: naranja momentaneo, sin estado activo persistente basado en scroll.
- Seleccion: borde naranja y fondo claro sutil.
- Cantidades: botones compactos, limites y actualización inmediata.
- Preview: swipe horizontal, flechas laterales mobile y transicion completa de tarjeta.
- Modal: backdrop blur oscuro, cierre por X, fondo o Escape.
- Floating WhatsApp: aparece solo con seleccionados.
- beforeunload: advierte cuando hay pedido seleccionado y se intenta salir/recargar.

## 6. Motion

- Spring natural: `type: spring`, stiffness `300`, damping `25`.
- Duracion alternativa: `0.18s` a `0.35s`.
- Entrada de modal: fade + translateY + scale.
- Carrusel: slide horizontal con `x: ±72px` y spring.
- Cards: elevacion pequeña `y: -3` o `y: -4`.
- Animacion de listas: stagger progresivo.
- Respeto a `prefers-reduced-motion`.

## 7. Responsive breakpoints

- Mobile: `<=680px`.
- Tablet / desktop pequeno: `681px` a `1023px`.
- Desktop: `>=1024px`.
- Menu 2K: `>=1800px`, 5 columnas.
- Menu 4K: `>=2600px`, 6 columnas.
- Contenedores grandes usan `width: calc(100% - 4rem)` o `calc(100% - 6rem)`.
- Mobile conserva scroll vertical y lista vertical.
- Desktop permite scroll interno solo en el menu browser.

## 8. Patrones tecnicos

- Datos desacoplados en `siteData.ts`.
- Imagenes locales en `public/images/`.
- `withBasePath()` para compatibilidad con GitHub Pages.
- Next Image con `unoptimized: true` para exportacion estatica.
- JSON-LD Restaurant en layout.
- Canonical, sitemap y robots estaticos.
- Enlaces externos con `target="_blank"` y `rel="noopener noreferrer"`.
- Cabeceras de seguridad en `public/_headers`.

## 9. Prompt reutilizable sugerido

```text
Crea una landing page one-page con scroll vertical continuo, sin slides horizontales.
Usa una paleta 60-30-10 con fondo claro, card beige, texto azul marino y acento naranja.
Incluye: hero full-bleed con overlay y nav overlay; menu con tabs, cards horizontales,
checkbox, quantities, preview modal, resumen de pedido y WhatsApp FAB; seccion split de
promocion con foto natural; panel de quienes somos; ubicacion con mapa en card; footer.
En desktop usa contenedor amplio y menu interno scrollable. En 2K usa 5 columnas y en 4K
6 columnas. En mobile usa una columna, hamburguesa compacta, menu inferior, carrusel de
producto con swipe y botones laterales. Mantiene titulos sin palabras partidas, espacios
responsive y transiciones spring modernas.
```

## 10. Convenciones de nombres

- `Full-Bleed Hero`: hero con imagen de fondo a sangre.
- `Overlay Navigation`: nav sobre hero.
- `Category Segmented Control`: tabs de categoria.
- `Media-left Product Card`: tarjeta con imagen a izquierda.
- `Selection State`: estado seleccionado con borde/acento.
- `Quantity Stepper`: control menos/cantidad/más.
- `Floating Action Button`: boton fijo flotante.
- `Product Preview Dialog`: modal de detalle grande.
- `Order Review Bottom Sheet`: resumen de pedido mobile.
- `Split Promotion Card`: promocion dividida en imagen y copy.
- `Story Section`: sección "Quiénes somos" con historia y fotografía.
- `Location Information Card`: card de direccion, horario y mapa.
