# Plan técnico: Habitación Única y Tarifa Única

## Arquitectura del fix

```
src/data/hotelData.ts
  └── JUNIOR_SUITE (única fuente de verdad: nombre, tarifa única, specs, galería de 5 fotos, 9 amenidades)
        │
        ├──► RoomsSection.tsx
        │      • Sin filtros de categoría
        │      • Showcase editorial 12 columnas (7 cols galería interactiva + 5 cols ficha tarifa única)
        │      • Calculador de noches (1, 2, 3, 5) sobre la tarifa única
        │      • Botones "Ver detalles" y "Reservar Junior Suite"
        │
        ├──► RoomDetailModal.tsx
        │      • Modal accesible (useDialogA11y) con visor de las 5 fotos + pie descriptivo
        │      • Muestra "Tarifa única" sin menciones a categorías
        │
        └──► BookingModal.tsx
               • Modo 'stay' sin <select> de categoría de habitación
               • Ficha fija: Junior Suite · 2 Camas Matrimoniales · Tarifa única / noche
               • Cálculo automático: JUNIOR_SUITE.pricePerNight * nights
               • Mensaje WhatsApp / correo actualizado sin categoría ficticia
```

## Decisiones técnicas

### 1. Reemplazar el arreglo `ROOMS` por `JUNIOR_SUITE` único
- **Por qué:** Si las habitaciones no cambian y tienen un costo único, mantener un arreglo con múltiples categorías o un `<select>` de una sola opción genera código muerto y UX redundante. Exportar `JUNIOR_SUITE: Room` centraliza todos los atributos (incluido `pricePerNight`) en un solo punto de verdad.

### 2. Showcase editorial protagonista de 12 columnas en `RoomsSection`
- **Por qué:** Dejar una sola card dentro de un grid `lg:grid-cols-3` dejaría dos tercios de la sección vacíos y se vería desbalanceado. Un showcase editorial horizontal (`lg:col-span-7` galería interactiva con 5 fotos reales + miniaturas, `lg:col-span-5` bloque de tarifa única en `#132A43`, specs, 9 amenidades y CTAs) luce como una pieza editorial coherente con `WelcomeEditorialSection` y `SpacesServicesSection`, manteniendo estrictamente los tokens de los PDFs (`#132A43`, `#5CACA0`, `#CD7548`, `#F2F0E8`, `DM Sans`, `WavePattern` y `lambrin-accent`).

### 3. Tarifa única centralizada
- **Por qué:** Ninguno de los dos PDFs institucionales (`HotelJaragua_IdentidadGrafica_Manual.pdf` y `HotelJaragua_CatalogoMobiliario.pdf`) contiene precios de habitaciones. Se conserva la tarifa base existente (`1650` MXN / noche) en `JUNIOR_SUITE.pricePerNight` para que actualizarla a cualquier tarifa definitiva sea un cambio de un solo valor.

## Flujo de datos después del cambio

```
Usuario entra a #habitaciones
  ├── Explora las 5 fotos reales de la Junior Suite (clic en miniaturas o flechas)
  ├── Cambia noches en "Calcular" (1 / 2 / 3 / 5) -> recalcula JUNIOR_SUITE.pricePerNight * previewNights
  ├── Clic en "Ver detalles" -> abre RoomDetailModal con galería ampliada y políticas
  └── Clic en "Reservar Junior Suite" -> abre BookingModal en modo 'stay'
        ├── Muestra ficha fija de Junior Suite (sin dropdown de categorías)
        ├── Usuario selecciona Llegada, Salida, Huéspedes (1-4) y datos de contacto
        └── Genera folio JAR-2026-XXXX + enlaces prellenados de WhatsApp y correo
```

## Hallazgos durante implementación
- Se verificó visualmente que las 5 fotografías reales en `public/images/real/suite-*.jpg` muestran efectivamente el mismo tipo de habitación (2 camas matrimoniales, sala recibidor con sillón azul marino y escritorio/tocador con TV y espejo).
- Se revisaron los dos PDFs oficiales en `docs/` (`HotelJaragua_IdentidadGrafica_Manual.pdf` y `HotelJaragua_CatalogoMobiliario.pdf`) confirmando que definen identidad visual y mobiliario, sin categorías ni precios de habitación.

## Archivos involucrados

| Archivo | Tipo de cambio |
|---|---|
| `specs/003-habitacion-unica-tarifa-unica/{spec,plan,tasks}.md` | Creación (documentación spec) |
| `src/data/hotelData.ts` | Modificación (modelo `JUNIOR_SUITE` único) |
| `src/components/RoomsSection.tsx` | Rediseño (showcase editorial único con galería) |
| `src/components/RoomDetailModal.tsx` | Modificación (copy y galería sin categorías) |
| `src/components/BookingModal.tsx` | Modificación (quitar selector de categoría en hospedaje) |
| `src/components/HeroSection.tsx` | Modificación (rango 1–4 huéspedes en modo hospedaje) |
| `src/components/Footer.tsx` | Modificación (etiqueta `Habitaciones`) |
| `src/App.tsx` | Modificación (simplificar estado de detalle/reserva) |
