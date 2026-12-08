/* ============================================================
   LILO CELIS IMPORTACIONES — Catálogo de productos
   ------------------------------------------------------------
   EDITA AQUÍ los datos de cada producto:
   - id          : identificador único (no repetir)
   - nombre      : nombre comercial
   - categoria   : "juguetes" | "hogar" | "cocina" | "juegos" | "movilidad"
   - imagen      : ruta de la foto dentro del proyecto
   - precio      : texto visible (ej. "$ 65.000"); null = "por consultar"
   - alt         : texto alternativo descriptivo (SEO/accesibilidad)
   - descripcion : copia breve de marketing
   - tags        : etiquetas de estilo
   - disponible  : estado inicial true (Disponible) / false (Agotado)
   - nuevo       : true muestra el chip "🆕 Nuevo" en la ficha

   NOTA: los cambios de disponibilidad hechos desde el panel de
   administración (#admin) se guardan en LocalStorage del navegador
   y tienen prioridad sobre este archivo. Usa el panel →
   «Restaurar stock original» para volver a este estado.
   ============================================================ */

window.LILO_PRODUCTOS = [
  /* ---------------- Juguetes ---------------- */
  {
    id: "p01",
    nombre: "Lápiz de impresión 3D",
    categoria: "juguetes",
    imagen: "images/lapiz-impresion-3d.jpg",
    precio: "$ 65.000",
    alt: "Lápiz de impresión 3D recargable con filamentos de colores para crear figuras",
    descripcion: "¡Dibuja en el aire y crea tus propias figuras 3D! Recargable, fácil de usar e incluye filamentos de colores para dar rienda suelta a la imaginación.",
    tags: ["creativo", "tecnología", "regalo"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p02",
    nombre: "Moto eléctrica infantil estilo Harley",
    categoria: "juguetes",
    imagen: "images/moto-electrica-infantil.jpg",
    precio: "$ 350.000",
    alt: "Moto eléctrica para niños estilo Harley con luces y sonido, batería recargable",
    descripcion: "Aventura sobre ruedas para los más pequeños: luces, sonido y batería recargable. Un regalo que no van a olvidar.",
    tags: ["exterior", "eléctrico", "niños"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p03",
    nombre: "Casa de muñecas Dream Villa",
    categoria: "juguetes",
    imagen: "images/casa-munecas-dream-villa.jpg",
    precio: "$ 170.000",
    alt: "Casa de muñecas de varios pisos con muebles, piscina y accesorios en tonos rosados",
    descripcion: "El hogar de ensueño hecho realidad: múltiples habitaciones, muebles y accesorios para horas de juego e imaginación.",
    tags: ["muñecas", "imaginación", "set completo"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p04",
    nombre: "Megáfono de burbujas sonoro",
    categoria: "juguetes",
    imagen: "images/megafono-burbujas-sonoro.jpg",
    precio: "$ 80.000",
    alt: "Megáfono juguete que lanza burbujas con luces y sonido",
    descripcion: "¡Diversión a lo grande! Lanza cientos de burbujas con luces y sonido. Perfecto para el parque y las fiestas.",
    tags: ["aire libre", "luces", "diversión"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p05",
    nombre: "Cámara infantil con impresora",
    categoria: "juguetes",
    imagen: "images/camara-infantil-impresora.jpg",
    precio: "$ 95.000",
    alt: "Cámara digital infantil rosa con forma de gato e impresora instantánea de fotos",
    descripcion: "Captura e imprime tus mejores momentos al instante. Diseño tierno, resistente y súper fácil de usar para pequeñas fotógrafas.",
    tags: ["fotografía", "impresión", "regalo"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p06",
    nombre: "Casa Dream Castle para armar",
    categoria: "juguetes",
    imagen: "images/casa-dream-castle.jpg",
    precio: "$ 80.000",
    alt: "Castillo de juguete desarmable de dos pisos con muñeca y mascotas incluidas",
    descripcion: "Construye tu propio castillo de ensueño. Set con muñeca, mascotas y accesorios para jugar, armar y decorar.",
    tags: ["construcción", "muñecas", "creatividad"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p07",
    nombre: "Perro robot inteligente RC",
    categoria: "juguetes",
    imagen: "images/perro-robot-inteligente.jpg",
    precio: "$ 220.000",
    alt: "Perro robot de control remoto con luces LED, cámara y efectos",
    descripcion: "Tu nueva mascota tecnológica: se mueve, obedece comandos, tiene luces y trucos. Diversión e interacción garantizadas.",
    tags: ["robots", "tecnología", "interactivo"],
    nuevo: true,
    disponible: true
  },
  /* ---------------- Hogar & Organización ---------------- */
  {
    id: "p08",
    nombre: "Mesita de noche redonda 3 niveles",
    categoria: "hogar",
    imagen: "images/mesita-noche-redonda.jpg",
    precio: "$ 220.000",
    alt: "Mesita de noche organizadora redonda de tres niveles con detalles en madera",
    descripcion: "Ordena tu espacio con estilo. Tres niveles para tener todo a la mano, ideal para el cuarto o la sala.",
    tags: ["muebles", "organización", "decoración"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p09",
    nombre: "Organizador 2 cajones",
    categoria: "hogar",
    imagen: "images/organizador-2-cajones.jpg",
    precio: "$ 150.000",
    alt: "Mueble organizador compacto de dos cajones con estructura y superficie de madera",
    descripcion: "Compacto y funcional: perfecto para espacios pequeños. Mantiene todo en su lugar sin sacrificar estilo.",
    tags: ["minimalista", "almacenamiento", "hogar"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p10",
    nombre: "Organizador vertical 5 cajones",
    categoria: "hogar",
    imagen: "images/organizador-5-cajones.jpg",
    precio: "$ 295.000",
    alt: "Mueble organizador vertical de cinco niveles con cajones de tela y acabado en madera",
    descripcion: "Maximiza tu almacenamiento hacia arriba. Cinco cajones resistentes para ropa, zapatos o lo que necesites ordenar.",
    tags: ["almacenamiento", "vertical", "dormitorio"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p11",
    nombre: "Organizador vertical 4 cajones",
    categoria: "hogar",
    imagen: "images/organizador-vertical-4-cajones.jpg",
    precio: "$ 195.000",
    alt: "Torre organizadora delgada de cuatro cajones con diseño moderno",
    descripcion: "Delgado, moderno y práctico. Guarda ropa o documentos ocupando un mínimo de espacio.",
    tags: ["oficina", "orden", "moderno"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p12",
    nombre: "Cómoda ancha 5 cajones",
    categoria: "hogar",
    imagen: "images/comoda-5-cajones.jpg",
    precio: "$ 320.000",
    alt: "Cómoda baja y ancha con cinco cajones de tela y superficie de madera clara",
    descripcion: "Amplio almacenamiento con diseño moderno y estable. La aliada perfecta para tener tu habitación impecable.",
    tags: ["espacioso", "dormitorio", "estable"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p13",
    nombre: "Organizador de maquillaje giratorio 360°",
    categoria: "hogar",
    imagen: "images/organizador-maquillaje-giratorio.jpg",
    precio: "$ 55.000",
    alt: "Organizador cilíndrico de cosméticos con rotación de 360 grados y tapa transparente",
    descripcion: "Tu vanidad, organizada y siempre a la mano. Gira 360° y protege tus brochas y maquillaje con su tapa.",
    tags: ["belleza", "vanidad", "360°"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p14",
    nombre: "Organizador mixto repisas y cajones",
    categoria: "hogar",
    imagen: "images/organizador-mixto-repisas.jpg",
    precio: "$ 235.000",
    alt: "Mueble combinado con repisas abiertas y tres cajones de tela",
    descripcion: "Lo mejor de dos mundos: exhibe lo que amas en sus repisas y esconde el desorden en sus cajones.",
    tags: ["mixto", "funcional", "decoración"],
    nuevo: true,
    disponible: true
  },
  /* ---------------- Cocina & Bienestar ---------------- */
  {
    id: "p15",
    nombre: "Termo de acero 1000 ml",
    categoria: "cocina",
    imagen: "images/termo-acero-1000ml.jpg",
    precio: "$ 55.000",
    alt: "Termo de acero inoxidable de un litro con tapa hermética y estuche",
    descripcion: "Mantén tus bebidas frías o calientes por más tiempo. Un litro de capacidad, tapa hermética y estuche incluido.",
    tags: ["acero", "viaje", "1000ml"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p16",
    nombre: "Cafetera prensa francesa",
    categoria: "cocina",
    imagen: "images/cafetera-prensa-francesa.jpg",
    precio: "$ 45.000",
    alt: "Cafetera de prensa francesa de vidrio con filtro de acero inoxidable",
    descripcion: "Prepara café como un barista, sin electricidad. Vidrio de calidad y filtro de acero para el mejor sabor.",
    tags: ["café", "manual", "sin energía"],
    nuevo: true,
    disponible: true
  },
  /* ---------------- Juegos ---------------- */
  {
    id: "p17",
    nombre: "Mesa de billar familiar",
    categoria: "juegos",
    imagen: "images/mesa-billar-familiar.jpg",
    precio: "$ 195.000",
    alt: "Mesa de billar tamaño familiar de madera con paño verde para jugar en casa",
    descripcion: "Tardes de juego garantizadas para toda la familia. Tamaño compacto, se instala fácil y trae todo para empezar.",
    tags: ["familia", "madera", "entretenimiento"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p18",
    nombre: "Mesa de billar madera premium",
    categoria: "juegos",
    imagen: "images/mesa-billar-madera.jpg",
    precio: "$ 195.000",
    alt: "Mesa de billar de madera robusta con bolas y tacos listos para jugar",
    descripcion: "Un clásico que nunca pasa de moda. Acabado en madera y accesorios incluidos para partidas emocionantes.",
    tags: ["clásico", "premium", "recreación"],
    nuevo: true,
    disponible: true
  },
  /* ---------------- Movilidad ---------------- */
  {
    id: "p19",
    nombre: "Monopatín eléctrico plegable",
    categoria: "movilidad",
    imagen: "images/monopatin-electrico-plegable.jpg",
    precio: "$ 750.000",
    alt: "Monopatín eléctrico plegable con luces LED y batería de larga duración",
    descripcion: "Muévete con estilo: plegable, con luces LED y batería de larga duración. Tu ciudad, sin tráfico y sin esfuerzo.",
    tags: ["eléctrico", "plegable", "urbano"],
    nuevo: true,
    disponible: true
  },

  /* ============================================================
     NOVEDADES Fotos_GC5 — Lilo Celis Home (agregadas)
     Categorías nuevas: electrodomesticos, belleza, deporte
     ============================================================ */
  {
    id: "p20",
    nombre: "Hervidora eléctrica plegable",
    categoria: "electrodomesticos",
    imagen: "images/hervidora-electrica-plegable.jpg",
    precio: "$ 40.000",
    alt: "Hervidora de agua eléctrica plegable de silicona con iluminación interna",
    descripcion: "¡Hierve agua en minutos y guárdala plegada! Compacta e ideal para viajes, oficina o el rincón del café.",
    tags: ["portátil", "viaje", "práctico"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p21",
    nombre: "Set de utensilios de cocina rosa",
    categoria: "cocina",
    imagen: "images/set-utensilios-cocina-rosa.jpg",
    precio: "$ 75.000",
    alt: "Conjunto de utensilios de cocina de silicona rosa con mango de madera y organizador",
    descripcion: "Renueva tu cocina con este set de silicona resistente al calor y mangos de madera. El toque de color que le faltaba a tus recetas.",
    tags: ["silicona", "madera", "colorido"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p22",
    nombre: "Taza mezcladora eléctrica",
    categoria: "electrodomesticos",
    imagen: "images/taza-mezcladora-electrica.jpg",
    precio: "$ 48.000",
    alt: "Taza con mecanismo de mezclado automático y carga USB",
    descripcion: "Olvídate de la cuchara: mezcla tu café o proteína automáticamente con un botón. Recargable por USB.",
    tags: ["automática", "café", "USB"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p23",
    nombre: "Set de cuchillos mármol negro",
    categoria: "cocina",
    imagen: "images/set-cuchillos-marmol-negro.jpg",
    precio: "$ 85.000",
    alt: "Juego de cuchillos con mangos efecto mármol negro y dorado sobre base giratoria",
    descripcion: "Corte preciso con estilo de lujo. Incluye base giratoria 360° que ahorra espacio y luce en tu cocina.",
    tags: ["elegante", "afilado", "giratorio"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p24",
    nombre: "Mini lavadora de brochas",
    categoria: "belleza",
    imagen: "images/mini-lavadora-brochas-maquillaje.jpg",
    precio: "$ 35.000",
    alt: "Dispositivo portátil rosa para lavar brochas de maquillaje y esponjas",
    descripcion: "¡Limpia tus brochas sin esfuerzo! Esta mini lavadora portátil mantiene tus herramientas de belleza impecables.",
    tags: ["skincare", "limpieza", "portátil"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p25",
    nombre: "Set de cocina completo multicolor",
    categoria: "cocina",
    imagen: "images/set-cocina-completo-multicolor.jpg",
    precio: null,
    alt: "Tres sets completos de utensilios y cuchillos de cocina en colores rosa, negro y gris",
    descripcion: "Equipa tu cocina desde cero. Elige entre rosa, negro o gris para un look moderno y funcional.",
    tags: ["completo", "variedad", "moderno"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p26",
    nombre: "Carrito organizador de vegetales",
    categoria: "hogar",
    imagen: "images/carrito-organizador-vegetales.jpg",
    precio: "$ 150.000",
    alt: "Carro de almacenamiento de tres niveles con ruedas lleno de verduras y botellas",
    descripcion: "Organiza frutas, verduras o lo que necesites. Sus 3 niveles y ruedas lo hacen súper versátil para cualquier rincón.",
    tags: ["organización", "movible", "3 niveles"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p27",
    nombre: "Licuadora multifuncional 1000W",
    categoria: "electrodomesticos",
    imagen: "images/licuadora-multifuncional-1000w.jpg",
    precio: "$ 125.000",
    alt: "Licuadora plateada de 1000W procesando frutas junto a un vaso de batido",
    descripcion: "Potencia de 1000W para tus smoothies favoritos, con función 2 en 1 y vaso procesador incluido.",
    tags: ["potente", "saludable", "2 en 1"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p28",
    nombre: "Clóset armario organizador",
    categoria: "hogar",
    imagen: "images/closet-armario-organizador.jpg",
    precio: "$ 110.000",
    alt: "Armario de tela negro de cuatro cuerpos con estantes, barra y zapatos organizados",
    descripcion: "¿Falta espacio? Este clóset te da múltiples estantes y barra para colgar. ¡Adiós desorden!",
    tags: ["armario", "ropa", "almacenamiento"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p29",
    nombre: "Set de cuchillos acero negro",
    categoria: "cocina",
    imagen: "images/set-cuchillos-acero-negro.jpg",
    precio: "$ 60.000",
    alt: "Juego de cuchillos con filos dentados negros y mangos ergonómicos sobre tabla de madera",
    descripcion: "Corte de alta precisión con estilo mate. Set de piezas en acero inoxidable súper resistente.",
    tags: ["afilado", "duradero", "chef"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p30",
    nombre: "Organizador de baño 4 niveles",
    categoria: "hogar",
    imagen: "images/organizador-bano-4-niveles.jpg",
    precio: "$ 160.000",
    alt: "Torre estrecha blanca de almacenamiento con cuatro cajones transparentes para el baño",
    descripcion: "Aprovecha cada centímetro del baño con este diseño compacto de 4 niveles y puertas transparentes.",
    tags: ["baño", "vertical", "estético"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p31",
    nombre: "Mini lavadora portátil USB",
    categoria: "electrodomesticos",
    imagen: "images/mini-lavadora-portatil-usb.jpg",
    precio: "$ 56.000",
    alt: "Pequeña lavadora de escritorio violeta que lava prendas delicadas por turbulencia",
    descripcion: "Lava tu ropa interior y delicados sin salir de casa. Compacta, recargable por USB y súper práctica.",
    tags: ["lavandería", "viaje", "delicados"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p32",
    nombre: "Plantillas taloneras de aumento",
    categoria: "belleza",
    imagen: "images/plantillas-talonera-aumento.jpg",
    precio: "$ 28.000",
    alt: "Par de plantillas de silicona traslúcida para aumentar la estatura en el calzado",
    descripcion: "Gana unos centímetros al instante. Silicona suave y transpirable para usar con cualquier zapato.",
    tags: ["confort", "estética", "calzado"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p33",
    nombre: "Almohada ortopédica de gel",
    categoria: "hogar",
    imagen: "images/almohada-ortopedica-gel.jpg",
    precio: "$ 55.000",
    alt: "Almohada ergonómica de espuma viscoelástica con capa de gel refrescante",
    descripcion: "Duerme como bebé y despierta sin dolor cervical. La capa de gel te mantiene fresco toda la noche.",
    tags: ["descanso", "ergonómico", "salud"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p34",
    nombre: "Torre clasificadora de ropa",
    categoria: "hogar",
    imagen: "images/torre-ropa-sucia-clasificadora.jpg",
    precio: "$ 65.000",
    alt: "Carro clasificador de lavandería con dos cestas para ropa clara y oscura sobre ruedas",
    descripcion: "Separa claros y oscuros fácilmente. Torre con ruedas y bolsas de tela resistentes.",
    tags: ["lavandería", "clasificación", "orden"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p35",
    nombre: "Antena digital TDT HD",
    categoria: "electrodomesticos",
    imagen: "images/antena-digital-tdt-hd.jpg",
    precio: "$ 25.000",
    alt: "Antena digital negra con base circular para televisor",
    descripcion: "Disfruta tus canales favoritos con señal digital HD. Incluye cable de 5 metros.",
    tags: ["tecnología", "entretenimiento", "HD"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p36",
    nombre: "Barra ejercitadora flexible",
    categoria: "deporte",
    imagen: "images/barra-ejercitadora-flexible.jpg",
    precio: "$ 95.000",
    alt: "Barra de ejercicio flexible con mangos de espuma negra y estructura metálica",
    descripcion: "Tonifica brazos y pecho en casa con esta barra resistente y fácil de usar.",
    tags: ["fitness", "ejercicio", "fuerza"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p37",
    nombre: "Muñequera ajustable",
    categoria: "deporte",
    imagen: "images/muniquera-ajustable.jpg",
    precio: "$ 28.000",
    alt: "Muñequera de soporte ajustable negra con detalles naranjas",
    descripcion: "Protege tus muñecas y mejora tu postura con este soporte elástico de ajuste 360°.",
    tags: ["salud", "soporte", "deporte"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p38",
    nombre: "Kit de cuidado para bebé",
    categoria: "belleza",
    imagen: "images/kit-cuidado-bebe.jpg",
    precio: "$ 35.000",
    alt: "Set de aseo para bebé en color rosa dentro de un estuche organizador",
    descripcion: "Todo lo que necesitas para el aseo de tu bebé en un kit práctico y seguro.",
    tags: ["bebés", "cuidado", "maternidad"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p39",
    nombre: "Afeitadora eléctrica VGR",
    categoria: "belleza",
    imagen: "images/afeitadora-electrica-vgr.jpg",
    precio: "$ 95.000",
    alt: "Afeitadora eléctrica rotativa con pantalla digital LED y acabado brillante",
    descripcion: "Consigue un corte preciso y cómodo con esta afeitadora recargable y resistente al agua.",
    tags: ["grooming", "recargable", "impermeable"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p40",
    nombre: "Afeitadora eléctrica 2 en 1",
    categoria: "belleza",
    imagen: "images/afeitadora-electrica-2en1.jpg",
    precio: "$ 46.000",
    alt: "Afeitadora dual rosa para rostro y cuerpo con accesorios incluidos",
    descripcion: "La solución suave para depilar rostro, cuerpo y bikini con estilo.",
    tags: ["depilación", "mujer", "cuidado personal"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p41",
    nombre: "Tabla de pilates multifuncional",
    categoria: "deporte",
    imagen: "images/tabla-pilates-multifuncional.jpg",
    precio: "$ 150.000",
    alt: "Tabla de pilates deslizante rosa con soportes y bandas elásticas",
    descripcion: "Tonifica tu cuerpo y mejora tu postura desde casa con esta tabla plegable y versátil.",
    tags: ["pilates", "yoga", "ejercicio"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p42",
    nombre: "Dispensador esterilizador de cepillos",
    categoria: "hogar",
    imagen: "images/dispensador-esterilizador-cepillos.jpg",
    precio: "$ 28.000",
    alt: "Organizador de pared para cepillos de dientes con luz UV y dispensador de pasta",
    descripcion: "Mantén tus cepillos libres de gérmenes y organiza tu baño con este dispensador inteligente.",
    tags: ["baño", "higiene", "UV"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p43",
    nombre: "Molino eléctrico de especias",
    categoria: "cocina",
    imagen: "images/molino-electrico-especias.jpg",
    precio: "$ 38.000",
    alt: "Molinillo eléctrico vertical de acero para pimienta y especias",
    descripcion: "Dale sabor a tus comidas al instante con este molino recargable y de molienda ajustable.",
    tags: ["gastronomía", "recargable", "cocina moderna"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p44",
    nombre: "Carrito organizador con ruedas",
    categoria: "hogar",
    imagen: "images/carrito-organizador-ruedas.jpg",
    precio: "$ 110.000",
    alt: "Carrito de almacenamiento de tres niveles con ruedas giratorias",
    descripcion: "Gana espacio y orden en cualquier habitación con este carrito resistente de gran capacidad.",
    tags: ["organización", "almacenamiento", "decoración"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p45",
    nombre: "Almohada cojín ergonómico",
    categoria: "hogar",
    imagen: "images/almohada-cojin-ergonomico.jpg",
    precio: "$ 45.000",
    alt: "Almohada ergonómica blanca con forma especial para el cuello",
    descripcion: "Mejora tu postura y duerme como nunca con este cojín que alivia la presión cervical.",
    tags: ["descanso", "confort", "salud"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p46",
    nombre: "Rallador molino multiusos",
    categoria: "cocina",
    imagen: "images/rallador-molino-multiusos.jpg",
    precio: "$ 40.000",
    alt: "Rallador manual de tambor con manivela y recipientes para vegetales",
    descripcion: "Corta, ralla y tritura verduras en segundos con esta herramienta fácil de limpiar.",
    tags: ["utensilios", "vegetales", "práctico"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p47",
    nombre: "Set de 120 marcadores doble punta",
    categoria: "juguetes",
    imagen: "images/set-marcadores-doble-punta.jpg",
    precio: "$ 75.000",
    alt: "Maletín negro con 120 marcadores de colores de doble punta organizados",
    descripcion: "Desata tu creatividad con este set de 120 colores intensos y doble punta. Ideal para arte y estudio.",
    tags: ["arte", "dibujo", "escolar"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p48",
    nombre: "Freidora de aire digital",
    categoria: "electrodomesticos",
    imagen: "images/freidora-aire-digital.jpg",
    precio: "$ 170.000",
    alt: "Freidora de aire con panel digital y cesta llena de papas fritas",
    descripcion: "Cocina saludable y crujiente sin aceite con esta freidora de gran capacidad y panel intuitivo.",
    tags: ["cocina saludable", "tecnología", "XL"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p49",
    nombre: "Lámpara UV LED para uñas",
    categoria: "belleza",
    imagen: "images/lampara-uv-led-unas.jpg",
    precio: "$ 180.000",
    alt: "Lámpara de secado de uñas blanca con display digital y luz violeta",
    descripcion: "Seca tu esmalte semipermanente en minutos con esta lámpara potente y de sensor automático.",
    tags: ["manicure", "uñas", "estética"],
    nuevo: true,
    disponible: true
  }
];
