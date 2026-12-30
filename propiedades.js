/* ==========================================================================
   PROPIEDADES DE INMOBILIARIA JEGAR
   La lista PROPIEDADES es la sección "Disponibilidad" (espacios en renta).
   La lista PORTAFOLIO, al final, es la sección "Propiedades".
   Este es el ÚNICO archivo que necesitas editar para agregar, cambiar o
   quitar propiedades de la página.

   CÓMO AGREGAR UNA PROPIEDAD
   1. Copia un bloque completo, desde la llave { hasta la llave } con su coma.
   2. Pégalo justo debajo del último bloque.
   3. Cambia los textos que están entre comillas "".

   CÓMO PONER UNA FOTO
   1. Sube la foto a la carpeta "img" del repositorio.
   2. Escribe aquí su ruta, por ejemplo:  "img/urban-center-fachada.jpg"
   3. Si dejas las comillas vacías "", se muestra un espacio marcado [FOTO].
   4. Un local puede llevar varias fotos con  fotos: ["img/a.jpg", "img/b.jpg"]
      La primera es la principal y las demás salen como miniaturas.
   5. La foto de la propiedad (fachada) también acepta varias:
      fachada: ["img/a.jpg", "img/b.jpg"]
   6. Para poner una etiqueta destacada (por ejemplo "Low cost"), agrega
      etiqueta: "Texto de la etiqueta",
   7. Para una lista con palomitas de lo que incluye, agrega
      incluye: ["Baño propio", "Cocineta"],
   8. Si una propiedad no lleva locales, borra la parte de locales y usa
      descripcion: "texto corto" para describir el espacio.
   9. Si la etiqueta es una promoción con fecha de fin, agrega
      etiqueta_vence: "2026-10-31",
      y la etiqueta se quita sola al día siguiente (año-mes-día).
  10. Páginas por tipo (/consultorios/, /habitaciones/, /lofts/, /market-square/):
      cada propiedad sale sola en la que le corresponde según su "tipo".
      Para forzarla a otra(s), agrega por ejemplo:
      paginas: ["consultorios"],

   REGLAS
   - Respeta siempre las comillas "" y las comas al final de cada línea.
   - No uses comillas dobles dentro de un texto.
   - Para quitar una propiedad, borra su bloque completo.
   ========================================================================== */

