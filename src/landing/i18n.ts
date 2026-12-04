// Textos de la web de presentación en castellano y euskera.
// Para el dominio .eus hace falta la versión en euskera: conviene que la revise una persona nativa.

export type Lang = "es" | "eu";

const es = {
  "nav.que": "Qué hace",
  "nav.como": "Cómo funciona",
  "nav.lleva": "Llévatela",
  "nav.abrir": "Descárgala",

  "h.tag": "Pilla el chollo antes que nadie.",
  "h.sub": "El radar de rebajas que vigila tus tiendas favoritas y te avisa cuando un precio merece la pena de verdad.",
  "h.cta": "Descárgala gratis",
  "h.cta2": "Pruébala en el ordenador",
  "h.prueba": "Es la app de verdad: tócala.",

  "n1.t": "Prozis · −60%", "n1.d": "Precio mínimo histórico. Acaba mañana.",
  "n2.t": "Zara", "n2.d": "Las rebajas de verano empiezan mañana.",
  "n3.t": "Nike Air Zoom", "n3.d": "Han bajado a 71 €. Estaban a 119 €.",
  "n4.t": "El Francotirador", "n4.d": "Tus calleras han bajado de 35 €.",
  "n5.t": "Sephora", "n5.d": "Hot Days: última oportunidad, −25%.",
  "n.ahora": "ahora",

  "o.titulo": "Qué hace",
  "c1.t": "Radar de rebajas", "c1.d": "Sigue tus tiendas y ve de un vistazo quién está de rebajas, desde cuándo y hasta cuándo.",
  "c2.t": "Chollazos", "c2.d": "Puntuamos cada oferta del 0 al 100. Solo los chollos de verdad llegan arriba.",
  "c3.t": "Mínimo histórico", "c3.d": "Te decimos si ese precio es el más bajo que ha tenido o si es puro postureo.",
  "c4.t": "El Francotirador", "c4.d": "Pega el enlace de un producto, elige tu precio y te avisamos cuando baje.",
  "c5.t": "Avisos al momento", "c5.d": "Cuando empieza una rebaja y antes de que acabe. Sin spam.",
  "c6.t": "Cerca de ti", "c6.d": "Tiendas físicas con rebajas a unos minutos andando.",

  "s.titulo": "Así de fácil",
  "s1": "Elige tus marcas", "s1d": "Nike, Zara, Prozis… las que te flipen.",
  "s2": "PILLA vigila", "s2d": "Rebajas, precios y mínimos, todos los días.",
  "s3": "Te avisa y lo pillas", "s3d": "Al móvil, en el momento justo.",

  "g.titulo": "¿Chollo o postureo",
  "g.desc": "Algunas tiendas suben el precio antes de las rebajas para que el descuento parezca mayor. PILLA guarda el historial y te lo dice claro.",
  "g.habitual": "Precio habitual · 39,90 €",
  "g.sube": "Sube antes de rebajas",
  "g.ahora": "Ahora 15,96 € · mínimo histórico",
  "g.meses": "ene,feb,mar,abr,may,jun",
  "g.nota": "Ejemplo con el historial de un producto.",

  "l.titulo": "Llévatela en el bolsillo",
  "l.qr": "Escanéalo con la cámara del móvil",
  "l1.t": "iPhone", "l1.d": "Ábrela en Safari → Compartir → Añadir a pantalla de inicio.",
  "l2.t": "Android", "l2.d": "Ábrela en Chrome → menú ⋮ → Instalar aplicación.",
  "l3.t": "Sin tienda de apps", "l3.d": "No hay que descargar nada de la App Store. Casi no ocupa y se actualiza sola.",

  "f.titulo": "¿La pillas?",
  "pie.claim": "Pilla el chollo",
  "pie.txt": "PILLA · radar de rebajas",
};

