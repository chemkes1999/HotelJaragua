# Plan técnico: Landing Page — Hotel Jaragua

## Arquitectura de la aplicación

```
src/
├── assets/
│   └── brand/                  # Logotipos SVG exactos extraídos del manual + texturas de ondas
├── data/
│   └── hotelData.ts            # Catálogo de habitaciones, menú del restaurante, mobiliario, valores y contacto
├── components/
│   ├── BrandMark.tsx           # Componente oficial del logotipo (principal, horizontal, símbolo; light/dark)
│   ├── WavePattern.tsx         # Gráfica secundaria oficial (ondas lineales orgánicas SVG animadas)
│   ├── Navbar.tsx              # Barra de navegación sticky con transición glass/navy y menú móvil
│   ├── HeroSection.tsx         # Hero cinematográfico con parallax suave + barra rápida de consulta/reserva
│   ├── StoryValuesSection.tsx  # Historia desde 1981, Valores, Misión, Visión + Showcase de Mobiliario/Lambrín
│   ├── RoomsSection.tsx        # Habitaciones & Suites con filtros, tarjetas animadas y RoomDetailModal
│   ├── RoomDetailModal.tsx     # Modal interactivo con galería, amenidades, specs y botón de reserva
│   ├── RestaurantSection.tsx   # Restaurante Jaragua: portamenú interactivo 3D/tabs (Desayuno, Menú Ejecutivo, Cena)
│   ├── ExecutiveSection.tsx    # Sala de Juntas & Viajes Ejecutivos + cotizador corporativo rápido
│   ├── LocationContact.tsx     # Mapa interactivo de Costa de Oro (Veracruz), puntos cercanos y contacto directo
│   ├── BookingModal.tsx        # Flujo de solicitud de reserva (pasos, resumen, confirmación y envío a WhatsApp)
│   ├── Footer.tsx              # Pie institucional azul marino con ondas orgánicas, datos y navegación
│   └── FloatingWhatsApp.tsx    # Botón flotante discreto de atención directa
├── App.tsx                     # Composición principal, estado compartido de búsqueda y modales
├── main.tsx                    # Entry point
└── index.css                   # Tokens de diseño oficiales (#132A43, #5CACA0, #CD7548, #F2F0E8), DM Sans y utilidades
```

## Decisiones técnicas

### 1. React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide Icons
- **Por qué:** Permite construir componentes limpios y tipados, animaciones con física de resortes (`spring`), revelaciones al hacer scroll (`whileInView`), transiciones compartidas (`layoutId`) para el menú del restaurante y filtros de habitaciones, y modales con `AnimatePresence`.
- **Tipografía:** `DM Sans` (400, 400 italic, 500, 700) cargada vía Google Fonts, más una fuente display serif editorial refinada (`Cormorant Garamond` / `Playfair Display`) opcional únicamente si acompaña citas editoriales, manteniendo `DM Sans` como tipografía dominante en toda la interfaz conforme al manual.

### 2. Extracción fiel del logotipo y piezas del PDF
- Se extraerán los gráficos vectoriales/alta resolución directamente de `HotelJaragua_IdentidadGrafica_Manual.pdf` y las piezas del `HotelJaragua_CatalogoMobiliario.pdf` para respetar al 100% la identidad oficial (hoja de palmera + tipografía de marca `JARAGUA HOTEL & RESTAURANTE`).
- Nunca se aplicarán sombras, rotaciones ni distorsiones al logotipo; en el hero y sobre imágenes, el logotipo solo aparecerá sobre fondos institucionales limpios (`#132A43` o `#F2F0E8`) o barras sólidas con contraste garantizado.

### 3. Imágenes editoriales a medida (subagente `image-generator`)
- Generaremos fotografías arquitectónicas y editoriales coherentes con el manual y el catálogo de mobiliario:
  1. Hero: Vista arquitectónica costera / lobby contemporáneo del Hotel Jaragua en Veracruz con lambrín de madera cálida (`#CD7548`), acentos azul marino (`#132A43`) y palmeras tropicales al atardecer dorado.
  2. Habitaciones (3 categorías): Habitación Ejecutiva, Suite Doble Familiar y Master Suite Costa de Oro — todas con ropa de cama crema `#F2F0E8`, cabeceras de lambrín madera, acentos azul marino y luz tropical natural.
  3. Restaurante: Ambiente cálido del Restaurante Jaragua con sillas de madera con respaldo tejido (bejuquillo/ratán), cojines azul marino, mantelería crema con camino de mesa azul marino y platillos veracruzanos (Filete de Pescado al Ajillo / Sopa de Lima).
  4. Sala de Juntas Ejecutiva: Espacio corporativo luminoso con mesa rectangular de madera con estructura oscura y sillas ejecutivas azul marino.

### 4. Flujo de datos de reserva
```
HeroQuickSearch (checkIn, checkOut, guests, roomType)
   └─> Abre BookingModal pre-llenado
RoomsSection / RoomDetailModal (room seleccionado)
   └─> Abre BookingModal con habitación preseleccionada
ExecutiveSection (tipo de evento corporativo)
   └─> Abre BookingModal en modo "Sala de Juntas / Evento"
BookingModal
   └─> Validación de fechas y huéspedes -> Cálculo de noches y tarifa estimada
   └─> Confirmación animada con folio -> Botón "Confirmar por WhatsApp" (pre-arma mensaje a 229 461 7086) y "Enviar por correo"
```

## Archivos involucrados

| Archivo | Tipo de cambio |
|---|---|
| `package.json`, `vite.config.ts`, `index.html` | Creación (configuración base) |
| `src/index.css` | Creación (tokens de marca y animaciones base) |
| `src/assets/brand/*` y `public/images/*` | Creación (logos del PDF + fotografía editorial + renders catálogo) |
| `src/data/hotelData.ts` | Creación (contenido estructurado) |
| `src/components/*` | Creación (componentes UI y animaciones) |
| `src/App.tsx` | Creación (orquestación y estado) |
