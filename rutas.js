// Encargos de ASTRO y recorridos del registro del juego. Cada clave identifica
// un objetivo en game.done, incluso si cambia el orden de las rutas.
const workshopMissions = [
  {
    id: "suelo",
    title: "Resina del suelo",
    art: "Centrifugadora de suelo",
    intro:
      "Convierte el suelo de una excavación en espacio para ordenar el taller.",
    steps: [
      [
        "suelo:llenar",
        "Llena dos recipientes pequeños",
        "Imprímelos en la mochila con una resina cada uno. Excava una rampa cerca de la base hasta llenar ambos.",
      ],
      [
        "suelo:procesar",
        "Obtén 8 unidades de resina",
        "Instala la centrifugadora en una plataforma con energía. Vacía los dos recipientes, selecciona resina e inicia el ciclo.",
      ],
      [
        "suelo:orden",
        "Imprime 4 almacenamientos medianos",
        "Gasta 2 resinas por unidad. Separa minerales, metales, combustible y materiales de construcción.",
      ],
    ],
    recipes: [
      "Recipiente pequeño",
      "Centrifugadora de suelo",
      "Almacenamiento mediano",
    ],
  },
  {
    id: "convoy",
    title: "Caravana minera",
    art: "Tractor",
    destination: "Sylva",
    intro:
      "Conecta tu base con una mina y trae una carga completa de laterita.",
    steps: [
      [
        "convoy:vehiculos",
        "Imprime un tractor y un remolque",
        "Funde 3 lateritas y recoge 1 compuesto. Usa la impresora pequeña y conecta los vehículos por sus puertos.",
      ],
      [
        "convoy:carga",
        "Equipa y carga el convoy",
        "Monta un almacenamiento mediano en el remolque. Carga el tractor en la base y lleva un generador pequeño con materia orgánica.",
      ],
      [
        "convoy:viaje",
        "Regresa con 8 lateritas",
        "Marca la entrada de la mina con una baliza. Suaviza los desniveles de la ruta, llena el almacenamiento y vuelve al horno.",
      ],
    ],
    recipes: ["Tractor", "Remolque", "Generador pequeño", "Baliza"],
  },
  {
    id: "reserva",
    title: "Turno de noche",
    art: "Batería mediana",
    destination: "Vesania",
    intro:
      "Mantén una máquina en marcha cuando se ponga el sol y se detenga el viento.",
    steps: [
      [
        "reserva:litio",
        "Consigue 2 unidades de litio y 2 de zinc",
        "Busca litio en las cuevas de Vesania. Funde 2 esfaleritas en tu base para obtener el zinc.",
      ],
      [
        "reserva:red",
        "Carga dos baterías medianas",
        "Conéctalas a la misma red que un panel solar y una turbina. Apaga los consumos hasta llenar ambas reservas.",
      ],
      [
        "reserva:ensayo",
        "Alimenta el horno durante 30 segundos",
        "Aísla el horno y las baterías de la generación. Procesa mineral durante medio minuto y vuelve a conectar la red.",
      ],
    ],
    recipes: [
      "Batería mediana",
      "Panel solar mediano",
      "Turbina eólica mediana",
    ],
  },
  {
    id: "reciclaje",
    title: "Hierro de rescate",
    art: "Trituradora mediana",
    intro:
      "Recupera hierro para tu taller mediante un intercambio de chatarra.",
    steps: [
      [
        "reciclaje:triturar",
        "Reúne 3 unidades de chatarra",
        "Imprime la trituradora mediana con 2 unidades de hierro. Procesa restos pequeños que admita la máquina.",
      ],
      [
        "reciclaje:envio",
        "Solicita 2 hematitas",
        "En la plataforma de comercio, selecciona hematita. Carga las 3 unidades de chatarra y lanza el cohete.",
      ],
      [
        "reciclaje:brazo",
        "Automatiza la entrada del horno",
        "Fabrica un brazo con aluminio y grafito. Usa una hematita como filtro y la otra para probar el traslado al horno. Después, funde también la del filtro.",
      ],
    ],
    recipes: [
      "Trituradora mediana",
      "Plataforma de comercio",
      "Brazo automático",
    ],
  },
  {
    id: "combustible",
    title: "Vuelo con hidrazina",
    art: "Propulsor de hidrazina",
    destination: "Sylva",
    intro:
      "Prepara un propulsor reutilizable y una reserva para tu próxima expedición.",
    steps: [
      [
        "vuelo:gases",
        "Reúne 4 amonios y 2 dosis de hidrógeno",
        "Instala el condensador en Sylva y selecciona hidrógeno. Busca amonio en la superficie o usa la centrifugadora.",
      ],
      [
        "Fuel for Thought",
        "Sintetiza hidrazina",
        "Combina 2 amonios y una dosis de hidrógeno en el laboratorio químico. Revisa la recompensa de «Fuel for Thought» en la pista.",
      ],
      [
        "vuelo:reserva",
        "Carga el propulsor y guarda un repuesto",
        "Repite el ciclo para obtener un segundo recipiente. Conecta el propulsor a la nave, comprueba la carga y reserva combustible para volver.",
      ],
    ],
    recipes: ["Hidrazina", "Propulsor de hidrazina", "Condensador atmosférico"],
  },
  {
    id: "nanocarbono",
    title: "Nanocarbono",
    art: "Nanocarbono",
    destination: "Atrox",
    intro:
      "Fabrica el compuesto que necesitas para «Composite Perfection», uno de los requisitos de la historia de EVA.",
    steps: [
      [
        "nano:acero",
        "Produce acero",
        "Funde hematita y materia orgánica por separado. Lleva el hierro y el carbono al laboratorio y añade argón de Glacio o Vesania.",
      ],
      [
        "nano:titanio",
        "Prepara aleación de titanio",
        "Funde titanita. Combina el titanio con grafeno y una dosis de nitrógeno. En Vesania hay hidrógeno, nitrógeno y argón.",
      ],
      [
        "nano:final",
        "Sintetiza nanocarbono",
        "Recoge helio en Atrox. Combina una dosis con el acero y la aleación de titanio. Confirma «Composite Perfection» en el registro antes de usar el material.",
      ],
    ],
    recipes: ["Acero", "Grafeno", "Aleación de titanio", "Nanocarbono", "RTG"],
  },
  {
    id: "sondas",
    title: "El Errante",
    art: "Escáner de sondas",
    intro:
      "Sigue «Echoes of the Past». Activa el escáner en una ranura auxiliar de la mochila y sigue su señal. Insértalo en la sonda para registrar el hallazgo. Necesitas uno por mundo.",
    steps: [
      [
        "sondas:crear",
        "Fabrica 7 escáneres",
        "Desbloquea el plano y reserva 7 unidades de acero. Puedes imprimir cada escáner al llegar a su destino.",
      ],
      [
        "sondas:Sylva",
        "Sylva · Kepler",
        "Activa el telescopio y comprueba que la señal aparezca en el registro.",
      ],
      [
        "sondas:Desolo",
        "Desolo · New Horizons",
        "Lleva el escáner en tu próxima visita a las minas de wolframita.",
      ],
      [
        "sondas:Calidor",
        "Calidor · Hubble",
        "Localiza el telescopio y marca la ruta de regreso a la nave.",
      ],
      [
        "sondas:Vesania",
        "Vesania · Voyager 2",
        "Vuelve a escanear desde una colina para confirmar el rumbo.",
      ],
      [
        "sondas:Novus",
        "Novus · Mariner X",
        "Aprovecha la visita a la luna para recoger hematita y reponer el acero.",
      ],
      [
        "sondas:Glacio",
        "Glacio · Pioneer I",
        "Localiza la nave y comprueba el registro antes de despegar.",
      ],
      [
        "sondas:Atrox",
        "Atrox · Sputnik",
        "Lleva oxígeno de reserva para cruzar los cañones. Si es la última señal, quédate junto a la sonda.",
      ],
      [
        "sondas:foto",
        "Saluda al Errante",
        "Al activar la última sonda, acércate a la aparición e interactúa para la foto de «When and Where?».",
      ],
    ],
    recipes: ["Escáner de sondas", "Acero"],
  },
];

