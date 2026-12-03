# Spec: Landing Page — Hotel Jaragua (Hotel & Restaurante)

## Contexto
Desarrollo desde cero de la landing page oficial para **Hotel Jaragua — Hotel & Restaurante** (Veracruz, México, desde 1981) en `C:\Users\hmcar\Documents\controlAuto\HotelJaragua`.

Fuentes normativas obligatorias:
- `HotelJaragua_IdentidadGrafica_Manual.pdf` (Ver. 1.0 — 2026)
- `HotelJaragua_CatalogoMobiliario.pdf` (Ver. 1.0 — 2026)

## Objetivos y Requerimientos

| Requerimiento | Especificación |
|---|---|
| Identidad visual | Paleta oficial exclusiva: Azul Marino `#132A43`, Verde Turquesa `#5CACA0`, Terracota/Madera `#CD7548`, Crema `#F2F0E8`. Tipografía institucional `DM Sans` (Regular, Italic, Bold). |
| Logotipo oficial | Extraer fielmente el logotipo oficial del PDF (Principal/Cuadrada, Horizontal y Símbolo de hoja de palmera) respetando área de aislamiento `2x`, tamaño mínimo `60px`, versiones cromáticas permitidas (sobre `#132A43` y `#F2F0E8`) y evitando todos los usos prohibidos (sin sombras, sin rotar, sin deformar, sin colocar sobre fotografías sin contraste/fondo adecuado). |
| Gráfica secundaria | Ondas lineales orgánicas (versión negativa sobre `#132A43` y positiva sobre `#F2F0E8`) + acentos inspirados en el lambrín vertical de madera `#CD7548`. |
| Experiencia visual | Landing page moderna, inmersiva, de estética editorial-hospitalidad costera ejecutiva, con animaciones fluidas (Framer Motion), micro-interacciones, transiciones suaves y diseño 100% responsivo. |
| Secciones requeridas | 1) Navbar + Hero inmersivo con cotizador rápido de estancia; 2) Habitaciones & Suites con modal de detalle y amenidades; 3) Restaurante Jaragua con menú interactivo inspirado en el portamenú del catálogo; 4) Sala de Juntas & Viajes Ejecutivos; 5) Historia, Valores, Misión, Visión (desde 1981) y Diseño Interior/Mobiliario del catálogo; 6) Ubicación (Costa de Oro, Veracruz), mapa interactivo y contacto directo. |
| Flujo de reserva | Modal interactivo de solicitud de reserva pre-llenado desde el buscador o habitación seleccionada, cálculo estimado, confirmación visual animada y botón para enviar solicitud directa por WhatsApp o correo (`informacion@hoteljaragua.com.mx`). |

## Datos Oficiales de Marca
- **Nombre:** Jaragua — Hotel & Restaurante
- **Fundación:** 1981 (Veracruz, México)
- **Valores:** Lealtad, calidez humana, cuidado, compromiso, orgullo por sus raíces.
- **Dirección (Manual):** Avenida Adolfo Ruiz Cortines 2000, Fracc. Costa de Oro, Veracruz, México. (Nota: el manual impreso indica CP 24299; en mapa interactivo se posiciona en Fracc. Costa de Oro, Boca del Río / Veracruz, mostrando la dirección oficial).
- **Teléfonos:** `229 461 7086` / `229 923 1111`
- **Correo:** `informacion@hoteljaragua.com.mx`
- **Sitio web:** `www.hoteljaragua.com.mx`

## Análisis de impacto
Proyecto nuevo en directorio vacío; no afecta sistemas previos.

## Archivos creados
- `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts` — configuración React 19 + Vite 6 + Tailwind CSS v4 + Framer Motion.
- `public/brand/` — 6 logotipos vectoriales SVG exactos extraídos del Manual 2026 (`jaragua-principal-light/dark.svg`, `jaragua-horizontal-light/dark.svg`, `jaragua-symbol.svg`, `jaragua-symbol-light.svg`).
- `public/catalog/` — 9 renders oficiales en alta resolución extraídos del Catálogo de Mobiliario 2026.
- `public/images/` — 7 fotografías editoriales arquitectónicas y gastronómicas coherentes con la paleta oficial.
- `src/index.css` — tokens de color oficiales, tipografía `DM Sans`, textura de lambrín y animación de ondas.
- `src/data/hotelData.ts` — datos estructurados de habitaciones, menús del restaurante, mobiliario, valores y contacto.
- `src/components/` — `BrandMark.tsx`, `WavePattern.tsx`, `Navbar.tsx`, `HeroSection.tsx`, `RoomsSection.tsx`, `RoomDetailModal.tsx`, `RestaurantSection.tsx`, `ExecutiveSection.tsx`, `StoryValuesSection.tsx`, `LocationContact.tsx`, `BookingModal.tsx`, `Footer.tsx`, `FloatingWhatsApp.tsx`.
- `src/App.tsx` — composición general y gestión compartida de modales y reservas.
