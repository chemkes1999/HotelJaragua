# Spec: Rediseño Editorial Innovador Alineado al Brochure 2026 — Hotel Jaragua

## Contexto
El equipo de diseño gráfico entregó el nuevo **Brochure institucional 2026** de **JARAGUA Hotel & Restaurante** (Veracruz). La retroalimentación del equipo señala que la página web debe reflejar fielmente la narrativa, espacios y servicios del brochure —especialmente **Alberca**, **Áreas Verdes**, **Restaurante**, **Sala de Reuniones** y **Habitaciones**— pero evitando una página convencional ("simplona"): se requiere una experiencia web **innovadora, editorial, interactiva y visualmente impactante** orientada a reservaciones directas.

## Problema / Brechas detectadas respecto al Brochure y expectativas
| Área | Situación actual (`001`) | Objetivo (`002`) |
|---|---|---|
| Fotografía clave | Faltan fotografías de **Alberca con palapa**, **Áreas Verdes / Jardines tropicales**, **Lobby de bienvenida** y **Costa de Oro**. | Generar e integrar set fotográfico editorial coherente con el brochure y el catálogo de mobiliario 2026. |
| Hero principal | Hero estático de una sola imagen con tarjeta lateral clásica. | Hero cinematográfico interactivo con **selector de 3 atmósferas** (*Alberca & Palapa*, *Bienvenida & Lobby*, *Costa de Oro*), titular del brochure *"Tu estancia en Veracruz comienza aquí"*, parallax suave y barra flotante de reserva directa. |
| Narrativa del brochure | No incluye las frases insignia ni los 4 pilares de servicios del brochure. | Integrar *"Un espacio para sentirse bienvenido"*, *"Espacios para disfrutar"*, *"Descansa con comodidad"* y *"Manténgase en contacto"*, junto con los 4 servicios oficiales (**Alberca, Restaurante, Áreas verdes, Sala de reuniones**). |
| Factor innovador | Estructura de landing tradicional por bloques repetitivos. | Incorporar **collages parallax con máscaras orgánicas de onda**, **acordeón panorámico interactivo ("Espacios para Disfrutar")**, **cinta tipográfica animada**, **selector/calculador de estancia en vivo**, y **tarjeta "Manténgase en Contacto" con código QR real escaneable hacia WhatsApp**. |

## Solución a implementar
1. **Fotografía editorial a medida (`public/images/`)**:
   - `pool-palapa.jpg`: Alberca tropical al aire libre con palapa, palmeras, camastros y luz dorada de Veracruz (eco directo de la portada del brochure).
   - `lobby-welcome.jpg`: Sala lounge / lobby de bienvenida con sillones de madera cálida, cojines azul marino `#132A43`, acentos crema/verde y vegetación interior (eco de *"Un espacio para sentirse bienvenido"*).
   - `garden-areas.jpg`: Áreas verdes y jardines tropicales del hotel con palmeras, camastros, pasillo peatonal y arquitectura costera con techo de teja cálida (eco del panel interior izquierdo del brochure).
   - `veracruz-coast.jpg`: Vista serena de palmeras y costa dorada de Veracruz al atardecer para transiciones editoriales.
2. **Rediseño e innovación UI/UX (`src/components/`)**:
   - `HeroSection.tsx`: Escenas cinematográficas intercambiables con crossfade suave, indicador de progreso, titular editorial de gran escala (*"Tu estancia en Veracruz comienza aquí"*) y barra rápida de reserva con vista previa de noches.
   - `WelcomeEditorialSection.tsx` (nuevo): Sección editorial *"Un espacio para sentirse bienvenido"* con collage parallax scroll-linked, ondas orgánicas del manual, métricas animadas y marquesina tipográfica de servicios.
   - `SpacesServicesSection.tsx` (nuevo): Sección showstopper *"Espacios para disfrutar"* & *"Servicios"* con acordeón panorámico horizontal interactivo (Alberca, Restaurante, Áreas verdes, Sala de reuniones) e íconos lineales minimalistas al estilo del brochure.
   - `RoomsSection.tsx`: Renovada bajo *"Descansa con comodidad"* con vista interactiva mejorada y acceso ágil a detalles y reserva.
   - `LocationContact.tsx`: Incorpora módulo *"Manténgase en Contacto"* con **código QR vectorial escaneable** directo al WhatsApp oficial del hotel (`+52 229 461 7086`).
   - `Navbar.tsx`, `ExecutiveSection.tsx`, `Footer.tsx`, `App.tsx`: Navegación actualizada (incluyendo `#espacios`) y consistencia terminológica (*Sala de Reuniones*).

## Análisis de impacto
- Se conservan intactas las funcionalidades existentes de `BookingModal`, `RoomDetailModal`, `RestaurantSection` (portamenú interactivo), `ExecutiveSection` (cotizador corporativo) y `StoryValuesSection`.
- Totalmente compatible con Tailwind CSS v4, Framer Motion v12, React 19 y diseño 100% responsivo (desktop y mobile).

## Archivos principales a crear/modificar
- `specs/002-brochure-editorial-redesign/{spec.md,plan.md,tasks.md}`
- `public/images/{pool-palapa.jpg,lobby-welcome.jpg,garden-areas.jpg,veracruz-coast.jpg}`
- `src/data/hotelData.ts`
- `src/components/HeroSection.tsx`
- `src/components/WelcomeEditorialSection.tsx` (nuevo)
- `src/components/SpacesServicesSection.tsx` (nuevo)
- `src/components/QrCodeSvg.tsx` (nuevo)
- `src/components/RoomsSection.tsx`
- `src/components/ExecutiveSection.tsx`
- `src/components/LocationContact.tsx`
- `src/components/Navbar.tsx`
- `src/components/Footer.tsx`
- `src/App.tsx`
- `src/index.css`