const habitats = [
  [
    "Sylva",
    "Sylvie",
    "en los bosques",
    "zinc",
    "Bouncevine",
    "Tras la verificación, suministra más energía y activa el rastreador en el registro.",
  ],
  ["Desolo", "Usagi", "en los cráteres", "tungsteno", "Daggeroot"],
  [
    "Calidor",
    "Stilgar",
    "sobre las agujas de roca de las cavernas profundas",
    "cobre",
    "Wheezeweed",
    "Tras verificar a Usagi y Stilgar, entrega 1 chip EXO y reactiva el rastreador.",
  ],
  ["Vesania", "Princess", "en las colinas altas", "litio", "Lashleaf"],
  [
    "Novus",
    "Rogal",
    "dentro de las piedras desmoronables de las cavernas",
    "hierro",
    "Thistlewhip",
    "Tras verificar a Princess y Rogal, entrega 2 chips EXO, añade energía y reactiva el rastreador.",
  ],
  [
    "Glacio",
    "Bestefar",
    "dentro de los bloques de hielo de las cavernas",
    "argón",
    "Popcoral",
  ],
  ["Atrox", "Enoki", "en las plantas Spewflower", "helio", "Spinelily"],
];
const biologyMissions = [
  {
    id: "xenolaboratorio",
    title: "El laboratorio",
    art: "Esfalerita",
    destination: "Sylva",
    intro:
      "Inicia «Bait & Switch» después de poner en marcha el horno. Deja espacio libre cerca de tu base en Sylva.",
    steps: [
      [
        "xeno:objeto",
        "Recoge 3 esfaleritas",
        "Busca depósitos en las cuevas de Sylva. Reclama el objeto extraño en la pista de aterrizaje.",
      ],
      [
        "xeno:lab",
        "Despliega el laboratorio de xenobiología",
        "Activa el objeto en terreno despejado, lejos de la pista. Recupera el oxigenador de los restos e instálalo en el laboratorio.",
      ],
      [
        "xeno:registro",
        "Lee el registro de datos",
        "Conecta un cable al puerto funcional y suministra energía. Abre la entrada sobre los galastrópodos para empezar la búsqueda de Sylvie.",
      ],
    ],
    recipes: ["Generador pequeño", "Recipiente pequeño"],
  },
  ...habitats.map(([destination, name, location, material, seed, upgrade]) => {
    const [, ability, food] = fauna.find(([n]) => n === name);
    return {
      id: "xeno-" + name,
      title: name,
      art: destination,
      destination,
      intro: `${ability}. Alimenta a ${name} con su semilla mutante favorita (${food}) para mantener el efecto durante 30 minutos.`,
      steps: [
        [
          name + ":conchas",
          "Escanea 5 conchas",
          `Busca las conchas de ${name} ${location} de ${destination}. Reclama el terrario vacío al completar el escaneo.`,
        ],
        [
          name + ":habitat",
          "Prepara el terrario",
          `Entrega suelo de un recipiente pequeño, ${material} y una semilla de ${seed}. Acopla la bocina pequeña al terrario terminado.`,
        ],
        [
          name,
          "Gánate la confianza de " + name,
          "Toca la bocina y reproduce los gestos que pide la criatura. Cuando se acerque, recógela con el terrario. Este paso actualiza la Guía de campo.",
        ],
        [
          name + ":verificar",
          "Verifica el hallazgo en Sylva",
          "Coloca el terrario en la entrada del laboratorio para su análisis. " +
            (upgrade ||
              "Comprueba que se complete la verificación en el registro."),
        ],
      ],
      recipes: ["Recipiente pequeño", "Bocina pequeña"],
    };
  }),
  {
    id: "coro",
    title: "Coro estelar",
    art: "RTG",
    destination: "Sylva",
    intro:
      "Reúne a los siete compañeros en el laboratorio para cerrar la historia de la doctora Iness.",
    steps: [
      [
        "coro:abrir",
        "Abre la matriz sónica",
        "Comprueba las siete verificaciones en el registro del juego. Usa el terminal del laboratorio para abrir la compuerta.",
      ],
      [
        "coro:transmitir",
        "Instala los 7 terrarios",
        "Coloca un compañero en cada ranura de la matriz y espera la transmisión de «All Together Now».",
      ],
      [
        "coro:final",
        "Consulta «Final Entry»",
        "Lee el nuevo mensaje de la doctora en el registro del laboratorio antes de retirar a tus compañeros.",
      ],
    ],
  },
];

