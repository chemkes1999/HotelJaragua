# JARAGUA — Hotel & Restaurante (Landing Page 2026)

Landing page oficial de **Hotel Jaragua & Restaurante** (Fracc. Costa de Oro, Boca del Río, Veracruz — desde 1981), diseñada conforme al **Manual de Identidad Gráfica 2026 (Ver. 1.0)** y al **Catálogo de Mobiliario y Decoración 2026 (Ver. 1.0)** con fotografías reales de las instalaciones.

## Stack
- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS v4** (tokens oficiales: `#132A43`, `#5CACA0`, `#CD7548`, `#F2F0E8`, tipografía `DM Sans`)
- **Framer Motion** (parallax, transiciones compartidas, acordeón interactivo y modales animados)
- **Lucide React**

## Documentación de respaldo
- [Manual de Identidad Gráfica 2026](docs/HotelJaragua_IdentidadGrafica_Manual.pdf)
- [Catálogo de Mobiliario y Decoración 2026](docs/HotelJaragua_CatalogoMobiliario.pdf)

## Desarrollo local
```bash
npm install
npm run dev
```

## Build de producción
```bash
npm run build
npm run preview
```

## Despliegue recomendado (Vercel)
1. Sube este repositorio a GitHub.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio.
3. Vercel detectará `vite` automáticamente (`vercel.json` ya incluido) y publicará la URL HTTPS en ~30 segundos.