const eu: typeof es = {
  "nav.que": "Zer egiten du",
  "nav.como": "Nola funtzionatzen du",
  "nav.lleva": "Eraman zurekin",
  "nav.abrir": "Deskargatu",

  "h.tag": "Harrapatu aukera, beste inork baino lehen.",
  "h.sub": "Zure denda gogokoenak zaintzen dituen merkealdien radarra. Prezio batek benetan merezi duenean abisatzen dizu.",
  "h.cta": "Deskargatu doan",
  "h.cta2": "Probatu ordenagailuan",
  "h.prueba": "Benetako aplikazioa da: ukitu.",

  "n1.t": "Prozis · −60%", "n1.d": "Inoizko preziorik baxuena. Bihar amaitzen da.",
  "n2.t": "Zara", "n2.d": "Udako merkealdiak bihar hasten dira.",
  "n3.t": "Nike Air Zoom", "n3.d": "71 €-ra jaitsi dira. 119 € ziren.",
  "n4.t": "Frankotiratzailea", "n4.d": "Zure eskuko babesak 35 €-tik behera jaitsi dira.",
  "n5.t": "Sephora", "n5.d": "Hot Days: azken aukera, −25%.",
  "n.ahora": "orain",

  "o.titulo": "Zer egiten du",
  "c1.t": "Merkealdien radarra", "c1.d": "Jarraitu zure dendak eta ikusi begirada batean nor dagoen merkealdietan, noiztik eta noiz arte.",
  "c2.t": "Aukera bikainak", "c2.d": "Eskaintza bakoitzari 0tik 100era bitarteko puntuazioa ematen diogu. Benetako aukerak bakarrik iristen dira gora.",
  "c3.t": "Inoizko baxuena", "c3.d": "Esango dizugu prezio hori inoiz izan duen baxuena den ala itxurakeria hutsa den.",
  "c4.t": "Frankotiratzailea", "c4.d": "Itsatsi produktu baten esteka, aukeratu zure prezioa eta jaisten denean abisatuko dizugu.",
  "c5.t": "Berehalako abisuak", "c5.d": "Merkealdi bat hasten denean eta amaitu aurretik. Spamik gabe.",
  "c6.t": "Zure inguruan", "c6.d": "Merkealdiak dituzten denda fisikoak, oinez minutu gutxira.",

  "s.titulo": "Hain erraza",
  "s1": "Aukeratu zure markak", "s1d": "Nike, Zara, Prozis… gehien gustatzen zaizkizunak.",
  "s2": "PILLAk zaintzen du", "s2d": "Merkealdiak, prezioak eta minimoak, egunero.",
  "s3": "Abisua jaso eta harrapatu", "s3d": "Mugikorrera, une egokian.",

  "g.titulo": "Benetako aukera ala itxurakeria",
  "g.desc": "Denda batzuek prezioa igotzen dute merkealdien aurretik, deskontua handiagoa dirudien. PILLAk prezioen historia gordetzen du eta argi esaten dizu.",
  "g.habitual": "Ohiko prezioa · 39,90 €",
  "g.sube": "Merkealdien aurretik igotzen da",
  "g.ahora": "Orain 15,96 € · inoizko baxuena",
  "g.meses": "urt,ots,mar,api,mai,eka",
  "g.nota": "Produktu baten historiarekin egindako adibidea.",

  "l.titulo": "Eraman poltsikoan",
  "l.qr": "Eskaneatu mugikorreko kamerarekin",
  "l1.t": "iPhone", "l1.d": "Ireki Safarin → Partekatu → Gehitu hasierako pantailan.",
  "l2.t": "Android", "l2.d": "Ireki Chromen → ⋮ menua → Instalatu aplikazioa.",
  "l3.t": "Aplikazio-dendarik gabe", "l3.d": "Ez dago App Storetik ezer deskargatu beharrik. Ia ez du lekurik hartzen eta bere kabuz eguneratzen da.",

  "f.titulo": "Harrapatzen duzu?",
  "pie.claim": "Harrapatu aukera",
  "pie.txt": "PILLA · merkealdien radarra",
};

export const TEXTS: Record<Lang, typeof es> = { es, eu };
export type Key = keyof typeof es;