const railwayMissions = [
  {
    id: "tren-glacio",
    title: "Carga polar",
    art: "Postes ferroviarios",
    destination: "Glacio",
    intro:
      "Tras «Talking Tungsten», reúne 3 malaquitas y reclama la pieza peculiar de «Digging Deeper». Prepara el primer depósito ferroviario.",
    steps: [
      [
        "tren:hielo",
        "Despliega el depósito en Glacio",
        "Activa la pieza en la superficie. Monta 2 turbinas eólicas medianas, entrega 1 chip EXO y solicita apoyo desde el registro.",
      ],
      [
        "tren:via",
        "Conecta la vía a un pilón",
        "Coloca una locomotora en el depósito e imprime un paquete de postes. Actualiza la brújula en el terminal y extiende la vía hasta un pilón señalado.",
      ],
      [
        "tren:modulos",
        "Entrega 10 módulos de carga",
        "Busca los módulos cerca de los pilones de la superficie y llévalos al receptáculo del depósito.",
      ],
      [
        "tren:argon",
        "Entrega 20 unidades de argón congelado",
        "Busca las formaciones sólidas en las cavernas profundas. Confirma el envío en el terminal y recoge el dispositivo para Calidor.",
      ],
    ],
    recipes: [
      "Turbina eólica mediana",
      "Locomotora",
      "Postes ferroviarios",
      "Vagón ferroviario",
    ],
  },
  {
    id: "tren-calidor",
    title: "Reliquias del desierto",
    art: "Panel solar mediano",
    destination: "Calidor",
    intro:
      "Usa el dispositivo de «Rubberstamp» para instalar el segundo depósito y explorar el subsuelo de Calidor.",
    steps: [
      [
        "tren:desierto",
        "Restablece el depósito de Calidor",
        "Instala 2 paneles solares medianos y entrega 2 chips EXO. Actualiza la brújula y conecta la vía a un pilón de las cavernas.",
      ],
      [
        "tren:reliquias",
        "Recupera 10 artefactos",
        "Explora junto a los pilones subterráneos. Devuelve los artefactos al depósito y verifica el contador de «Just The Facts».",
      ],
      [
        "tren:obelisco",
        "Entrega 10 fragmentos de obelisco",
        "Localiza los obeliscos de las cavernas profundas y completa «They Belong In a Museum». Confirma las entregas en el registro.",
      ],
      [
        "tren:cole",
        "Recupera a C.O.L.E.",
        "Entrega 1 chip EXO, 1 aleación de aluminio, 1 carburo de tungsteno y 1 cobre en el depósito de Calidor o Glacio. Consulta el informe científico y recoge el dispositivo para Sylva.",
      ],
    ],
    recipes: [
      "Panel solar mediano",
      "Postes ferroviarios",
      "Aleación de aluminio",
      "Carburo de tungsteno",
    ],
  },
  {
    id: "tren-sylva",
    title: "Última estación",
    art: "Astronio",
    destination: "Sylva",
    intro:
      "Vuelve a Sylva con el dispositivo de «Discovery Train». Traza una vía desde la superficie hasta las capas cercanas al núcleo.",
    steps: [
      [
        "tren:bosque",
        "Activa el depósito de Sylva",
        "Instala una turbina mediana y un panel solar mediano. Entrega 3 chips EXO y pide apoyo desde el registro.",
      ],
      [
        "tren:hongos",
        "Transporta 10 hongos misteriosos",
        "Busca los hongos grandes en las cavernas profundas y devuélvelos al depósito para «Mystery Shrooms».",
      ],
      [
        "tren:astronio",
        "Entrega 32 unidades de astronio",
        "Extiende la vía hacia los depósitos cercanos al núcleo. Cuando termines ambas entregas, confirma el envío en el terminal para completar «Training Complete».",
      ],
    ],
    recipes: [
      "Turbina eólica mediana",
      "Panel solar mediano",
      "Vagón ferroviario",
    ],
  },
];