var PROPIEDADES = [
  {
    nombre: "Enjambre - Centro de Negocios",
    categoria: "Comercial",
    etiqueta: "Nuevo",
    tipo: "Oficinas privadas todo incluido",
    precio: "Desde $5,500 mensuales · Precios negociables",
    direccion: "San Fernando 303, Col. La Martinica, León",
    descripcion: "Oficinas privadas de 7 a 28 m² con todos los servicios incluidos. Al rentar eliges si la quieres amueblada o sin amueblar. Gestiona tu oficina desde la nueva App JEGAR con inteligencia artificial: tu asistente agenda citas, confirma a tus clientes por WhatsApp y reserva la sala de juntas por ti. Precios negociables, abiertos a propuestas.",
    incluye: [
      "Luz e internet",
      "Recepción para tus clientes",
      "Limpieza",
      "Cocina y comedor compartidos",
      "Baños compartidos",
      "Sala de juntas",
      "App JEGAR con IA: agenda inteligente para tus citas",
      "Recordatorios y confirmaciones automáticas por WhatsApp a tus clientes",
      "Reserva de sala de juntas desde tu celular",
      "Aviso al instante cuando llega tu cita o tu paquetería",
      "Pagos, recibos y reportes de mantenimiento desde la app"
    ],
    titulo_unidades: "Oficinas disponibles",
    locales: [
      {
        nombre: "Oficina 1",
        detalle: "7.90 m² · Planta baja · $6,000 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-1.jpg"
        ]
      },
      {
        nombre: "Oficina 2",
        detalle: "9.45 m² · Planta baja · $6,500 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-2.jpg"
        ]
      },
      {
        nombre: "Oficina 3",
        detalle: "7.65 m² · Planta baja · Ventana que abre · $5,500 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-3.jpg"
        ]
      },
      {
        nombre: "Oficina 4",
        detalle: "8.25 m² · Planta baja · $6,000 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-4.jpg"
        ]
      },
      {
        nombre: "Oficina 6",
        detalle: "8.40 m² · Planta baja · $6,000 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-6.jpg"
        ]
      },
      {
        nombre: "Oficina 10",
        detalle: "8.20 m² · Planta alta · $6,000 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-10.jpg"
        ]
      },
      {
        nombre: "Oficina 11",
        detalle: "21.30 m² · Planta alta · Ventanal · $13,000 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-11.jpg"
        ]
      },
      {
        nombre: "Oficina 12",
        detalle: "28.50 m² · Planta alta · Ventanal · $16,000 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-12.jpg"
        ]
      },
      {
        nombre: "Oficina 13",
        detalle: "17.30 m² · Planta alta · Ventana que abre · $10,500 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-13.jpg"
        ]
      },
      {
        nombre: "Oficina 15",
        detalle: "23.00 m² · Planta alta · Ventana a la calle · $13,500 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-15.jpg"
        ]
      },
      {
        nombre: "Oficina 16",
        detalle: "21.00 m² · Planta alta · Ventana a la calle · $12,500 mensuales",
        fotos: [
          "img/san-fernando-303-oficina-16.jpg"
        ]
      }
    ],
    fachada: [
      "img/enjambre-fachada.jpg",
      "img/san-fernando-303-oficina-15.jpg",
      "img/san-fernando-303-oficina-11.jpg",
      "img/san-fernando-303-oficina-13.jpg",
      "img/san-fernando-303-plano-planta-baja.jpg",
      "img/san-fernando-303-plano-planta-alta.jpg"
    ]
  },
  {
    nombre: "The Network Society · Business Lounge",
    nombre_jegar_one: "Market Square",
    categoria: "Comercial",
    etiqueta: "Próximamente",
    tipo: "Oficinas privadas y coworking",
    precio: "Preventa para miembros fundadores",
    direccion: "Calle Dos Oriente 103, Col. San Jerónimo, León",
    descripcion: "Club de negocios con oficinas privadas y coworking para brokers y empresarios. Trabaja, recibe a tus clientes y conecta con una comunidad que genera negocios. Lugares limitados. (Imágenes ilustrativas generadas con IA).",
    incluye: ["Oficinas privadas", "Mesa compartida (day pass)", "Sala de juntas", "Business lounge", "Eventos de networking", "Valet parking"],
    fachada: [
      "img/tns-render-3.jpg",
      "img/tns-render-1.jpg",
      "img/tns-render-2.jpg"
    ]
  },
  {
    nombre: "Market Square",
    nombre_jegar_one: "Market Square Bocanegra",
    paginas: ["consultorios"],
    categoria: "Comercial",
    etiqueta: "Nuevo",
    tipo: "Local comercial y consultorios",
    precio: "",
    direccion: "Blvd. González Bocanegra 203, Col. León Moderno, León",
    descripcion: "Un local comercial con frente de cristal a pie de calle y ocho consultorios en la Col. León Moderno. Pregunta por precios y agenda una cita para conocerlos.",
    titulo_unidades: "Espacios disponibles",
    locales: [
      { nombre: "Local 1", detalle: "Planta baja, frente de cristal", fotos: ["img/market-square-bocanegra-fachada.jpg"] },
      { nombre: "Consultorio 2", detalle: "", fotos: [] },
      { nombre: "Consultorio 3", detalle: "", fotos: [] },
      { nombre: "Consultorio 4", detalle: "", fotos: [] },
      { nombre: "Consultorio 5", detalle: "", fotos: [] },
      { nombre: "Consultorio 6", detalle: "", fotos: [] },
      { nombre: "Consultorio 7", detalle: "", fotos: [] },
      { nombre: "Consultorio 8", detalle: "", fotos: [] },
      { nombre: "Consultorio 9", detalle: "", fotos: [] }
    ],
    fachada: ["img/market-square-bocanegra-fachada.jpg"]
  },
  {
    nombre: "Casa Oliva",
    categoria: "Comercial",
    etiqueta: "Próximamente",
    tipo: "Casa para local comercial",
    precio: "",
    direccion: "Blvd. Campestre 1623, León",
    descripcion: "Casa en zona comercial, frente a Costco, para poner tu negocio. Se está terminando de preparar y puedes adecuarla a tu giro. Pregunta por precios y agenda una cita para conocerla.",
    fachada: ["img/casa-oliva-fachada.jpg"]
  },
  {
    nombre: "Urban Center",
    categoria: "Comercial",
    tipo: "Locales comerciales",
    precio: "$15,000 mensuales",
    direccion: "Blvd. Algeciras 1402, Col. Arbide, León",
    fachada: "img/urban-center-fachada.jpg",
    locales: [
      { nombre: "Local 3", detalle: "$15,000 mensuales · Disponibilidad inmediata", fotos: [] }
    ]
  },
  {
    nombre: "Casa Azul",
    categoria: "Comercial",
    etiqueta: "Low cost · Ideal para emprendedores",
    tipo: "",
    precio: "$3,000 mensuales",
    direccion: "Cesáreo Boillot 313, Col. Panorama, León",
    descripcion: "Espacios de 10 m², pensados para emprendedores que van comenzando. Las fotos de la propiedad muestran las áreas comunes.",
    titulo_unidades: "Espacios disponibles",
    locales: [
      {
        nombre: "Consultorio 2",
        detalle: "10 m² · $3,000 mensuales",
        fotos: [
          "img/casa-azul-consultorio-2a.jpg",
          "img/casa-azul-consultorio-2b.jpg"
        ]
      },
      { nombre: "Consultorio 5", detalle: "$3,000 mensuales", fotos: [] }
    ],
    fachada: [
      "img/casa-azul-fachada.jpg",
      "img/casa-azul-patio.jpg",
      "img/casa-azul-sala.jpg",
      "img/casa-azul-pasillo.jpg"
    ]
  },
  {
    nombre: "Ayurveda Consultorios",
    categoria: "Comercial",
    tipo: "Consultorios",
    precio: "Desde $4,000 mensuales",
    direccion: "Puerto de Palos 122, Col. Arbide, León",
    titulo_unidades: "Consultorios disponibles",
    locales: [
      { nombre: "Consultorio A", detalle: "$4,000 mensuales", fotos: [] },
      { nombre: "Consultorio 5", detalle: "$5,000 mensuales", fotos: [] },
      { nombre: "Consultorio 7", detalle: "$5,000 mensuales", fotos: [] },
      { nombre: "Consultorio 8", detalle: "$5,000 mensuales", fotos: [] },
      { nombre: "Consultorio 9", detalle: "$5,000 mensuales", fotos: [] }
    ],
    fachada: [
      "img/ayurveda-fachada.jpg",
      "img/ayurveda-recepcion.jpg",
      "img/ayurveda-consultorio-1.jpg",
      "img/ayurveda-consultorio-2.jpg",
      "img/ayurveda-consultorio-3.jpg",
      "img/ayurveda-consultorio-4.jpg"
    ]
  },
  {
    nombre: "Esquina Arbide",
    categoria: "Comercial",
    tipo: "Consultorios y oficinas",
    precio: "$3,000 mensuales",
    direccion: "Veracruz 703, Col. Arbide, León",
    titulo_unidades: "Espacio disponible",
    locales: [
      {
        nombre: "Consultorio 7",
        detalle: "$3,000 mensuales",
        fotos: [
          "img/esquina-arbide-espacio-7-1.jpg"
        ]
      }
    ],
    fachada: [
      "img/esquina-arbide-fachada.jpg"
    ]
  },
  {
    nombre: "Punto Roca",
    categoria: "Comercial",
    etiqueta: "Próximamente",
    tipo: "Espacio comercial",
    precio: "$10,000 mensuales",
    direccion: "De la Roca 204, Col. Jardines del Moral, León",
    descripcion: "Espacio comercial en la Col. Jardines del Moral. Se está terminando de preparar; agenda una cita para apartarlo.",
    titulo_unidades: "Espacio próximamente disponible",
    locales: [
      { nombre: "Espacio 3", detalle: "$10,000 mensuales · Próximamente", fotos: [] }
    ],
    fachada: ["img/punto-roca-fachada.jpg"]
  },
  {
    nombre: "Lofts Arts",
    categoria: "Habitacional",
    tipo: "Mini lofts amueblados",
    precio: "Desde $4,000 mensuales",
    direccion: "Juan Bautista La Salle 509, Col. Panorama, León",
    descripcion: "Mini lofts amueblados con servicios incluidos.",
    incluye: [
      "Amueblados",
      "Baño propio",
      "Cocineta",
      "Limpieza dos veces por semana",
      "Área de lavado"
    ],
    titulo_unidades: "Lofts disponibles",
    locales: [
      {
        nombre: "Loft A",
        detalle: "Amueblado · $6,000 mensuales",
        fotos: [
          "img/lofts-arts-a-1.jpg",
          "img/lofts-arts-a-2.jpg",
          "img/lofts-arts-a-3.jpg"
        ]
      },
      { nombre: "Loft B", detalle: "Amueblado · $4,500 mensuales", fotos: [] },
      {
        nombre: "Loft C",
        detalle: "Amueblado · $4,000 mensuales",
        fotos: [
          "img/lofts-arts-c-1.jpg",
          "img/lofts-arts-c-2.jpg",
          "img/lofts-arts-c-3.jpg"
        ]
      },
      {
        nombre: "Loft 6",
        detalle: "Amueblado · $7,000 mensuales",
        fotos: [
          "img/lofts-arts-6-1.jpg",
          "img/lofts-arts-6-2.jpg",
          "img/lofts-arts-6-3.jpg",
          "img/lofts-arts-6-4.jpg"
        ]
      },
      {
        nombre: "Loft 8",
        detalle: "Amueblado · $6,000 mensuales",
        fotos: [
          "img/lofts-arts-8-1.jpg",
          "img/lofts-arts-8-2.jpg",
          "img/lofts-arts-8-3.jpg",
          "img/lofts-arts-8-4.jpg"
        ]
      },
      { nombre: "Loft 12", detalle: "Amueblado · $6,300 mensuales", fotos: [] }
    ],
    fachada: ["img/lofts-arts-fachada.jpg"]
  },
  {
    nombre: "Casa México 205",
    categoria: "Habitacional",
    tipo: "Habitaciones",
    precio: "$3,000 mensuales",
    direccion: "Av. México 205, Col. La Moderna, León",
    descripcion: "Ubicada enfrente del IMSS T1. Agenda una cita para conocer más detalles.",
    titulo_unidades: "Habitación disponible",
    locales: [
      { nombre: "Habitación 12", detalle: "Baño compartido · $3,000 mensuales · Disponible a partir del 16 de diciembre", fotos: [] }
    ],
    fachada: [
      "img/casa-mexico-205-fachada.jpg",
      "img/casa-mexico-205-1.jpg",
      "img/casa-mexico-205-2.jpg",
      "img/casa-mexico-205-3.jpg",
      "img/casa-mexico-205-4.jpg"
    ]
  },
  {
    nombre: "La Salle 207",
    categoria: "Habitacional",
    tipo: "Habitaciones",
    precio: "$3,500 mensuales",
    direccion: "Juan Bautista La Salle 207, Col. Panorama, León",
    descripcion: "Habitación disponible de inmediato en la Col. Panorama. Agenda una cita para conocerla.",
    titulo_unidades: "Habitación disponible",
    locales: [
      { nombre: "Habitación 6", detalle: "$3,500 mensuales", fotos: [] }
    ],
    fachada: ["img/salle-207-fachada.jpg"]
  },
  {
    nombre: "Suecia 112",
    categoria: "Habitacional",
    tipo: "Habitaciones",
    precio: "Desde $4,000 mensuales",
    direccion: "Suecia 112, Col. Paraísos, León",
    descripcion: "Habitaciones disponibles de inmediato en la Col. Paraísos. Agenda una cita para conocerlas.",
    titulo_unidades: "Habitaciones disponibles",
    locales: [
      { nombre: "Habitación 3", detalle: "$4,440 mensuales", fotos: [] },
      { nombre: "Habitación 5", detalle: "$4,000 mensuales", fotos: [] }
    ],
    fachada: ["img/suecia-112-fachada.jpg"]
  },
  {
    nombre: "Panorama 321",
    categoria: "Habitacional",
    tipo: "Habitaciones",
    precio: "$3,000 mensuales",
    direccion: "Av. Panorama 321, Col. Panorama, León",
    descripcion: "Habitaciones en la Col. Panorama. Agenda una cita para conocerlas.",
    titulo_unidades: "Habitaciones disponibles",
    locales: [
      {
        nombre: "Habitación 2",
        detalle: "$3,000 mensuales",
        fotos: [
          "img/panorama-321-hab-2-1.jpg",
          "img/panorama-321-hab-2-2.jpg"
        ]
      },
      { nombre: "Habitación 3", detalle: "$3,000 mensuales", fotos: [] }
    ],
    fachada: ["img/avenida-panorama-fachada.jpg"]
  },
  {
    nombre: "Insurgentes 1904",
    categoria: "Habitacional",
    tipo: "Habitaciones",
    precio: "Desde $2,750 mensuales",
    direccion: "Blvd. Insurgentes 1904, Col. Panorama, León",
    descripcion: "Habitaciones disponibles de inmediato en la Col. Panorama, con baño propio o compartido. Agenda una cita para conocerlas.",
    titulo_unidades: "Habitaciones disponibles",
    locales: [
      { nombre: "Habitación 1", detalle: "Dos camas · Baño compartido · $4,000 mensuales", fotos: ["img/insurgentes-1904-hab-1-1.jpg", "img/insurgentes-1904-hab-1-2.jpg", "img/insurgentes-1904-hab-1-3.jpg"] },
      { nombre: "Habitación 2", detalle: "Baño compartido · $2,750 mensuales", fotos: ["img/insurgentes-1904-hab-2-1.jpg", "img/insurgentes-1904-hab-2-2.jpg"] },
      { nombre: "Habitación 3", detalle: "Baño propio · $4,000 mensuales", fotos: ["img/insurgentes-1904-hab-3-1.jpg", "img/insurgentes-1904-hab-3-2.jpg", "img/insurgentes-1904-hab-3-3.jpg", "img/insurgentes-1904-hab-3-4.jpg"] },
      { nombre: "Habitación 4", detalle: "Baño compartido · $2,750 mensuales", fotos: ["img/insurgentes-1904-hab-4-1.jpg"] },
      { nombre: "Habitación 5", detalle: "Baño compartido · $2,750 mensuales", fotos: ["img/insurgentes-1904-hab-5-1.jpg"] }
    ],
    fachada: ["img/punto-panorama-fachada.jpg"]
  }
];


