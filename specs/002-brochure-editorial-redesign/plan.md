# Plan técnico: Rediseño Editorial Innovador Alineado al Brochure 2026

## Arquitectura de secciones (Flujo narrativo Brochure → Web)

```
Navbar (Sticky Navy Glass + Scroll Progress + CTA Reservar)
  │
  ├─► 1. HeroSection ("Tu estancia en Veracruz comienza aquí")
  │       • Selector cinematográfico de 3 escenas (Alberca & Palapa / Bienvenida / Costa)
  │       • Auto-ciclo suave pausable al interactuar + Parallax vertical
  │       • Barra flotante de reserva rápida (Hospedaje / Restaurante / Sala de Reuniones)
  │
  ├─► 2. WelcomeEditorialSection ("Un espacio para sentirse bienvenido")
  │       • Collage editorial asimétrico con scroll-parallax (Lobby + Jardín + Palapa)
  │       • Curvas orgánicas SVG (WavePattern) y métricas de tradición (1981)
  │       • Marquesina continua de servicios y experiencia costera
  │
  ├─► 3. SpacesServicesSection ("Espacios para disfrutar" + "Servicios")
  │       • Acordeón panorámico interactivo (4 pilares exactos del brochure):
  │         01 Alberca | 02 Restaurante | 03 Áreas Verdes | 04 Sala de Reuniones
  │       • Transiciones Framer Motion (flex/layout), fichas de horarios y CTA contextual
  │
  ├─► 4. RoomsSection ("Descansa con comodidad")
  │       • Tarjetas editoriales refinadas + filtros interactivos + RoomDetailModal
  │       • Vista previa rápida de tarifa y amenidades + botón directo a BookingModal
  │
  ├─► 5. RestaurantSection (Portamenú interactivo Jaragua)
  │
  ├─► 6. ExecutiveSection (Sala de Reuniones & Cotizador en vivo)
  │
  ├─► 7. StoryValuesSection (Valores, Misión, Visión 1981 + Mobiliario 2026)
  │
  └─► 8. LocationContact ("Manténgase en contacto")
          • Mapa interactivo Costa de Oro + Conectividad
          • Tarjeta "Manténgase en Contacto" estilo panel central del brochure
            con QR SVG escaneable real para WhatsApp + Formulario directo
```

## Decisiones técnicas

### 1. Acordeón Panorámico Interactivo (`SpacesServicesSection`)
- En desktop (`lg+`): contenedor horizontal de altura `560px` donde la tarjeta activa ocupa `flex-[3.4]` y las inactivas `flex-[1]` con títulos verticales elegantes e íconos lineales minimalistas. Al hacer clic (o hover suave opcional mediante botón accesible), expande con transición fluida sin saltos de layout.
- En móvil/tablet: selector de pestañas por servicio + tarjeta editorial expandida de ancho completo para usabilidad táctil impecable.

### 2. Generación de QR escaneable sin dependencias pesadas
- Se puede instalar `qrcode.react` o generar una matriz QR real y verificada como SVG limpio (`QrCodeSvg.tsx`) — evaluaremos usar `qrcode` o `qrcode.react` si aporta QR 100% escaneable dinámico, o instalar `qrcode.react` (ligero, cero config, SVG puro con colores de la marca `#132A43` y `#F2F0E8`).

### 3. Imágenes editoriales consistentes (`image-generator`)
- Todas las nuevas fotos (`pool-palapa.jpg`, `lobby-welcome.jpg`, `garden-areas.jpg`, `veracruz-coast.jpg`) mantienen armonía cromática oficial (`#132A43`, `#5CACA0`, `#CD7548`, `#F2F0E8`) y arquitectura realista costera de Veracruz.

### 4. Rendimiento y accesibilidad
- `MotionConfig reducedMotion="user"` ya envuelve la aplicación.
- `loading="lazy"` en imágenes debajo del fold; imagen activa del hero con `fetchPriority="high"`.
- Contraste WCAG AA garantizado sobre todas las fotografías mediante gradientes en `#132A43` y `#0B1B2D`.

## Archivos involucrados

| Archivo | Tipo de cambio |
|---|---|
| `public/images/pool-palapa.jpg` | Nuevo asset fotográfico |
| `public/images/lobby-welcome.jpg` | Nuevo asset fotográfico |
| `public/images/garden-areas.jpg` | Nuevo asset fotográfico |
| `public/images/veracruz-coast.jpg` | Nuevo asset fotográfico |
| `src/data/hotelData.ts` | Ampliación (escenas hero, espacios/servicios del brochure) |
| `src/components/HeroSection.tsx` | Rediseño interactivo cinematográfico |
| `src/components/WelcomeEditorialSection.tsx` | Creación |
| `src/components/SpacesServicesSection.tsx` | Creación |
| `src/components/RoomsSection.tsx` | Actualización editorial alineada al brochure |
| `src/components/ExecutiveSection.tsx` | Ajuste de narrativa ("Sala de Reuniones") |
| `src/components/LocationContact.tsx` | Integración de bloque QR "Manténgase en Contacto" |
| `src/components/Navbar.tsx`, `Footer.tsx`, `App.tsx` | Integración de nuevas secciones y navegación |
| `src/index.css` | Utilidades de marquesina, máscara orgánica y micro-interacciones |