const awakeningMissions = [
  {
    id: "eva",
    title: "La llamada de EVA",
    art: "Chip EXO",
    intro:
      "Para recibir «Help», completa «Composite Perfection», «Final Entry» y «Training Complete». Puedes consultar los tres requisitos en las otras rutas.",
    related: ["nanocarbono", "coro", "tren-sylva"],
    steps: [
      [
        "eva:ayuda",
        "Marca «Help» para seguirla",
        "Abre el registro de misiones del juego, activa el seguimiento y recoge el detector de fallos. Úsalo hasta que aparezca EVA.",
      ],
      [
        "eva:objeto",
        "Encuentra un objeto curioso",
        "Pulsa el botón verde cuando EVA lo pida y lee sus mensajes. Busca el objeto en mochilas abandonadas con ayuda de Usagi y úsalo durante «Controlled Fire(wall)».",
      ],
      [
        "eva:sol",
        "Viaja a la sala del Sol",
        "Cuando EVA abra el acceso, selecciona el Sol como destino. Entra en la sala de control y abre su registro para continuar.",
      ],
    ],
  },
  {
    id: "rosas",
    title: "Rosas de Novus",
    art: "Novus",
    destination: "Novus",
    intro:
      "Recoge las semillas que te permitirán recuperar los recuerdos de Chronos. Guarda espacio libre en la mochila.",
    steps: [
      [
        "rosas:registro",
        "Lee las entradas de la sala",
        "Completa «Time Out» y «Files Missing». Lee los mensajes de EVA y confirma que la escuchas para iniciar «Novus Roses».",
      ],
      [
        "rosas:cosecha",
        "Cosecha 6 rosas fractales",
        "Vuela a Novus y busca las flores en los cráteres. Comprueba que el registro contabilice las seis cosechas.",
      ],
      [
        "rosas:semillas",
        "Recoge 6 semillas de rosa fractal",
        "Llévalas a Vesania. Espera a que el registro muestre «Memory Fault: Peril» antes de empezar a plantar.",
      ],
    ],
  },
  ...[
    ["Vesania", "Peril", "Peligro", "3 en las montañas y 3 en los valles", 6],
    [
      "Atrox",
      "Discovery",
      "Descubrimiento",
      "3 en las dunas y 3 en los cañones",
      6,
    ],
    [
      "Calidor",
      "Hope",
      "Esperanza",
      "3 en las montañas, 3 en las dunas y 3 en las cuevas",
      9,
    ],
  ].map(([destination, code, title, sites, count]) => ({
    id: "memoria-" + code,
    title,
    art: destination,
    destination,
    intro: `Memory Fault: ${code} · Recupera el recuerdo de Chronos en ${destination}. Si te faltan semillas, cosecha más rosas fractales en Novus.`,
    steps: [
      [
        code + ":rosas",
        `Planta ${count} rosas en ${destination}`,
        `Distribuye las semillas por bioma. Planta ${sites}. Confirma cada contador antes de cambiar de zona.`,
      ],
      [
        code + ":fragmentos",
        "Recupera los fragmentos",
        "Activa el detector de fallos de la misión en este mundo. Reúne los fragmentos y devuélvelos al detector hasta poder retirar el recuerdo.",
      ],
      [
        code + ":integracion",
        "Integra el recuerdo",
        `Vuelve a la sala del Sol, coloca «Memory of ${code}» en la bobina de memoria y consulta el registro. Completa el diálogo con EVA.`,
      ],
    ],
  })),
  {
    id: "sos",
    title: "La última señal",
    art: "Escáner de sondas",
    intro:
      "Tras integrar los tres recuerdos, permanece en la sala del Sol. Conserva una semilla de rosa fractal para la última petición de EVA.",
    steps: [
      [
        "sos:rosa",
        "Planta la última rosa",
        "Lee las nuevas entradas y responde a EVA. Cuando aparezca «Final Approval», planta una rosa fractal dentro de la sala.",
      ],
      [
        "sos:enviar",
        "Autoriza la señal de socorro",
        "Abre la entrada de error en el registro y confirma el envío cuando EVA presente «S-O-S».",
      ],
      [
        "sos:fin",
        "Lee el último recuerdo",
        "Vuelve a consultar el registro de la sala del Sol y reclama las recompensas de la historia de Chronos.",
      ],
    ],
  },
];

