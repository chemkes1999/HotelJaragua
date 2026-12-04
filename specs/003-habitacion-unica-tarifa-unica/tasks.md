# Tasks: Habitación Única y Tarifa Única

## Estado general: ✅ Completado

## Documentación
- [x] Crear `spec.md`
- [x] Crear `plan.md`
- [x] Crear `tasks.md`

## Datos y Modelo
- [x] Unificar `src/data/hotelData.ts` con `JUNIOR_SUITE` único, tarifa única y galería de 5 fotos reales con pies descriptivos

## Frontend
- [x] Rediseñar `src/components/RoomsSection.tsx` como showcase editorial único (sin filtros de categoría, con galería interactiva y calculador de noches)
- [x] Actualizar `src/components/RoomDetailModal.tsx` para reflejar tarifa única y eliminar menciones a categorías
- [x] Actualizar `src/components/BookingModal.tsx` para quitar el selector de categoría de habitación y mostrar ficha fija de Junior Suite con tarifa única
- [x] Ajustar `src/components/HeroSection.tsx`, `src/components/Footer.tsx` y `src/App.tsx` para consistencia

## Verificación
- [x] Ejecutar `npm run build` (TypeScript + Vite) sin errores ni warnings
- [x] Verificar visualmente en navegador (desktop 1440px y móvil 390px) la sección `#habitaciones`, modal de detalles y modal de reserva
- [x] Hacer commit mencionando `003-habitacion-unica-tarifa-unica`
- [x] Marcar `tasks.md` como ✅ Completado

---

## Pendiente (fuera de scope)
- [ ] Confirmar con administración de Hotel Jaragua el importe comercial exacto de la tarifa única si difiere de `$1,650 MXN / noche` (actualmente centralizado en `JUNIOR_SUITE.pricePerNight`).
