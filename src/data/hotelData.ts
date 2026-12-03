export interface Room {
  id: string;
  name: string;
  category: 'Ejecutiva' | 'Familiar' | 'Suite';
  tagline: string;
  description: string;
  pricePerNight: number;
  sizeSqm: number;
  beds: string;
  maxGuests: number;
  view: string;
  image: string;
  gallery: string[];
  badge?: string;
  amenities: string[];
  highlights: string[];
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  tag?: string;
}

export interface MenuCategory {
  id: 'ejecutivo' | 'desayunos' | 'carta';
  label: string;
  schedule: string;
  subtitle: string;
  sections: {
    title: string;
    items: MenuItem[];
  }[];
}

export interface CatalogPiece {
  id: string;
  title: string;
  area: 'Recepción' | 'Sala de Juntas' | 'Restaurante' | 'Materiales';
  description: string;
  image: string;
  materials: string[];
}

export interface HeroScene {
  id: 'alberca' | 'bienvenida' | 'costa';
  number: string;
  eyebrow: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

export interface BrochureService {
  id: 'alberca' | 'restaurante' | 'areas-verdes' | 'sala-reuniones';
  number: string;
  title: string;
  subtitle: string;
  description: string;
  schedule: string;
  locationNote: string;
  image: string;
  highlights: string[];
  ctaLabel: string;
  ctaAction: 'book-stay' | 'goto-restaurant' | 'book-executive' | 'goto-rooms';
}

export interface GuestReview {
  author: string;
  context: string;
  quote: string;
}

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'alberca',
    number: '01',
    eyebrow: 'Alberca & Palapa',
    label: 'Frescura tropical',
    caption: 'Alberca al aire libre con fuente, palapa bar y palmeras sobre Blvd. Adolfo Ruiz Cortines.',
    image: '/images/real/fachada-alberca-palapa.jpg',
    alt: 'Fachada real, alberca con fuente y palapa bar de Hotel Jaragua en Boca del Río, Veracruz',
  },
  {
    id: 'bienvenida',
    number: '02',
    eyebrow: 'Jardines & Palmeras',
    label: 'Ambiente familiar',
    caption: 'Amplias áreas verdes, sombrillas y alberca con chapoteadero para disfrutar todo el día.',
    image: '/images/real/jardines-alberca-aerea.jpg',
    alt: 'Vista panorámica real de jardines, alberca y palapa de Hotel Jaragua en Veracruz',
  },
  {
    id: 'costa',
    number: '03',
    eyebrow: 'Costa de Oro · Boca del Río',
    label: 'Descanso frente al mar',
    caption: 'A minutos de playas, plazas comerciales y el World Trade Center Veracruz.',
    image: '/images/real/alberca-palapa-detalle.jpg',
    alt: 'Vista real de la alberca con mosaico de palmeras desde la palapa de Hotel Jaragua',
  },
];