// Campaña narrativa propia de ASTRO. Cada misión indica su capítulo en el mapa.
const echoMissions = [
  {
    id: "eco-aterrizaje",
    chapter: "Capítulo 1 · Sobrevivir",
    title: "Aterrizaje forzoso",
    art: "Impresora mediana",
    destination: "Sylva",
    intro:
      "EXO Dynamics perdió contacto con la expedición anterior. Su última señal dice: «No activen los núcleos sin estar listos». Tú eres el reemplazo.",
    steps: [
      [
        "eco:taller",
        "Monta el taller",
        "Instala una fuente de energía, el horno de fundición y la impresora mediana.",
      ],
      [
        "eco:conectores",
        "No te alejes de los conectores",
        "Reto: permanece dentro de la red de oxígeno hasta terminar el taller.",
      ],
    ],
    recipes: [
      "Impresora mediana",
      "Horno de fundición",
      "Conectores de oxígeno",
    ],
  },
  {
    id: "eco-refugio",
    chapter: "Capítulo 1 · Sobrevivir",
    title: "Zona segura",
    art: "Refugio portátil",
    destination: "Sylva",
    intro:
      "Si la base principal falla, necesitas otro lugar donde respirar. La expedición anterior no lo tuvo.",
    steps: [
      [
        "eco:refugio",
        "Construye un segundo refugio",
        "Elige un punto lejos de la base y márcalo con una baliza.",
      ],
      [
        "eco:autonomia",
        "Dale oxígeno y energía propios",
        "Reto: no lo conectes a la red de la base principal.",
      ],
    ],
    recipes: ["Refugio portátil", "Oxigenador", "Baliza"],
  },
  {
    id: "eco-abajo",
    chapter: "Capítulo 1 · Sobrevivir",
    title: "Lo que hay abajo",
    art: "Luz de trabajo",
    destination: "Sylva",
    intro: "Alguien bajó antes que tú. Averigua hasta dónde llegó.",
    steps: [
      [
        "eco:campamentos",
        "Deja un campamento en cada capa",
        "Coloca luz y una reserva de oxígeno antes de seguir bajando.",
      ],
      [
        "eco:nucleo-sylva",
        "Llega al núcleo de Sylva",
        "Basta con encontrarlo. No hace falta activarlo todavía.",
      ],
    ],
    recipes: ["Luz de trabajo", "Conectores de oxígeno", "Tanque de oxígeno"],
  },
  {
    id: "eco-apoyo",
    chapter: "Capítulo 2 · La ruta perdida",
    title: "Punto de apoyo",
    art: "Desolo",
    destination: "Desolo",
    intro:
      "Bitácora, día 14: «Desolo parecía vacío. Dejé las luces encendidas por si alguien venía detrás. Si lees esto, sigue mi ruta».",
    steps: [
      [
        "eco:base-desolo",
        "Monta una base mínima en Desolo",
        "Necesitas energía, oxígeno y una impresora.",
      ],
      [
        "eco:sin-regreso",
        "Termínala sin volver a Sylva",
        "Reto: usa solo lo que trajiste y lo que encuentres en la luna.",
      ],
      [
        "eco:nombre",
        "Ponle nombre a tu cuartel",
        "Premio: regístrala como base en Partidas.",
      ],
    ],
    recipes: ["Impresora pequeña", "Oxigenador", "Panel solar pequeño"],
  },
  {
    id: "eco-luces",
    chapter: "Capítulo 2 · La ruta perdida",
    title: "Las luces del camino",
    art: "Baliza",
    destination: "Desolo",
    intro: "Reconstruye el camino iluminado que dejó la expedición anterior.",
    steps: [
      [
        "eco:balizas",
        "Coloca 5 balizas",
        "Sal de la base y deja cada una más lejos que la anterior.",
      ],
      [
        "eco:campamento",
        "Acampa en la última baliza",
        "Construye un pequeño campamento con oxígeno. Premio: anula un evento malo del dado.",
      ],
    ],
    recipes: ["Baliza", "Refugio portátil"],
  },
  {
    id: "eco-rally",
    chapter: "Capítulo 2 · La ruta perdida",
    title: "El Rally",
    art: "Rover mediano",
    destination: "Desolo",
    intro: "Una vuelta completa a la luna, sin atajos.",
    steps: [
      [
        "eco:vuelta",
        "Da la vuelta a Desolo en rover",
        "Sal de la base y regresa a ella. Reto: si te vuelcas, reinicia desde la última baliza.",
      ],
      [
        "eco:decorar",
        "Decora tu vehículo oficial",
        "Premio: el rover ganador se queda contigo toda la campaña.",
      ],
    ],
    recipes: ["Rover mediano", "Buggy", "Tractor"],
  },
  {
    id: "eco-wolframita",
    chapter: "Capítulo 2 · La ruta perdida",
    title: "Lo que él encontró",
    art: "Wolframita",
    destination: "Desolo",
    intro: "Las marcas de la cueva muestran que buscaba algo más que mineral.",
    steps: [
      [
        "eco:bajada",
        "Llena una carga de wolframita",
        "Búscala en las cuevas de Desolo. Reto: tienes una sola bajada.",
      ],
      [
        "eco:carga",
        "Vuelve con la carga a la base",
        "Si mueres en el camino, la carga cuenta como perdida.",
      ],
    ],
    recipes: ["Almacenamiento mediano", "Tungsteno"],
  },
  {
    id: "eco-usagi",
    chapter: "Capítulo 2 · La ruta perdida",
    title: "Misión secreta",
    art: "Desolo",
    destination: "Desolo",
    intro: "Algo pequeño se mueve entre los cráteres.",
    steps: [
      [
        "eco:usagi",
        "Encuentra a Usagi",
        "Sigue sus pasos en la ruta Xenobiología para preparar el terrario.",
      ],
      [
        "eco:usagi-cuartel",
        "Llévalo a tu cuartel de Desolo",
        "Dale un lugar visible dentro de la base.",
      ],
    ],
  },
  {
    id: "eco-senal",
    chapter: "Capítulo 2 · La ruta perdida",
    title: "La última señal",
    art: "Zinc",
    destination: "Desolo",
    related: ["eco-wolframita"],
    intro:
      "Bitácora, día 19: «El núcleo respondió. No era una máquina dormida, estaba esperando. Me voy a Calidor».",
    steps: [
      [
        "eco:entrada",
        "Deja una baliza en la entrada",
        "Colócala antes de bajar, como hizo él.",
      ],
      [
        "eco:nucleo-desolo",
        "Activa el núcleo de Desolo",
        "Activa antes una cámara de superficie y baja con 2 unidades de zinc. Marca también el avance en Ruta al final.",
      ],
    ],
    recipes: ["Zinc", "Taladro de terreno 3", "Baliza"],
  },
  {
    id: "eco-desierto",
    chapter: "Capítulo 2 · La ruta perdida",
    title: "Rey del desierto",
    art: "Calidor",
    destination: "Calidor",
    intro: "En Calidor, el rastro termina junto a una mina que nadie apagó.",
    steps: [
      [
        "eco:mina",
        "Construye una mina automatizada",
        "Combina un extractor automático, energía y brazos automáticos.",
      ],
      [
        "eco:sin-manos",
        "Llena un almacenamiento sin tocarlo",
        "Reto: si mueves un recurso a mano, vacíalo y empieza de nuevo.",
      ],
    ],
    recipes: [
      "Extractor automático",
      "Brazo automático",
      "Panel solar mediano",
      "Almacenamiento mediano",
    ],
  },
  {
    id: "eco-suministro",
    chapter: "Capítulo 3 · La corporación",
    title: "Cadena de suministro",
    art: "Carburo de tungsteno",
    destination: "Vesania",
    intro:
      "EXO Dynamics vuelve a responder. No pregunta por la expedición, solo pide resultados.",
    steps: [
      [
        "eco:dos-mundos",
        "Reúne materiales de dos planetas",
        "Elige una aleación o compuesto avanzado que los necesite.",
      ],
      [
        "eco:aleacion",
        "Fabrica la aleación",
        "Prodúcela en el laboratorio químico y guarda una muestra.",
      ],
    ],
    recipes: [
      "Carburo de tungsteno",
      "Aleación de aluminio",
      "Laboratorio químico",
    ],
  },
  {
    id: "eco-rescate",
    chapter: "Capítulo 3 · La corporación",
    title: "Rescate",
    art: "Buggy",
    destination: "Novus",
    intro: "Un simulacro para el día en que el perdido seas tú.",
    steps: [
      [
        "eco:abandono",
        "Deja un rover en una cueva profunda",
        "Vuelve a la base sin él.",
      ],
      [
        "eco:recuperar",
        "Recupéralo",
        "Regresa por el rover y llévalo entero a la superficie.",
      ],
    ],
    recipes: ["Cabrestante", "Buggy", "Baliza"],
  },
  {
    id: "eco-zoologico",
    chapter: "Capítulo 3 · La corporación",
    title: "El zoológico",
    art: "Vesania",
    destination: "Vesania",
    intro: "No todo lo que vive aquí figura en los informes de EXO Dynamics.",
    steps: [
      [
        "eco:adoptar",
        "Adopta otro galastrópodo",
        "Consulta a Princess o Rogal en la ruta Xenobiología.",
      ],
      [
        "eco:habitat",
        "Constrúyele un hábitat digno",
        "Decora un espacio propio con plantas y luz.",
      ],
    ],
    recipes: ["Luz de trabajo", "Recipiente pequeño"],
  },
  {
    id: "eco-invierno",
    chapter: "Capítulo 4 · El silencio",
    title: "Invierno",
    art: "Glacio",
    destination: "Glacio",
    intro: "Bitácora, sin fecha: «Aquí ya no se oye a nadie».",
    steps: [
      [
        "eco:base-glacio",
        "Construye una base autosuficiente",
        "Asegura energía, oxígeno, impresora y horno en Glacio.",
      ],
      [
        "eco:sin-nave",
        "No vuelvas a la nave",
        "Reto: descarga todo al llegar y no la uses hasta terminar la base.",
      ],
    ],
    recipes: ["Turbina eólica mediana", "Oxigenador", "Horno de fundición"],
  },
  {
    id: "eco-hostil",
    chapter: "Capítulo 4 · El silencio",
    title: "Planeta hostil",
    art: "Atrox",
    destination: "Atrox",
    intro: "La expedición anterior llegó hasta aquí. Tú tienes que volver.",
    steps: [
      [
        "eco:gas",
        "Consigue un gas en Atrox",
        "Lleva un condensador atmosférico, energía y un recipiente de gases.",
      ],
      [
        "eco:salir",
        "Sal con vida",
        "Reto: tienes un solo intento por expedición.",
      ],
    ],
    recipes: [
      "Condensador atmosférico",
      "Recipiente mediano de gases",
      "Tanque de oxígeno",
    ],
  },
  {
    id: "eco-final",
    chapter: "Capítulo 4 · El silencio",
    title: "El último eco",
    art: "Escáner de sondas",
    related: ["eco-senal", "eco-hostil"],
    intro:
      "Última señal: «Si estás escuchando esto, ya estás listo». Descubre qué encontró la expedición anterior.",
    steps: [
      [
        "eco:nucleos",
        "Activa los siete núcleos",
        "Sigue los requisitos de cada mundo en Ruta al final.",
      ],
      [
        "eco:descubrir",
        "Llega al satélite y descubre la verdad",
        "Instala los trípticos e interactúa con la piedra extraña central.",
      ],
    ],
  },
];

const extraRoutes = [
  { title: "El último eco", stages: echoMissions },
  { title: "Base y viajes", stages: workshopMissions },
  { title: "Xenobiología", stages: biologyMissions },
  { title: "Ferrocarril", stages: railwayMissions },
  { title: "Despertar", stages: awakeningMissions },
];