var PORTAFOLIO = [
  {
    nombre: "Enjambre - Centro de Negocios",
    etiqueta: "Nuevo",
    categoria: "Comercial",
    direccion: "San Fernando 303, Col. La Martinica, León",
    foto: "img/enjambre-fachada.jpg"
  },
  {
    nombre: "The Network Society · Business Lounge",
    etiqueta: "Próximamente",
    categoria: "Comercial",
    direccion: "Calle Dos Oriente 103, Col. San Jerónimo, León",
    foto: "img/tns-render-3.jpg"
  },
  {
    nombre: "Market Square",
    etiqueta: "Nuevo",
    categoria: "Comercial",
    direccion: "Blvd. González Bocanegra 203, Col. León Moderno, León",
    foto: "img/market-square-bocanegra-fachada.jpg"
  },
  {
    nombre: "Casa Oliva",
    etiqueta: "Próximamente",
    categoria: "Comercial",
    direccion: "Blvd. Campestre 1623, León",
    foto: "img/casa-oliva-fachada.jpg"
  },
  {
    nombre: "Lofts Arts",
    categoria: "Habitacional",
    direccion: "Juan Bautista La Salle 509, Col. Panorama, León",
    foto: "img/lofts-arts-fachada.jpg"
  },
  {
    nombre: "Sananda Centro Holístico",
    categoria: "Comercial",
    direccion: "Juan Bautista La Salle 603, Col. Panorama, León",
    foto: "img/sananda-fachada.jpg"
  },
  {
    nombre: "Panorama 321",
    categoria: "Habitacional",
    direccion: "Av. Panorama 321, Col. Panorama, León",
    foto: "img/avenida-panorama-fachada.jpg"
  },
  {
    nombre: "Boillot 129",
    categoria: "Habitacional",
    direccion: "Cesáreo Boillot 129, Col. Panorama, León",
    foto: "img/boillot-129-fachada.jpg"
  },
  {
    nombre: "Arquitectos 208",
    categoria: "Comercial",
    direccion: "Arquitectos 208, Col. Panorama, León",
    foto: "img/arquitectos-208-fachada.jpg"
  },
  {
    nombre: "Casa Azul",
    categoria: "Comercial",
    direccion: "Cesáreo Boillot 313, Col. Panorama, León",
    foto: "img/casa-azul-fachada.jpg"
  },
  {
    nombre: "Inmensamente Wellness Center",
    categoria: "Comercial",
    direccion: "Cesáreo Boillot 302, Col. Panorama, León",
    foto: "img/inmensamente-fachada.jpg"
  },
  {
    nombre: "La Salle 207",
    categoria: "Habitacional",
    direccion: "Juan Bautista La Salle 207, Col. Panorama, León",
    foto: "img/salle-207-fachada.jpg"
  },
  {
    nombre: "Casa Nativa",
    categoria: "Comercial",
    direccion: "Valle del Mezquital 202, Col. Valle del Campestre, León",
    foto: "img/casa-nativa-fachada.jpg"
  },
  {
    nombre: "Punto Roca",
    categoria: "Comercial",
    direccion: "De la Roca 204, Col. Jardines del Moral, León",
    foto: "img/punto-roca-fachada.jpg"
  },
  {
    nombre: "Casa Kelly",
    categoria: "Comercial",
    direccion: "San Javier 214, Col. La Martinica, León",
    foto: "img/casa-kelly-fachada-2.jpg"
  },
  {
    nombre: "Esquina Andrade",
    categoria: "Comercial",
    direccion: "Madrid 401, Col. Andrade, León",
    foto: "img/esquina-andrade-fachada.jpg"
  },
  {
    nombre: "Coahuila 705",
    categoria: "Comercial",
    direccion: "Coahuila 705, Col. Arbide, León",
    foto: "img/lofts-arbide-fachada.jpg"
  },
  {
    nombre: "Esquina Arbide",
    categoria: "Comercial",
    direccion: "Veracruz 703, Col. Arbide, León",
    foto: "img/esquina-arbide-fachada.jpg"
  },
  {
    nombre: "Suecia 112",
    categoria: "Habitacional",
    direccion: "Suecia 112, Col. Paraísos, León",
    foto: "img/suecia-112-fachada.jpg"
  },
  {
    nombre: "Paraísos 115",
    categoria: "Habitacional",
    direccion: "Dr. Rodolfo González Hurtado 115, Col. Paraísos, León",
    foto: ""
  },
  {
    nombre: "Catemaco 509",
    categoria: "Habitacional",
    direccion: "Lago de Catemaco 509, Col. Lomas de la Trinidad, León",
    foto: "img/catemaco-509-1.jpg"
  },
  {
    nombre: "Atelier Monteleón",
    categoria: "Comercial",
    direccion: "5 de Febrero 309, Zona Centro, León",
    foto: "img/atelier-monteleon-1.jpg"
  },
  {
    nombre: "Downtown León",
    categoria: "Habitacional",
    direccion: "Justo Sierra 509, Zona Centro, León",
    foto: "img/downtown-leon-fachada.jpg"
  },
  {
    nombre: "Casa México 205",
    categoria: "Habitacional",
    direccion: "Av. México 205, Col. La Moderna, León",
    foto: "img/casa-mexico-205-fachada.jpg"
  },
  {
    nombre: "Punto Panorama",
    categoria: "Comercial",
    direccion: "Blvd. Insurgentes 1904, Col. Panorama, León",
    foto: "img/punto-panorama-fachada.jpg"
  },
  {
    nombre: "Urban Center",
    categoria: "Comercial",
    direccion: "Blvd. Algeciras 1402, Col. Arbide, León",
    foto: "img/urban-center-fachada.jpg"
  },
  {
    nombre: "Casa Magnolia",
    categoria: "Habitacional",
    direccion: "Pedro Moreno 243A, Zona Centro, León",
    foto: "img/casa-magnolia-general-1.jpg"
  },
  {
    nombre: "Pulse Business Center",
    categoria: "Comercial",
    direccion: "Av. San Sebastián 530, Col. La Martinica, León",
    foto: "img/pulse-business-center-fachada.jpg"
  },
  {
    nombre: "Casa Dos Once",
    categoria: "Comercial",
    direccion: "Calzada de los Héroes 211, Zona Centro, León",
    foto: "img/casa-dos-once-pasillo.jpg"
  },
  {
    nombre: "Ayurveda Consultorios",
    categoria: "Comercial",
    direccion: "Puerto de Palos 122, Col. Arbide, León",
    foto: "img/ayurveda-fachada.jpg"
  }
];


/* ==========================================================================
TERRAZAS PARA EVENTOS
Terraza Magnolia y Terraza Mural se movieron a Planet Events
(planeteventsleon.com). Con la lista vacía, la sección de terrazas
no aparece en grupojegar.com.
========================================================================== */

var TERRAZAS = [];
