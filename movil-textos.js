/* ============================================================
   EL MÓVIL DE DARIO, por byj
   Aquí están TODOS los textos. Cambia solo lo que va entre comillas "así".
   No borres comas, corchetes ni comillas.
   Fotos: pon el nombre de un archivo de tu GitHub o un enlace entero.
   ============================================================ */
window.DARIO = {

  hora: "23:47",
  fecha: "2026-12-28",          // año-mes-día
  bateria: 34,
  operador: "Telenor",
  fondoBloqueo: "fondo-ojo.webp",
  fondoInicio: "fondo-ojo.webp",
  fondoPosicion: "66% 50%",     // qué parte de la foto se ve: izquierda-derecha y arriba-abajo

  /* NOMBRES E ICONOS de las apps.
     Nombre: cámbialo entre las primeras comillas.
     Icono: pega en las segundas el enlace de una imagen cuadrada, o el nombre de un archivo de tu GitHub.
     Si las segundas están vacías "", se queda el icono dibujado. No toques la palabra de la izquierda. */
  apps: {
    telefono:    ["Telefono", "app-telefono.webp"],
    mensajes:    ["Messaggi", "app-messaggi.webp"],
    chat:        ["WhatsApp", "app-whatsapp.webp"],
    musica:      ["Musica", "app-applemusic.webp"],
    vetrina:     ["Instagram", "app-instagram.webp"],
    foto:        ["Foto", "app-foto.webp"],
    camara:      ["Fotocamera", "app-camara.webp"],
    notas:       ["Note", "app-note.webp"],
    calendario:  ["Calendario", ""],
    sfoghi:      ["Collective", "app-collective.webp"],
    guardaroba:  ["Vinted", "app-vinted.webp"],
    salud:       ["Salute", "app-salute.webp"],
    posta:       ["Posta", "app-posta.webp"],
    meteo:       ["Meteo", "app-meteo.webp"],
    norsk:       ["Pinterest", "app-pinterest.webp"],
    vino:        ["Zara", "app-zara.webp"],
    metri:       ["Grindr", "app-grindr.webp"],
    sulserio:    ["Hinge", "app-hinge.webp"],
    calcolo:     ["Calcolo", "app-calcolo.webp"],
    dove:        ["ClassPass", "app-classpass.webp"],
    banca:       ["Claude", "app-claude.webp"],
    bus:         ["Edits", "app-edits.webp"],
    festival:    ["Primavera Sound", "app-primavera.webp"],
    patroni:     ["HBO Max", "app-hbo.webp"],
    profumi:     ["Meny", "app-meny.webp"],
    video:       ["Vogue", "app-vogue.webp"],
    gossip:      ["Revolut", "app-revolut.webp"],
    /* Para añadir otra: una palabra nueva, su nombre y su imagen. Luego ponla en pantalla1 o pantalla2 */
    whoop:       ["WHOOP", "app-whoop.webp"],
    strava:      ["Strava", "app-strava.webp"],
    fitness:     ["Fitness", "app-fitness.webp"],
    headspace:   ["Headspace", "app-headspace.webp"],
    tezza:       ["Tezza", "app-tezza.webp"],
    vsco:        ["VSCO", "app-vsco.webp"],
    whering:     ["Whering", "app-whering.webp"],
    raya:        ["Raya", "app-raya.webp"],
    dice:        ["DICE", "app-dice.webp"],
    fever:       ["Fever", "app-fever.webp"],
    resy:        ["Resy", "app-resy.webp"],
    mappe:       ["Mappe", "app-mappe.webp"],
    wallet:      ["Wallet", "app-wallet.webp"],
    flighty:     ["Flighty", "app-flighty.webp"],
    airbnb:      ["Airbnb", "app-airbnb.webp"],
    hyre:        ["Hyre", "app-hyre.webp"],
    vestiaire:   ["Vestiaire", "app-vestiaire.webp"]
  },

  /* ORDEN de las apps en cada pantalla, de cuatro en cuatro. Usa la palabra de la izquierda de la lista de arriba */
  pantalla1: [
    "foto", "camara", "vsco", "tezza",             // fotos
    "bus", "norsk", "notas", "banca",              // ideas: Edits, Pinterest, Note, Claude
    "calendario", "posta", "mensajes", "meteo",    // el día a día
    "wallet", "gossip", "calcolo", "mappe",        // útiles: Wallet, Revolut, Calcolo, Mappe
    "flighty", "airbnb", "hyre", "resy"            // viajes y restaurantes
  ],
  pantalla2: [
    "salud", "fitness", "whoop", "strava",         // entreno
    "dove", "headspace", "profumi", "vino",        // cuidarse y compras: ClassPass, Headspace, Meny, Zara
    "guardaroba", "vestiaire", "whering", "video", // moda: Vinted, Vestiaire, Whering, Vogue
    "patroni", "festival", "dice", "fever",        // ocio: HBO Max, Primavera Sound, DICE, Fever
    "sfoghi", "raya", "sulserio", "metri"          // conocer gente: Collective, Raya, Hinge, Grindr
  ],

  /* Apps que solo son icono: no se abren. Quita una de la lista para que vuelva a abrirse */
  soloIcono: ["sfoghi", "foto", "camara", "mensajes", "norsk", "vino", "festival", "patroni", "profumi", "gossip", "video", "dove", "bus", "banca", "calcolo"],

  /* Avisos de la pantalla de bloqueo. Ahora no hay ninguno: sale el reproductor con la canción que suena.
     Para poner uno: { app: "chat", titulo: "Mamma", texto: "Llámame", hace: "9 min" } */
  avisos: [],

  /* de: "yo" si lo escribe Dario, "" si lo escribe el otro */
  /* Cada mensaje: quién, texto, hora. Para poner una fecha en medio: ["fecha", "14 de diciembre"] */
  archivadas: 317,
  chat: [
    { nombre: "Jared", hora: "13:04", nuevos: 0, chat: [
      ["fecha", "Hoy"],
      ["yo", "Ya te tengo por aquí", "11:18"], ["", "¿Entonces a las 13h? ¿Seguro que no quieres que lleve nada?", "11:24"],
      ["yo", "Nahhh tranquilo, todo controlado, llevo un buen picoteo", "11:25"], ["", "No me generes muchas expectativas", "11:31"],
      ["yo", "Tampoco te pases jajajaja", "11:32"], ["yo", "Ya por aquí, no te veo", "13:04"] ] },
    { nombre: "Mamma", hora: "ayer", nuevos: 1, chat: [
      ["fecha", "Ayer"],
      ["", "Cariño, ¿qué tal la espalda?", "20:41"], ["yo", "Bien, ya no parezco un maniquí con ese corsé del demonio", "20:44"],
      ["", "Me tienes preocupada, ¿cuándo vuelves a casa? Hoy he preparado cannoli", "20:46"], ["yo", "Serás cabrona, no me saques los dientes de esta forma", "20:52"],
      ["yo", "Ahora no voy", "20:52"], ["", "Ay tonto, te quiero mucho hijo", "20:55"], ["", "Tu padre dice que llames cuando puedas. No es nada.", "20:58"] ] }
  ],

  /* SMS */
  mensajes: [
    { nombre: "Banco", hora: "20:14", nuevos: 1, chat: [["", "Compra de 188 € en PERFUMERIA. ¿Eres tú?"], ["yo", "Sí"], ["", "Compra de 164 € en PERFUMERIA. ¿Eres tú?"]] },
    { nombre: "Vinoteca", hora: "sáb", nuevos: 0, chat: [["", "Tu pedido está listo. Cerramos a las 15:00."], ["", "Hemos cerrado."]] },
    { nombre: "Papà", hora: "jue", nuevos: 0, chat: [["", "Soy papá. Cuatro metros de cola son muchos"], ["yo", "Buenas noches papá"], ["", "Pero bonitos"]] }
  ],

  /* Fotos de los contactos: el nombre tiene que ser igual que en llamadas y chats. Sin foto, sale su inicial */
  fotos: {
    "Mamma": "icono-chat-mamma.webp",
    "Con": "icono-chat-con.webp",
    "Jared": "icono-chat-jared.webp",
    "Charlotte": "icono-chat-charlotte.webp",
    "Julien": "icono-chat-julien.webp",
    "Harley": "icono-chat-harley.webp"
  },

  llamadas: [
    ["Mamma (3)", "perdida", "23:31"], ["Con", "saliente", "21:48"], ["Jared", "entrante, 4 min", "19:20"], ["Charlotte", "saliente, 12 min", "18:05"],
    ["CAR Office", "perdida", "16:20"], ["Julien", "perdida", "ayer"], ["Harley", "entrante, 26 min", "ayer"]
  ],

  /* Pega el enlace de YouTube en "enlace" para que suene de verdad. Vacío: se mueve, pero en silencio */
  musica: {
    lista: "In riproduzione",
    /* Con cuál arranca el reproductor (el título, tal cual aparece en "recientes") */
    empieza: "Revelation",
    /* Filas que se deslizan. En todas: título, quién, imagen y enlace de YouTube (opcional) */
    /* Scelti per te. "dentro: true" pone el título encima de la imagen */
    parati: [
      { titulo: "Tirati su!", artista: "Jessie Ware, JADE, Kim Petras, Carly Rae Jepsen, Lady Gaga e altri", tapa: "disco-tirati.webp", enlace: "", dentro: true },
      { titulo: "eye/spy/skinwalker", artista: "Junior Mesa", tapa: "disco-skinwalker.webp", enlace: "", explicita: true },
      { titulo: "Vai!", artista: "Alfa", tapa: "disco-vai.webp", enlace: "" },
      { titulo: "DANGEROUS", artista: "Michael Medrano", tapa: "disco-dangerous.webp", enlace: "" }
    ],
    /* Ascoltati di recente. Son también las que van pasando en el reproductor */
    recientes: [
      { titulo: "Vai! - Single", artista: "Alfa", tapa: "disco-vai.webp", enlace: "" },
      { titulo: "New Religion - Single", artista: "Bebe Rexha e Faithless", tapa: "disco-religion.webp", enlace: "" },
      { titulo: "DANGEROUS - Single", artista: "Michael Medrano", tapa: "disco-dangerous.webp", enlace: "" },
      { titulo: "Revelation", artista: "The Knocks e Dragonette", tapa: "disco-revelation.webp", enlace: "" },
      { titulo: "Sincerely: P.S.", artista: "Kali Uchis", tapa: "disco-sincerely.webp", enlace: "", explicita: true }
    ],
    /* I tuoi amici ascoltano. "amigo" es la inicial del circulito */
    amigos: [
      { titulo: "Tarantino (feat. Samantha Hudson) - Single", artista: "Svsto", tapa: "disco-tarantino.webp", enlace: "", amigo: "N", explicita: true },
      { titulo: "The Age of Consent (Bonus Tracks) [1996 Remaster]", artista: "Bronski Beat", tapa: "disco-consent.webp", enlace: "", amigo: "N" },
      { titulo: "It Feels So Good (feat. Sonique) - Single", artista: "Matt Sassari e HUGEL", tapa: "disco-feels.webp", enlace: "", amigo: "N" },
      { titulo: "Radical Optimism", artista: "Dua Lipa", tapa: "disco-radical.webp", enlace: "", amigo: "N" },
      { titulo: "Future Nostalgia", artista: "Dua Lipa", tapa: "disco-nostalgia.webp", enlace: "", amigo: "N", explicita: true }
    ],
    /* Altro di... */
    artista: "Mura Masa",
    masde: [
      { titulo: "Curve +1 - EP", artista: "Mura Masa", tapa: "disco-curve.webp", enlace: "" },
      { titulo: "Nobody Can Know Me Like You Do - Single", artista: "Mura Masa", tapa: "disco-nobody.webp", enlace: "" },
      { titulo: "Someday Somewhere - EP", artista: "Mura Masa", tapa: "disco-someday.webp", enlace: "", explicita: true },
      { titulo: "Soundtrack To A Death", artista: "Mura Masa", tapa: "disco-soundtrack.webp", enlace: "" },
      { titulo: "R.Y.C", artista: "Mura Masa", tapa: "disco-ryc.webp", enlace: "", explicita: true }
    ]
  },

  /* Red de fotos */
  vetrina: {
    usuario: "dariovalsecchi", nombre: "Dario Valsecchi", foto: "dario-foto-2.webp", publicaciones: "43", seguidores: "2,1 M", seguidos: "214",
    pronombres: "lui", categoria: "Atleta", nota: "allora",
    bio: "don't tell my mom i do gymnastics<br>👰🏻 @valsecchi<br>alysse@nextmanagement.com",
    cancion: ["Sauna", "Jessie Ware"], panel: "32,5 M de visualizaciones en los últimos 30 días.",
    /* Lo que ve en su inicio. "icono" es la foto redonda; <br> es un salto de línea */
    inicio: [
      { quien: "jlaw", icono: "icono-jlaw.webp", sitio: "Paris, France", foto: "post-jlaw.webp", gusta: "1,5 M", pie: "Thank you @dior and @jonathan.anderson for the most beautiful show ever. Thank you Tower of Terror for… everything.", hace: "12 sem", comentarios: [["dariovalsecchi", "mother always mothering"]] },
      { quien: "michelemorrone", icono: "icono-michele.webp", sitio: "", foto: "post-michele.webp", gusta: "358 K", pie: "Wait.<br><br>@tyom_akop", hace: "15 sem", comentarios: [["dariovalsecchi", "i'm a hole"]] },
      { quien: "givenchy", icono: "icono-givenchy.webp", sitio: "", foto: "post-givenchy.webp", gusta: "2.398", pie: "The Givenchy Holiday Objects of Desire<br><br>The Boudoir Bow mules.<br><br>Givenchy by Sarah Burton", hace: "1 sem", comentarios: [["dariovalsecchi", "mi cumpleaños es el 9 de octubre"]] }
    ],
    mensajes: [
      { nombre: "noemi.fogli", hora: "3 h", nuevos: 1, chat: [["", "Te han hecho un club de fans en Ferrara"], ["yo", "¿Cuántos son?"], ["", "Cuatro. Uno es mamma"]] },
      { nombre: "atelier.bn", hora: "ayer", nuevos: 0, chat: [["", "¿Nos prestas el velo negro para una sesión?"], ["yo", "Si lo lleva quien yo diga"]] },
      { nombre: "marta.gym", hora: "sáb", nuevos: 0, chat: [["", "¿Cuánto mides de verdad?"], ["yo", "1,80"], ["", "Estuve a tu lado en Doha"], ["yo", "Llevabas tacón"]] }
    ],
    /* Las fotos de su cuadrícula, en orden */
    posts: ["perfil-1.webp", "perfil-2.webp", "perfil-3.webp", "perfil-4.webp", "perfil-5.webp", "perfil-6.webp"]
  },

  /* App de cercanía. En "cerca": nombre, metros, en línea (true/false) */
  metri: {
    perfil: "Sin foto. 1,80. No pregunto, no preguntes.",
    cerca: [["Nebbia", 40, true], ["solo charla", 65, false], ["34", 120, true], ["discreto", 210, false], ["Turista", 380, true], ["Kaffe?", 640, false],
      ["Nordnes", 900, true], ["", 1200, false], ["marinero", 2100, false], ["Nattskift", 2600, true], ["41", 3400, false], ["De paso", 5200, false]],
    visitas: 5,   // el numerito de «Visite»
    chats: [
      { nombre: "Nebbia", hora: "23:25", nuevos: 1, chat: [["", "Hola"], ["yo", "Hola"], ["", "¿Foto?"], ["yo", "Tú primero"], ["", "¿Eres famoso o algo?"], ["yo", "Pastelero"], ["", "¿Con esos hombros?"], ["yo", "Masa madre"], ["", "Estamos a 40 metros, lo sabes, ¿no?"]] },
      { nombre: "Kaffe?", hora: "sáb", nuevos: 0, chat: [["", "Kaffe?"], ["yo", "Vino"], ["", "Es domingo, está cerrado"], ["yo", "Pues entonces no"]] },
      { nombre: "Turista", hora: "19 dic", nuevos: 0, chat: [["", "¿Conoces algún sitio para cenar?"], ["yo", "Sin ensaladas"], ["", "¿Cómo?"]] }
    ]
  },

  /* Segunda mano. fotos: la primera es la grande; "mas" es el +12 de la última */
  guardaroba: {
    total: 212,
    favoritos: [
      { marca: "Burberry", nombre: "Gabardina larga, forro original", talla: "M", estado: "Muy bueno", precio: "270,00 €", total: "284,20 €", gusta: 83, fotos: ["ropa-gabardina.webp", "ropa-gabardina-2.webp", "ropa-gabardina.webp"], mas: 12,
        chat: [["yo", "¿Aceptarías 250?"], ["", "No"], ["yo", "¿Y 270?"], ["", "Es el precio"], ["yo", "Trato hecho"]] },
      { marca: "Tom Ford", nombre: "Zapatos de cordones, con su bolsa", talla: "40", estado: "Muy bueno", precio: "1100,00 €", total: "1155,70 €", gusta: 1, destacado: true, fotos: ["ropa-zapatos.webp"],
        chat: [["yo", "Me interesan un poco"], ["", "Solo les ha dado a favorito una persona"], ["yo", "No sé quién"], ["", "Tú"], ["yo", "¿Último precio?"]] },
      { marca: "Chanel", nombre: "Botas altas de montar", talla: "37", estado: "Muy bueno", precio: "600,00 €", total: "630,70 €", gusta: 22, fotos: ["ropa-botas.webp"],
        chat: [["yo", "¿Las tienes en un 38?"], ["", "Es un par único"], ["yo", "Son para mi hermana. Que encoja los dedos"]] },
      { marca: "Burberry", nombre: "Bufanda de cachemir", talla: "", estado: "Muy bueno", precio: "60,00 €", total: "63,70 €", gusta: 1, fotos: ["ropa-bufanda.webp"],
        chat: [["yo", "¿Huele a algo?"], ["", "A armario"], ["yo", "¿Seguro que no a vinagre?"], ["", "¿Perdón?"]] }
    ]
  },

  /* App de citas "en serio": perfiles que le salen */
  sulserio: {
    perfiles: [
      { nombre: "Eirik", edad: 31, datos: ["1,88", "Carpintero", "Bergen"], foto: "foto-fiordo.webp", preguntas: [["Mi domingo perfecto", "Remar hasta que no se vea la orilla."], ["Busco a alguien que", "sepa estar callado un rato."]], foto2: "foto-cafe.webp" },
      { nombre: "Jonas", edad: 28, datos: ["1,79", "Pastelero", "Nordnes"], foto: "foto-cafe.webp", preguntas: [["No soporto", "Que digan «masa madre» para ligar."], ["Me conquistas si", "te comes el borde del pan."]], foto2: "foto-puerto.webp" },
      { nombre: "Matteo", edad: 35, datos: ["1,83", "Oboe", "Oslo"], foto: "foto-noche.webp", preguntas: [["Dos verdades y una mentira", "Toco el oboe. Odio Sanremo. Sé planchar."], ["La clave para llevarnos bien", "No hablar de mi ex, que es el director."]], foto2: "foto-mar.webp" }
    ],
    mio: [["Un domingo perfecto", "Un mercadillo, un vestido que no necesito y alguien que lleve las bolsas."], ["Dos verdades y una mentira", "Mido 1,80. Coso de noche. Me rompí la nariz entrenando."], ["No soporto", "El vinagre. Ya te lo explicaré, o no."], ["Buscamos lo mismo si", "sabes marcharte a tu casa a dormir."]]
  },

  notas: [
    { titulo: "Sanremo", cuando: "12 feb", texto: "La del abrigo: canción 4, abrigo 9.<br>El que lloró: 7. Le habría dado 8 sin el coro.<br>Los hermanos: 6. Uno sobra.<br>La señora: 10 y no se discute.<br><br>Ganador: 5. Una vergüenza." },
    { titulo: "Noruego útil", cuando: "3 dic", texto: "Takk: gracias<br>Du er kjekk: qué guapo eres<br>Har du vin?: ¿tienes vino?<br>Hva er dette?: ¿qué es esto? (comedor)" },
    { titulo: "Vestido 14", cuando: "1:20", texto: "Pantalón. La cola sale de la cintura, cuatro metros.<br>Velo no.<br>Velo sí, negro.<br>Preguntar a mamma por el bies sin que pregunte ella." },
    { titulo: "París", cuando: "8 ago 2024", bloqueada: true, texto: "" }
  ],

  /* mes-día, empieza, acaba (vacíos = todo el día), título, detalle, color (rojo, verde, oro, gris), tachado
     Los de enero en adelante son del año siguiente si pones el año delante: "2027-01-02" */
  calendario: [
    ["02-10", "", "", "Sanremo", "Cinco noches. No quedar con nadie.", "rojo"],
    ["05-08", "", "", "Cumpleaños de mamma", "", "oro"],
    ["10-09", "", "", "Mi cumpleaños", "Que organicen otros. Darles ideas.", "oro"],
    ["12-04", "17:30", "18:30", "Manicura", "Cada dos semanas", "oro"],
    ["12-18", "17:30", "18:30", "Manicura", "Cada dos semanas", "oro"],
    ["12-19", "6:20", "6:50", "Control antidopaje", "En casa. En pijama.", "gris"],
    ["12-22", "18:00", "20:00", "Prueba del Vestido 14", "Llevar alfileres", "rojo"],
    ["12-24", "", "", "Nochebuena", "Llamar antes de la cena, no después", "verde"],
    ["12-25", "", "", "Navidad", "", "verde"],
    ["12-28", "10:00", "13:00", "Entrenamiento", "Llegar a las 10:20", "rojo"],
    ["12-28", "17:30", "18:30", "Manicura", "Cada dos semanas", "oro"],
    ["12-28", "21:00", "22:30", "Coser", "Cola del 14", "verde"],
    ["12-29", "8:10", "9:10", "Reunión", "Puerta de atrás", "gris"],
    ["12-29", "10:00", "13:00", "Entrenamiento", "", "rojo"],
    ["12-29", "19:00", "21:30", "Cena", "Elijo yo el sitio", "oro"],
    ["12-30", "12:00", "13:00", "Resonancia", "Aplazada por tercera vez", "gris", true],
    ["12-31", "", "", "Nochevieja", "", "verde"],
    ["12-31", "20:00", "23:30", "Fin de año, la de todos", "Nadie en chándal", "rojo"],
    ["2027-01-06", "", "", "Epifania", "", "verde"],
    ["2027-01-08", "9:00", "10:00", "Resonancia", "Esta vez sí", "gris"]
  ],

  /* Tiempo de Bergen: "real" lo pide a internet; "fijo" usa lo de abajo.
     Cielos: sol, nubes, lluvia, nieve, tormenta, niebla */
  tiempo: { modo: "real", ciudad: "Bergen", ahora: 3, cielo: "lluvia", max: 5, min: 1,
    horas: [["0", "lluvia", 3], ["1", "lluvia", 2], ["2", "nubes", 2], ["3", "nieve", 1], ["4", "nieve", 1], ["5", "nubes", 1], ["6", "lluvia", 2], ["7", "lluvia", 3]],
    dias: [["lluvia", 1, 5], ["lluvia", 2, 6], ["nieve", -1, 3], ["nubes", 0, 4], ["lluvia", 2, 7], ["sol", -2, 3], ["lluvia", 1, 6]] },

  correo: {
    sinleer: 117,
    entrada: [
      { de: "Representante", asunto: "Entrevista, otra", texto: "Son simpáticos y prometen no preguntar por aquello. Como los anteriores. ¿Les digo que sí?", hora: "22:40", nuevo: true },
      { de: "Taller, Milán", asunto: "Prueba de etiquetas", texto: "Adjuntamos tres tamaños. El grande es muy grande.", hora: "18:12", nuevo: true },
      { de: "Comité del pueblo", asunto: "Pancarta nueva: ¿sí o no?", texto: "Esta vez no pone «moral» en ninguna parte. La ha pintado el nieto de Marisa y se ha esforzado.", hora: "ayer", nuevo: true },
      { de: "Casa de telas", asunto: "Su pedido de 9 metros", texto: "Sale hoy de Como. Nos comenta la compañera si no había dicho usted cuatro.", hora: "ayer" },
      { de: "Residencia, Mantenimiento", asunto: "Re: Re: Cortinas", texto: "Le recordamos que las cortinas anteriores son propiedad del centro. ¿Las conserva?", hora: "sáb" },
      { de: "Noemi", asunto: "esto eres tú", texto: "Vídeo de una paloma entrando tarde en una iglesia. Mira cómo saluda.", hora: "vie" }
    ],
    borradores: [
      { de: "Para: (sin destinatario)", asunto: "Sobre el documento", texto: "Hola. No sé si fuiste tú, pero", hora: "ago 2024" },
      { de: "Para: Comité del pueblo", asunto: "Re: Pancarta", texto: "Os lo agradezco, de verdad. Y por eso os pido que", hora: "ayer" }
    ]
  },

  /* Las listas de siete números van de lunes a domingo */
  salud: { sueno: "5 h 12 min", dicho: "1 h 30 min", real: "3 h 40 min", pasos: "11.204",
    semanaPasos: [9800, 12400, 7200, 13100, 11900, 4300, 11204], semanaSueno: [5.8, 5.1, 4.6, 6.2, 5.0, 7.1, 5.2],
    animo: "Bien, gracias", animoNota: "La misma respuesta desde hace 41 días." },

  /* Apps pequeñas: primero la frase de arriba, luego las filas [izquierda, derecha] */
  otras: {
    norsk: ["Racha: 2 días. La anterior: 1.", ["Kjekk", "Guapo"], ["Rødvin", "Vino tinto"], ["Hvitvin", "Vino blanco"], ["Lección 4", "Pendiente desde octubre"]],
    vino: ["La tienda está cerrada. Abre mañana a las 10:00.", ["Verdicchio", "Quedan 6"], ["Franciacorta", "Quedan 2, reservadas por ti"]],
    dove: ["Localización obligatoria para los controles antidopaje.", ["Mañana, 6:00 a 7:00", "Casa, Årstad"], ["Noche", "Casa, siempre"], ["Último control", "19 dic, negativo"]],
    banca: ["Ultimi movimenti", ["Tela, 9 metros", "-412 €"], ["Perfume", "-188 €"], ["Perfume", "-164 €"], ["Donación, gimnasio de Comacchio", "-1.000 €"]],
    bus: ["Ha cogido uno en todo el invierno.", ["Línea 3, Årstad", "4 min"], ["Línea 12", "9 min"]],
    festival: ["Liga de amigos: Dario, 1.º de 1.", ["Capitana", "La del abrigo"], ["Mejor puesto", "3.º, 2025"], ["Protestas enviadas", "14"]],
    patroni: ["En la máquina ahora mismo", ["Vestido 14", "Cola sin rematar"], ["Maillot, sisa", "Para mañana"], ["Pantalón de un compañero", "No sabe que lo tengo"]],
    profumi: ["31 frascos. Uno para competir, otro para salir, y no se mezclan.", ["Competir", "Vetiver"], ["Salir", "Cuero y rosa"], ["Dormir", "No contesta"]],
    video: ["Para ti", ["Señora que plancha un velo", "2,3 M"], ["Caídas de barra fija", "Silenciado"], ["Cómo quitar vinagre del lino", "Guardado"]],
    gossip: ["Alertas activas", ["Bodas", "Todas"], ["Separaciones", "Todas"], ["Dario Valsecchi", "Cada hora"]],
    calcolo: ["De verdad es una calculadora.", ["1,75 + 0,05", "1,80"], ["640 - 0", "640"]]
  }
};