export const BROCHURE_SERVICES: BrochureService[] = [
  {
    id: 'alberca',
    number: '01',
    title: 'Alberca',
    subtitle: 'Chapoteadero, asoleadero húmedo & palapa',
    description:
      'Disfrute de momentos inolvidables en nuestra atractiva alberca con fuente, chapoteadero para niños, asoleadero húmedo, camastros bajo palmeras y servicio directo de alimentos y bebidas.',
    schedule: 'Todos los días · 08:00 a 21:00 hrs',
    locationNote: 'Patio Central & Palapa Bar',
    image: '/images/real/alberca-lifestyle.jpg',
    highlights: [
      'Alberca principal + chapoteadero infantil',
      'Asoleadero húmedo y palapa de sombra natural',
      'Servicio de alimentos y bebidas a la alberca',
    ],
    ctaLabel: 'Reservar estancia',
    ctaAction: 'book-stay',
  },
  {
    id: 'restaurante',
    number: '02',
    title: 'Restaurante',
    subtitle: 'Auténtico sabor jarocho & Menú Ejecutivo',
    description:
      'El Restaurante Jaragua te invita a disfrutar del auténtico sabor jarocho con una exquisita selección de platillos veracruzanos, desayunos tradicionales y menú ejecutivo en un ambiente familiar.',
    schedule: 'Todos los días · 07:00 a 22:30 hrs',
    locationNote: 'Salón Jaragua · Atención Familiar',
    image: '/images/real/restaurante-festin.jpg',
    highlights: [
      'Picaditas, huevos tirados y plátanos machos',
      'Menú Ejecutivo de 3 tiempos (Lun a Vie)',
      'Pescados, mariscos frescos y servicio a la alberca',
    ],
    ctaLabel: 'Explorar menú interactivo',
    ctaAction: 'goto-restaurant',
  },
  {
    id: 'areas-verdes',
    number: '03',
    title: 'Áreas verdes',
    subtitle: 'Jardines tropicales & descanso al aire libre',
    description:
      'Amplias áreas verdes rodean nuestras instalaciones, creando un ambiente natural y fresco con palmeras, mesas sombreadas y andadores abiertos que garantizan una estancia cómoda para toda la familia.',
    schedule: 'Acceso libre para huéspedes · 24 hrs',
    locationNote: 'Jardines Perimetrales Costa de Oro',
    image: '/images/real/jardines-alberca-aerea.jpg',
    highlights: [
      'Jardines arbolados con brisa del Golfo',
      'Mesas al aire libre con sombrillas',
      'Ambiente sereno, limpio y seguro',
    ],
    ctaLabel: 'Ver Junior Suites',
    ctaAction: 'goto-rooms',
  },
  {
    id: 'sala-reuniones',
    number: '04',
    title: 'Sala de reuniones',
    subtitle: 'Mesa de madera, lambrín acústico & carácter ejecutivo',
    description:
      'Espacio renovado 2026 equipado con mesa rectangular de madera con conectividad integrada, sillas ejecutivas ergonómicas en azul marino, muro de lambrín acústico y servicio de Coffee Break a 5 minutos del WTC Veracruz.',
    schedule: 'Bajo reservación · Jornadas de 4 u 8 hrs',
    locationNote: 'Zona Ejecutiva 2026 · Hasta 24 personas',
    image: '/images/boardroom-executive.jpg',
    highlights: [
      'Mesa ejecutiva de madera y sillas ergonómicas azul marino',
      'Acústica con muro de lambrín, fibra Gigabit y pantalla 4K',
      'Coffee Break Jaragua y facturación inmediata',
    ],
    ctaLabel: 'Cotizar sala ahora',
    ctaAction: 'book-executive',
  },
];

export const HOTEL_CONTACT = {
  name: 'JARAGUA Hotel & Restaurante',
  founded: 1981,
  addressLine1: 'Boulevard Adolfo Ruiz Cortines 2000',
  addressLine2: 'Fracc. Costa de Oro, Boca del Río, 94299, Ver., México',
  postalNote: 'Boca del Río, 94299, Ver., MX',
  phones: ['229 923 1111', '229 921 2121'],
  reservationsPhone: '229 461 6952',
  manualPhone: '229 461 7086',
  restaurantPhone: '229 530 1061',
  whatsappDigits: '522294616952',
  email: 'informacion@hoteljaragua.com.mx',
  website: 'www.hoteljaragua.com.mx',
  checkIn: '15:00 hrs',
  checkOut: '12:00 hrs',
  restaurantHours: '07:00 – 22:30 hrs',
  cancellationPolicy: 'Cancelación sin cargo con al menos 48 horas de anticipación.',
};

export const BRAND_VALUES = [
  {
    title: 'Lealtad',
    description: 'Vínculos genuinos con huéspedes que regresan generación tras generación.',
  },
  {
    title: 'Calidez Humana',
    description: 'Un trato cercano, atento y personalizado que distingue cada estancia.',
  },
  {
    title: 'Cuidado',
    description: 'Atención minuciosa a los espacios, limpieza y bienestar integral.',
  },
  {
    title: 'Compromiso',
    description: 'Excelencia constante para quienes viajan por placer o por negocios.',
  },
  {
    title: 'Orgullo por nuestras raíces',
    description: 'La esencia auténtica de la hospitalidad veracruzana viva desde 1981.',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    author: 'José Miguel',
    context: 'Vacaciones / Familia',
    quote:
      'Excelente servicio, es súper acogedor, la ubicación es céntrica de toda la zona hotelera y centros comerciales a 3 min cada plaza; el personal súper atento y las habitaciones muy amplias y cómodas.',
  },
  {
    author: 'Paoliz Hernández',
    context: 'México',
    quote:
      'Súper recomendable, las habitaciones muy limpias, la alberca y todo el hotel en excelentes condiciones. El trato es súper amable, pronto regresaremos.',
  },
  {
    author: 'Citlali',
    context: 'México',
    quote:
      'Excelente ubicación, las instalaciones limpias y el personal muy amable.',
  },
  {
    author: 'Daniel',
    context: 'México',
    quote:
      'El restaurante tiene muy buena calidad y la gente sumamente amable y servicial.',
  },
];

