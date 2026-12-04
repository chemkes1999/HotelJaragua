# Spec: Habitación Única y Tarifa Única — Hotel Jaragua

## Contexto
Landing page oficial de **JARAGUA Hotel & Restaurante** (Boca del Río, Veracruz).
Archivos clave:
- `src/data/hotelData.ts`
- `src/components/RoomsSection.tsx`
- `src/components/RoomDetailModal.tsx`
- `src/components/BookingModal.tsx`
- `src/components/HeroSection.tsx`
- `src/components/Footer.tsx`
- `src/App.tsx`

Documentación normativa de referencia:
- `HotelJaragua_IdentidadGrafica_Manual.pdf` (Ver. 1.0 — 2026): paleta exclusiva `#132A43`, `#5CACA0`, `#CD7548`, `#F2F0E8`, tipografía institucional `DM Sans`, gráfica secundaria de ondas orgánicas y reglas del logotipo.
- `HotelJaragua_CatalogoMobiliario.pdf` (Ver. 1.0 — 2026): estética de madera/lambrín `#CD7548`, azul marino `#132A43` y tonos arena `#F2F0E8`.
- Sitio oficial actual (`hoteljaragua.com.mx`): todas las habitaciones corresponden a un único formato **Junior Suite** (2 camas matrimoniales, sala recibidor, mesa de trabajo y 9 amenidades estándar).

## Problema
| Síntoma observado | Impacto |
|---|---|
| `hotelData.ts` define 3 habitaciones distintas (`Junior Suite Sencilla`, `Junior Suite Estándar`, `Junior Suite Familiar`) con categorías (`Ejecutiva`, `Familiar`, `Suite`) y 3 tarifas diferentes (`$1,650`, `$1,980`, `$2,350` MXN). | Comunica al huésped categorías y precios diferenciados que no existen en la operación real del hotel. |
| `RoomsSection.tsx` muestra filtros por categoría (`Todas / Ejecutiva / Familiar / Suite`) y un grid de 3 tarjetas con etiquetas `"Tarifa desde"`. | Genera fricción y expectativas falsas al comparar habitaciones que en realidad son idénticas. |
| `BookingModal.tsx` obliga a elegir una categoría de habitación en un `<select>` con 3 tarifas distintas. | Paso innecesario y fuente de confusión al reservar. |
| `RoomDetailModal.tsx` muestra copy orientado a categorías (`"Categoría ..."`, `"Desde"`, `"Detalles que distinguen esta categoría"`). | Inconsistencia terminológica frente al modelo real de habitación única. |

## Causa raíz
1. **Modelado inicial con catálogo multi-categoría:** Al crear `001-landing-page-jaragua` se dividieron las 5 fotografías reales de las habitaciones en 3 categorías ficticias con precios escalonados, a pesar de que todas las fotos corresponden a la misma **Junior Suite** con dos camas matrimoniales.
2. **Acoplamiento de UI al arreglo de categorías:** `RoomsSection`, `RoomDetailModal` y `BookingModal` asumieron múltiples tipos de habitación y tarifas variables.

## Solución implementada
### Datos (`src/data/hotelData.ts`)
- Reemplazar el catálogo de 3 habitaciones por una definición única `JUNIOR_SUITE: Room` con un costo único centralizado (`pricePerNight: 1650` MXN / noche — tarifa base actual del proyecto, fácilmente editable en una sola línea ya que los PDFs de identidad/mobiliario no definen tarifas comerciales).
- Integrar las 5 fotografías reales en una galería unificada con pies descriptivos (`RoomGalleryItem[]`) y las 9 amenidades oficiales de la Junior Suite.

### Frontend
| Fix | Cambio |
|---|---|
| `RoomsSection.tsx` | Eliminar filtros de categoría y grid de 3 tarjetas. Implementar un **showcase editorial protagonista único** apegado a la identidad 2026 (`#132A43`, `#5CACA0`, `#CD7548`, `#F2F0E8`, `DM Sans`, ondas positivas y acento lambrín), con galería interactiva de las 5 fotos reales, indicador de tarifa única por noche, calculador de noches (1, 2, 3, 5) y lista completa de amenidades. |
| `RoomDetailModal.tsx` | Adaptar el modal a habitación única: eliminar etiquetas de categoría y `"Desde"`, mostrar `"Tarifa única"`, pies de foto en la galería interactiva y bloque de beneficios unificado. |
| `BookingModal.tsx` | Eliminar el `<select>` de categoría de habitación en modo hospedaje. Mostrar una ficha informativa clara de **Junior Suite — Tarifa única**, manteniendo fechas, huéspedes (1–4), cálculo automático de noches y resumen para WhatsApp/correo. |
| `HeroSection.tsx`, `Footer.tsx`, `App.tsx` | Alinear selector de huéspedes en modo hospedaje (1–4 personas), simplificar props/estado de selección de habitación y unificar etiquetas de navegación (`Habitaciones`). |

## Análisis de impacto
- **Flujo de reserva:** Todas las entradas (Navbar, Hero Quick Search, SpacesServices, RoomsSection, RoomDetailModal, Footer) siguen abriendo `BookingModal` correctamente con las fechas y huéspedes pre-llenados.
- **Restaurante y Sala de Reuniones:** No sufren cambios; conservan intactos sus precios, pestañas y cotizador corporativo.
- **Identidad gráfica (PDFs):** Se respetan al 100% los 4 colores oficiales, tipografía `DM Sans`, ondas lineales y acento lambrín sin introducir elementos ajenos al manual.

## Archivos modificados
- `src/data/hotelData.ts` — modelo de habitación única `JUNIOR_SUITE` con galería de 5 fotos reales y tarifa única centralizada.
- `src/components/RoomsSection.tsx` — rediseño a showcase editorial único con galería interactiva y calculador de estancia.
- `src/components/RoomDetailModal.tsx` — actualización de textos y soporte de pies de foto en galería.
- `src/components/BookingModal.tsx` — eliminación del selector de categorías de habitación; ficha fija de Junior Suite con tarifa única.
- `src/components/HeroSection.tsx` — ajuste de rango de huéspedes en modo hospedaje (1–4).
- `src/components/Footer.tsx` — ajuste de etiqueta `Habitaciones`.
- `src/App.tsx` — simplificación del estado de modal de detalles y reserva de habitación.