export const ROOMS: Room[] = [
  {
    id: 'junior-suite-sencilla',
    name: 'Junior Suite Sencilla',
    category: 'Ejecutiva',
    tagline: 'Amplitud ejecutiva con sala recibidor y mesa de trabajo',
    description:
      'Ideal para viajes de negocios en Boca del Río o escapadas de descanso. Cuenta con recámara luminosa, sala recibidor privada, mesa de trabajo, aire acondicionado integral y acceso a nuestras áreas verdes y alberca.',
    pricePerNight: 1650,
    sizeSqm: 34,
    beds: '1 Cama Matrimonial / King',
    maxGuests: 2,
    view: 'Vista Jardines & Alberca',
    image: '/images/real/suite-sencilla-real.jpg',
    gallery: [
      '/images/real/suite-sencilla-real.jpg',
      '/images/real/suite-escritorio-real.jpg',
      '/images/real/suite-sala-recibidor.jpg',
    ],
    badge: 'Ideal Negocios',
    amenities: [
      'Sala recibidor privada',
      'Mesa de trabajo',
      'Aire acondicionado integral',
      'Internet Wi-Fi gratuito',
      'T.V. por cable',
      'Caja electrónica de seguridad',
      'Llave / chapa electrónica',
      'Tabla de planchado',
    ],
    highlights: [
      'Ubicación estratégica a minutos del WTC Veracruz y plazas comerciales',
      'Facturación inmediata y atención en recepción las 24 horas',
      'También disponible en modalidad Junior Suite Movilidad Reducida',
    ],
  },
  {
    id: 'junior-suite-estandar',
    name: 'Junior Suite Estándar',
    category: 'Familiar',
    tagline: 'Dos camas matrimoniales con calidez terracota y acentos azul marino',
    description:
      'Espaciosa Junior Suite diseñada para compartir en familia o con colegas. Integra dos camas matrimoniales, comedor/mesa de trabajo con sillas de madera, sala recibidor y todas las comodidades para una estancia relajante.',
    pricePerNight: 1980,
    sizeSqm: 40,
    beds: '2 Camas Matrimoniales',
    maxGuests: 4,
    view: 'Acceso a Jardines & Alberca',
    image: '/images/real/suite-doble-real.jpg',
    gallery: [
      '/images/real/suite-doble-real.jpg',
      '/images/real/suite-sala-recibidor.jpg',
      '/images/real/suite-escritorio-real.jpg',
    ],
    badge: 'Más Solicitada',
    amenities: [
      'Dos camas matrimoniales',
      'Sala recibidor con sillón',
      'Mesa de trabajo y tocador',
      'Aire acondicionado integral',
      'Cajas electrónicas de seguridad',
      'Llave / chapa electrónica',
      'Internet Wi-Fi gratuito',
      'T.V. por cable y tabla de planchado',
    ],
    highlights: [
      'Habitaciones reconocidas por su amplitud y limpieza impecable',
      'Acceso directo a alberca con chapoteadero y palapa',
      'Cancelación sin cargo hasta 48 horas antes de tu llegada',
    ],
  },
  {
    id: 'junior-suite-familiar',
    name: 'Junior Suite Familiar',
    category: 'Suite',
    tagline: 'Nuestra suite más amplia con estancia independiente para disfrutar sin prisas',
    description:
      'Pensada para estancias prolongadas y vacaciones familiares en Boca del Río. Combina dos camas matrimoniales, sala recibidor independiente con ventanal hacia vegetación tropical, mesa de trabajo y servicio directo del Restaurante Jaragua.',
    pricePerNight: 2350,
    sizeSqm: 48,
    beds: '2 Camas Matrimoniales + Sala Recibidor',
    maxGuests: 4,
    view: 'Vista Palmeras & Alberca',
    image: '/images/real/suite-familiar-real.jpg',
    gallery: [
      '/images/real/suite-familiar-real.jpg',
      '/images/real/suite-sala-recibidor.jpg',
      '/images/real/alberca-mosaico.jpg',
    ],
    badge: 'Favorita Familias',
    amenities: [
      'Dos camas matrimoniales amplias',
      'Sala recibidor independiente con sillón marino',
      'Mesa de trabajo y espejo de cuerpo entero',
      'Aire acondicionado integral',
      'Cajas electrónicas de seguridad',
      'Llave / chapa electrónica',
      'Internet Wi-Fi gratuito',
      'T.V. por cable y servicio a la habitación',
    ],
    highlights: [
      'Ambiente tranquilo y familiar con más de 40 años de tradición',
      'A 3 minutos de Plaza Las Américas, Andamar y las playas de Costa de Oro',
      'Estacionamiento privado y recepción 24 horas',
    ],
  },
];

export const RESTAURANT_MENUS: MenuCategory[] = [
  {
    id: 'ejecutivo',
    label: 'Menú Ejecutivo',
    schedule: 'Lunes a Viernes · 13:00 a 17:00 hrs',
    subtitle: 'Nuestra selección diaria de 3 tiempos inspirada en el portamenú oficial de la casa.',
    sections: [
      {
        title: 'Entradas',
        items: [
          {
            name: 'Sopa de Lima',
            description: 'Caldo aromático de pollo deshebrado, lima fresca, tiras crujientes de tortilla y toque de orégano.',
            price: 135,
            tag: 'Clásico Jaragua',
          },
          {
            name: 'Picaditas Costeñas (Trío)',
            description: 'Masa recién palmeada con salsa roja, verde y de frijol, coronadas con queso fresco y aguacate.',
            price: 140,
            tag: 'Sabor Jarocho',
          },
        ],
      },
      {
        title: 'Platos Fuertes',
        items: [
          {
            name: 'Filete de Pescado al Ajillo',
            description: 'Pesca fresca del Golfo sellada al momento con láminas doradas de ajo, guajillo suave y guarnición de temporada.',
            price: 295,
            tag: 'Recomendación del Chef',
          },
          {
            name: 'Pollo a la Plancha',
            description: 'Pechuga jugosa marinada a las finas hierbas acompañada de arroz blanco y vegetales frescos.',
            price: 235,
            tag: 'Menú del Día',
          },
        ],
      },
      {
        title: 'Postre',
        items: [
          {
            name: 'Flan de la Casa',
            description: 'Receta familiar desde 1981 con vainilla de Papantla y caramelo ámbar.',
            price: 110,
            tag: 'Receta 1981',
          },
        ],
      },
    ],
  },
  {
    id: 'desayunos',
    label: 'Desayunos Jarochos',
    schedule: 'Todos los días · 07:00 a 12:00 hrs',
    subtitle: 'Auténtica cocina veracruzana, café de altura y platillos hechos al momento en ambiente familiar.',
    sections: [
      {
        title: 'De la Cocina',
        items: [
          {
            name: 'Huevos Tirados a la Veracruzana',
            description: 'Revueltos con frijoles refritos sazonados, queso fresco de rancho, plátanos machos dorados y tortillas hechas a mano.',
            price: 165,
            tag: 'Tradición Local',
          },
          {
            name: 'Plátanos Machos con Crema y Queso',
            description: 'Dorados al punto exacto, bañados generosamente con crema fresca de rancho y queso rallado.',
            price: 125,
            tag: 'Favorito',
          },
          {
            name: 'Chilaquiles Jaragua',
            description: 'Totopos crujientes en salsa roja tatemada o verde, acompañados de frijoles refritos, crema y queso fresco.',
            price: 175,
          },
        ],
      },
      {
        title: 'Bebidas & Frescos',
        items: [
          {
            name: 'Lechero Tradicional de Veracruz',
            description: 'Extracto de café veracruzano servido al momento con leche caliente espumada.',
            price: 75,
            tag: 'Imperdible',
          },
          {
            name: 'Plato de Fruta Tropical & Jugo Verde',
            description: 'Selección fresca de piña, sandía, melón y papaya de temporada con jugo recién exprimido.',
            price: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'carta',
    label: 'Cenas & Alberca',
    schedule: 'Todos los días · 13:00 a 22:30 hrs',
    subtitle: 'Especialidades de mariscos, parrilla y botanas con servicio tanto en salón como en nuestra alberca.',
    sections: [
      {
        title: 'Mariscos & Frescos',
        items: [
          {
            name: 'Camarones Frescos al Aguacate',
            description: 'Camarones del Golfo marinados en limón y pico de gallo con láminas de aguacate fresco, ideales junto a la alberca.',
            price: 310,
            tag: 'Especialidad Alberca',
          },
          {
            name: 'Huachinango a la Veracruzana',
            description: 'Lonja fresca bañada en salsa tradicional de jitomate, aceitunas, alcaparras, chiles güeros y hierbas.',
            price: 365,
            tag: 'Insignia',
          },
        ],
      },
      {
        title: 'Parrilla & Bebidas',
        items: [
          {
            name: 'Arrachera a la Plancha Jaragua',
            description: 'Acompañada de guacamole fresco, frijoles refritos, cebollitas cambray y tortillas calientes.',
            price: 330,
          },
          {
            name: 'Agua Fresca de Jamaica / Coctelería Tropical',
            description: 'Preparadas al momento para acompañar tu comida o tarde en la palapa.',
            price: 65,
          },
        ],
      },
    ],
  },
];

export const CATALOG_PIECES: CatalogPiece[] = [
  {
    id: 'mostrador',
    title: 'Mostrador de Recepción',
    area: 'Recepción',
    description:
      'Punto de bienvenida y atención a los huéspedes. Combina estructura en azul marino con frente de lambrín en tono madera y el logotipo en relieve.',
    image: '/catalog/mostrador-recepcion.jpeg',
    materials: ['Azul Marino #132A43', 'Lambrín Madera #CD7548'],
  },
  {
    id: 'silla-espera',
    title: 'Silla de Espera',
    area: 'Recepción',
    description:
      'Asiento para las áreas comunes, con estructura en tono madera cálida y tapizado azul marino que mantiene la unidad visual del espacio.',
    image: '/catalog/silla-espera.jpeg',
    materials: ['Madera Natural', 'Tapizado Marino'],
  },
  {
    id: 'logo-aplicado',
    title: 'Logotipo Aplicado sobre Lambrín',
    area: 'Recepción',
    description:
      'Integración tridimensional del logotipo Jaragua sobre muro de lambrín vertical, reforzando la identidad desde el primer instante.',
    image: '/catalog/logotipo-lambrin.jpeg',
    materials: ['Relieve Arquitectónico', 'Lambrín Vertical'],
  },
  {
    id: 'mesa-juntas',
    title: 'Mesa de Juntas Ejecutiva',
    area: 'Sala de Juntas',
    description:
      'Formato rectangular abierto con cubierta en tono madera, conectividad integrada y estructura oscura que favorece la colaboración ejecutiva.',
    image: '/catalog/mesa-juntas.jpeg',
    materials: ['Cubierta Madera', 'Acero Oscuro', 'Puertos Integrados'],
  },
  {
    id: 'silla-ejecutiva',
    title: 'Silla Ejecutiva Ergonómica',
    area: 'Sala de Juntas',
    description:
      'Respaldo alto con soporte lumbar, descansabrazos y tapizado azul marino institucional para jornadas prolongadas de trabajo.',
    image: '/catalog/silla-ejecutiva.jpeg',
    materials: ['Ergonomía Pro', 'Tapizado Marino'],
  },
  {
    id: 'silla-restaurante',
    title: 'Silla de Madera & Tejido',
    area: 'Restaurante',
    description:
      'Estructura en tono madera con respaldo tejido artesanal y asiento azul marino; una combinación de texturas que aporta calidez costera.',
    image: '/catalog/silla-restaurante.jpeg',
    materials: ['Respaldo Tejido', 'Madera Cálida', 'Cojín Marino'],
  },
  {
    id: 'montaje-mesa',
    title: 'Montaje de Mesa',
    area: 'Restaurante',
    description:
      'Mantelería clara en tono arena combinada con camino de mesa azul marino, vajilla blanca minimalista y acento cerámico terracota.',
    image: '/catalog/montaje-mesa.jpeg',
    materials: ['Lino Crema #F2F0E8', 'Camino Azul Marino'],
  },
  {
    id: 'portamenu',
    title: 'Portamenú de Madera',
    area: 'Restaurante',
    description:
      'Soporte de mesa con base en tono madera que exhibe el Menú Ejecutivo de forma limpia y ordenada con la identidad gráfica oficial.',
    image: '/catalog/portamenu.jpeg',
    materials: ['Base de Madera', 'Papelería Oficial'],
  },
  {
    id: 'lambrin',
    title: 'Lambrín Acústico de Madera',
    area: 'Materiales',
    description:
      'Revestimiento de listones verticales que aporta textura, calidez y confort acústico a muros, cabeceras y recepción.',
    image: '/catalog/lambrin-madera.jpeg',
    materials: ['Listones Verticales', 'Tono #CD7548'],
  },
];

export const NEARBY_PLACES = [
  { name: 'Playas de Costa de Oro', time: '2 min', detail: 'Acceso inmediato a la costa' },
  { name: 'Plaza Las Américas & Andamar', time: '3 min', detail: 'Zona comercial y financiera' },
  { name: 'World Trade Center Veracruz', time: '5 min', detail: 'Congresos y convenciones' },
  { name: 'Malecón y Centro Histórico', time: '15 min', detail: 'Tradición y cultura jarocha' },
  { name: 'Aeropuerto Int. Heriberto Jara', time: '20 min', detail: 'Traslado rápido por boulevard' },
];
