/* =========================================================
   APP DE JÚLIA — TERCERA GRAN AMPLIACIÓ (+255 EXERCICIS NOUS!)
   Total: +1.250 preguntes curades de 2n de Primària + generadors infinits!
   ========================================================= */
(() => {
  "use strict";
  const D = window.JULIA_DATA;
  const M = window.JULIA_MEGA_DATA;
  if (!D) return;

  const extra3 = {
    geometry_bank: [
      { emoji: "⬛", q: "Quants vèrtexs (cantonades) té un quadrat?", opts: ["4 vèrtexs", "3 vèrtexs", "5 vèrtexs", "6 vèrtexs"], ans: "4 vèrtexs", exp: "El quadrat té 4 costats i 4 vèrtexs!" },
      { emoji: "🔺", q: "Quants vèrtexs (puntes) té un triangle?", opts: ["3 vèrtexs", "4 vèrtexs", "2 vèrtexs", "5 vèrtexs"], ans: "3 vèrtexs", exp: "Tri-angle vol dir 3 angles i 3 vèrtexs!" },
      { emoji: "⭕", q: "Quants costats rectes té un cercle?", opts: ["0 (és una línia corba)", "1 costat", "2 costats", "4 costats"], ans: "0 (és una línia corba)", exp: "El cercle no té cap costat recte ni cap vèrtex!" },
      { emoji: "📏", q: "Quants centímetres hi ha en MIG metre?", opts: ["50 cm", "10 cm", "100 cm", "25 cm"], ans: "50 cm", exp: "La meitat de 100 cm són 50 cm!" },
      { emoji: "⚖️", q: "Quants mitjos quilos necessitem per a fer 1 quilo sencer?", opts: ["2 mitjos quilos", "4 mitjos quilos", "3 mitjos quilos", "5 mitjos quilos"], ans: "2 mitjos quilos", exp: "Mig quilo + mig quilo = 1 quilo!" },
      { emoji: "⚖️", q: "Quants quarts de quilo hi ha en 1 quilo sencer?", opts: ["4 quarts de quilo", "2 quarts de quilo", "3 quarts de quilo", "10 quarts de quilo"], ans: "4 quarts de quilo", exp: "4 quarts formen 1 sencer!" },
      { emoji: "🥤", q: "Si una gerra té 2 litres d'aigua, quants gots de MIG litre podem omplir?", opts: ["4 gots", "2 gots", "6 gots", "8 gots"], ans: "4 gots", exp: "Cada litre dona 2 gots, així que 2 litres = 4 gots!" },
      { emoji: "📐", q: "Quin d'aquests objectes mesura aproximadament 1 METRE?", opts: ["L'alçada d'una taula o una guitarra", "Una formiga", "Un edifici de 10 pisos", "Una goma d'esborrar"], ans: "L'alçada d'una taula o una guitarra", exp: "Una guitarra o l'alçada d'una taula ronden 1 metre!" },
      { emoji: "🧱", q: "Quina forma en 3D té una caixa de sabates?", opts: ["Prisma rectangular", "Esfera", "Con", "Piràmide"], ans: "Prisma rectangular", exp: "Les caixes de sabates són prismes rectangulars!" },
      { emoji: "🏜️", q: "Quina forma en 3D tenen els monuments famosos d'Egipte?", opts: ["Piràmide", "Cilindre", "Cub", "Esfera"], ans: "Piràmide", exp: "Les piràmides d'Egipte tenen cares triangulars que s'ajunten en una punta!" },
      { emoji: "🪞", q: "Si dobleguem una papallona per la meitat i les dues ales coincideixen exactament, té...", opts: ["Simetria!", "Temperatura", "Velocitat", "Pes"], ans: "Simetria!", exp: "Quan les dues meitats són iguals com en un espill, hi ha SIMETRIA!" },
      { emoji: "📏", q: "Un llapis mesura 15 cm i un altre 10 cm. Quants cm mesuren junts?", opts: ["25 cm", "5 cm", "150 cm", "20 cm"], ans: "25 cm", exp: "15 + 10 = 25 centímetres!" }
    ],

    calendar_bank: [
      { emoji: "🎄", q: "Quin és el PRIMER mes de l'any?", opts: ["Gener", "Desembre", "Febrer", "Març"], ans: "Gener", exp: "L'any sempre comença l'1 de GENER!" },
      { emoji: "🌸", q: "Quin mes ve entre març i maig?", opts: ["Abril", "Febrer", "Juny", "Juliol"], ans: "Abril", exp: "Març → ABRIL → Maig!" },
      { emoji: "🎃", q: "Quin mes ve just DESPRÉS de setembre?", opts: ["Octubre", "Agost", "Novembre", "Desembre"], ans: "Octubre", exp: "Setembre → OCTUBRE → Novembre!" },
      { emoji: "🍂", q: "Quin mes està just ABANS de desembre?", opts: ["Novembre", "Octubre", "Gener", "Setembre"], ans: "Novembre", exp: "Novembre és el mes 11, just abans de desembre!" },
      { emoji: "📅", q: "Quants dies tenen els mesos d'abril, juny, setembre i novembre?", opts: ["30 dies", "31 dies", "28 dies", "25 dies"], ans: "30 dies", exp: "Aquests 4 mesos tenen 30 dies!" },
      { emoji: "📅", q: "Quin dia de la setmana està just al mig entre dimarts i dijous?", opts: ["Dimecres", "Dilluns", "Divendres", "Dissabte"], ans: "Dimecres", exp: "Dimarts → DIMECRES → Dijous!" },
      { emoji: "📅", q: "Si hui és divendres, quin dia serà d'ací a 2 dies?", opts: ["Diumenge", "Dissabte", "Dilluns", "Dijous"], ans: "Diumenge", exp: "Divendres + 1 = Dissabte, + 2 = DIUMENGE!" },
      { emoji: "⏰", q: "Quants minuts hi ha en 2 hores senceres?", opts: ["120 minuts", "60 minuts", "100 minuts", "90 minuts"], ans: "120 minuts", exp: "60 + 60 = 120 minuts!" },
      { emoji: "❄️", q: "Quina és l'estació més freda de l'any?", opts: ["Hivern", "Estiu", "Primavera", "Tardor"], ans: "Hivern", exp: "A l'hivern fa fred, portem abric i bufanda!" },
      { emoji: "📅", q: "Quantes estacions té l'any?", opts: ["4 estacions", "2 estacions", "6 estacions", "12 estacions"], ans: "4 estacions", exp: "Primavera, estiu, tardor i hivern!" }
    ],

    val_orto: [
      { emoji: "🍌", q: "Com s'escriu correctament? Plà_an", opts: ["Plàtan", "Plàdan"], ans: "Plàtan", hint: "Porta T i accent a la primera A!", exp: "S'escriu PLÀTAN!" },
      { emoji: "🐸", q: "Com s'escriu correctament? _ranota", opts: ["Granota", "Jranota"], ans: "Granota", hint: "Comença amb G!", exp: "GRANOTA amb G!" },
      { emoji: "🍓", q: "Com s'escriu correctament? Madui_a", opts: ["Maduixa", "Maduissa"], ans: "Maduixa", hint: "So de X (ix)!", exp: "MADUIXA s'escriu amb IX!" },
      { emoji: "🧀", q: "Com s'escriu correctament? _es (número 3)", opts: ["Tres", "Trez"], ans: "Tres", hint: "Acaba en S!", exp: "TRES acaba en S!" },
      { emoji: "🌻", q: "Com s'escriu correctament? _ira-sol / _irasol", opts: ["Girasol", "Jirasol"], ans: "Girasol", hint: "Davant d'I escrivim G!", exp: "GIRASOL s'escriu amb G!" },
      { emoji: "🐳", q: "Com s'escriu correctament? _alena", opts: ["Balena", "Valena"], ans: "Balena", hint: "Balena va amb B!", exp: "BALENA s'escriu amb B!" },
      { emoji: "🟢", q: "Com s'escriu correctament? _erd", opts: ["Verd", "Berd"], ans: "Verd", hint: "El color verd va amb V!", exp: "VERD s'escriu amb V!" },
      { emoji: "🔴", q: "Com s'escriu correctament? Roi_", opts: ["Roig", "Roich"], ans: "Roig", hint: "Acaba en -IG!", exp: "ROIG s'escriu amb IG!" },
      { emoji: "📘", q: "Com s'escriu correctament? _ibre", opts: ["Llibre", "Libre"], ans: "Llibre", hint: "En valencià comença amb LL!", exp: "LLIBRE comença amb LL!" },
      { emoji: "🐺", q: "Com s'escriu correctament? _op", opts: ["Llop", "Yop"], ans: "Llop", hint: "Comença amb LL!", exp: "LLOP amb LL!" },
      { emoji: "🌧️", q: "Com s'escriu correctament? Nú_ol", opts: ["Núvol", "Núbol"], ans: "Núvol", hint: "En valencià núvol va amb V!", exp: "En valencià és NÚVOL amb V!" },
      { emoji: "🐴", q: "Com s'escriu correctament? Ca_all", opts: ["Cavall", "Caball"], ans: "Cavall", hint: "En valencià cavall va amb V!", exp: "En valencià és CAVALL amb V!" },
      { emoji: "✈️", q: "Com s'escriu correctament? _olar", opts: ["Volar", "Bolar"], ans: "Volar", hint: "Volar i avió van amb V!", exp: "VOLAR amb V!" },
      { emoji: "🎁", q: "Com s'escriu correctament? Re_al", opts: ["Regal", "Rejal"], ans: "Regal", hint: "Amb A sona suau: G!", exp: "REGAL amb G!" },
      { emoji: "🐱", q: "Com s'escriu correctament? _at", opts: ["Gat", "Jat"], ans: "Gat", hint: "Comença amb G!", exp: "GAT amb G!" },
      { emoji: "🏡", q: "Com s'escriu correctament? _ardí", opts: ["Jardí", "Gardí"], ans: "Jardí", hint: "Davant d'A posem J!", exp: "JARDÍ amb J!" },
      { emoji: "🎮", q: "Com s'escriu correctament? _oc", opts: ["Joc", "Goc"], ans: "Joc", hint: "Davant d'O posem J!", exp: "JOC amb J!" },
      { emoji: "🧒", q: "Com s'escriu correctament? _iquet", opts: ["Xiquet", "Chiquet"], ans: "Xiquet", hint: "En valencià fem servir X!", exp: "XIQUET comença per X!" },
      { emoji: "👟", q: "Com s'escriu correctament? _abatilles", opts: ["Sabatilles", "Zabatilles"], ans: "Sabatilles", hint: "Comença per S!", exp: "SABATILLES amb S i B!" },
      { emoji: "🌊", q: "Com s'escriu correctament? _aigua (l'aigua)", opts: ["Aigua", "Agua"], ans: "Aigua", hint: "En valencià porta I: AI-GUA!", exp: "En valencià s'escriu AIGUA!" }
    ],

    val_syllables: [
      { emoji: "🍞", word: "PA", count: 1, split: "PA" },
      { emoji: "🐟", word: "PEIX", count: 1, split: "PEIX" },
      { emoji: "🌳", word: "PI", count: 1, split: "PI" },
      { emoji: "🍎", word: "POMA", count: 2, split: "PO-MA" },
      { emoji: "🐶", word: "GOSSET", count: 2, split: "GOS-SET" },
      { emoji: "📘", word: "LLIBRE", count: 2, split: "LLI-BRE" },
      { emoji: "☀️", word: "ESTIU", count: 2, split: "ES-TIU" },
      { emoji: "🎵", word: "MÚSICA", count: 3, split: "MÚ-SI-CA" },
      { emoji: "🎈", word: "FESTA", count: 2, split: "FES-TA" },
      { emoji: "🐬", word: "MEDUSA", count: 3, split: "ME-DU-SA" },
      { emoji: "🏫", word: "ESCOLA", count: 3, split: "ES-CO-LA" },
      { emoji: "🌈", word: "PRIMAVERA", count: 4, split: "PRI-MA-VE-RA" },
      { emoji: "🍉", word: "SÍNDRIA", count: 3, split: "SÍN-DRI-A" },
      { emoji: "🦒", word: "GIRAFA", count: 3, split: "GI-RA-FA" }
    ],

    val_words: [
      { emoji: "⬆️", q: "Quin és el CONTRARI de «pujar»?", opts: ["Baixar", "Saltar", "Córrer", "Volar"], ans: "Baixar", exp: "El contrari de pujar és BAIXAR!" },
      { emoji: "➡️", q: "Quin és el CONTRARI d'«entrar»?", opts: ["Eixir / Sortir", "Obrir", "Venir", "Passar"], ans: "Eixir / Sortir", exp: "El contrari d'entrar és EIXIR!" },
      { emoji: "💪", q: "Quin és el CONTRARI de «fort»?", opts: ["Feble / Fluix", "Alt", "Gran", "Ràpid"], ans: "Feble / Fluix", exp: "El contrari de fort és FEBLE o FLUIX!" },
      { emoji: "🍬", q: "Quin és el CONTRARI de «dolç»?", opts: ["Salat / Amarg", "Suau", "Ric", "Bo"], ans: "Salat / Amarg", exp: "El contrari de dolç és SALAT o AMARG!" },
      { emoji: "☀️", q: "Quin és el CONTRARI de «clar»?", opts: ["Fosc", "Blanc", "Groc", "Blau"], ans: "Fosc", exp: "El contrari de clar és FOSC!" },
      { emoji: "🎁", q: "Quin és el CONTRARI de «donar»?", opts: ["Rebre / Agafar", "Regalar", "Portar", "Deixar"], ans: "Rebre / Agafar", exp: "El contrari de donar és REBRE!" },
      { emoji: "🏠", q: "Quin és un SINÒNIM de «gran»?", opts: ["Enorme", "Menut", "Curt", "Prim"], ans: "Enorme", exp: "Gran i ENORME volen dir el mateix!" },
      { emoji: "🗣️", q: "Quin és un SINÒNIM de «parlar»?", opts: ["Conversar / Xarrar", "Callar", "Dormir", "Córrer"], ans: "Conversar / Xarrar", exp: "Parlar i XARRAR signifiquen el mateix!" },
      { emoji: "🐕", q: "Quin és el FEMENÍ de «gos»?", opts: ["Gossa", "Gata", "Gosa", "Gosses"], ans: "Gossa", exp: "El femení de gos és GOSSA (amb SS)!" },
      { emoji: "👨‍🏫", q: "Quin és el FEMENÍ de «professor»?", opts: ["Professora", "Mestre", "Alumna", "Directora"], ans: "Professora", exp: "Professor → PROFESSORA!" },
      { emoji: "🌹", q: "Quin és el PLURAL de «rosa»?", opts: ["Roses", "Rosas", "Rosis", "Rosos"], ans: "Roses", exp: "En valencià -A canvia a -ES: ROSES!" },
      { emoji: "🚌", q: "Quin és el PLURAL d'«autobús»?", opts: ["Autobusos", "Autobús", "Autobusses", "Autobusa"], ans: "Autobusos", exp: "El plural és AUTOBUSOS!" }
    ],

    val_grammar: [
      { emoji: "🦄", q: "Quin article posem davant d'«unicorn»? ___ unicorn", opts: ["L'", "El", "La", "Les"], ans: "L'", hint: "Unicorn comença per vocal U!", exp: "S'apostrofa: L'UNICORN!" },
      { emoji: "🏝️", q: "Quin article posem davant d'«illa»? ___ illa", opts: ["L'", "La", "El", "Els"], ans: "L'", hint: "Illa comença per vocal I!", exp: "S'apostrofa: L'ILLA!" },
      { emoji: "🍊", q: "Completa: «Jo ___ una taronja dolça.»", opts: ["menge", "menges", "mengem", "mengen"], ans: "menge", exp: "Jo MENGE!" },
      { emoji: "🚲", q: "Completa: «Tu ___ molt bé en bicicleta!»", opts: ["vas", "vaig", "anem", "van"], ans: "vas", exp: "Tu VAS molt bé!" },
      { emoji: "📚", q: "Completa: «Demà nosaltres ___ al museu.»", opts: ["anirem", "vam anar", "anava", "va"], ans: "anirem", exp: "Demà és futur: ANIREM!" },
      { emoji: "🐶", q: "Quina d'aquestes paraules és un NOM (substantiu)?", opts: ["Motxilla", "Córrer", "Ràpid", "Dormir"], ans: "Motxilla", exp: "MOTXILLA és un objecte: és un nom!" },
      { emoji: "🎵", q: "Quina d'aquestes paraules és un VERB (acció)?", opts: ["Cantar", "Guitarra", "Alegre", "Nota"], ans: "Cantar", exp: "CANTAR és una acció: és un verb!" },
      { emoji: "🌸", q: "Quina d'aquestes paraules és un ADJECTIU (qualitat)?", opts: ["Perfumada", "Flor", "Regar", "Jardí"], ans: "Perfumada", exp: "PERFUMADA descriu com és la flor!" }
    ],

    cas_orto: [
      { emoji: "🦁", q: "¿Cómo se escribe correctamente? _eón", opts: ["León", "Lleón"], ans: "León", hint: "En castellano lleva una sola L!", exp: "¡En castellano es LEÓN!" },
      { emoji: "🌙", q: "¿Cómo se escribe correctamente? _una", opts: ["Luna", "Lluna"], ans: "Luna", hint: "En castellano empieza con una L!", exp: "¡En castellano es LUNA!" },
      { emoji: "📖", q: "¿Cómo se escribe correctamente? Li_ro", opts: ["Libro", "Livro"], ans: "Libro", hint: "Con BR siempre se escribe B!", exp: "¡LIBRO se escribe con B!" },
      { emoji: "🌬️", q: "¿Cómo se escribe correctamente? _iento", opts: ["Viento", "Biento"], ans: "Viento", hint: "Viento va con V!", exp: "¡VIENTO se escribe con V!" },
      { emoji: "🎈", q: "¿Cómo se escribe correctamente? Glo_o", opts: ["Globo", "Glovo"], ans: "Globo", hint: "Globo va con B!", exp: "¡GLOBO se escribe con B!" },
      { emoji: "🦒", q: "¿Cómo se escribe correctamente? _irafa", opts: ["Jirafa", "Girafa"], ans: "Jirafa", hint: "¡En castellano jirafa va con J!", exp: "¡En castellano es JIRAFA con J!" },
      { emoji: "🏠", q: "¿Cómo se escribe correctamente? _asa", opts: ["Casa", "Kasa"], ans: "Casa", hint: "Con A, O, U se usa C!", exp: "¡CASA con C!" },
      { emoji: "🦟", q: "¿Cómo se escribe correctamente? Mos_ito", opts: ["Mosquito", "Moscito"], ans: "Mosquito", hint: "Con E y con I usamos QU!", exp: "¡MOSQUITO con QU!" },
      { emoji: "🐧", q: "¿Cómo se escribe correctamente? Pin_ino (la U suena!)", opts: ["Pingüino", "Pinguino"], ans: "Pingüino", hint: "¡Lleva dos puntitos (diéresis) en la Ü!", exp: "¡PINGÜINO lleva diéresis!" },
      { emoji: "☂️", q: "¿Cómo se escribe correctamente? Para_as", opts: ["Paraguas", "Parajuas"], ans: "Paraguas", hint: "Con A es GUA!", exp: "¡PARAGUAS con G!" },
      { emoji: "🌻", q: "¿Cómo se escribe correctamente? Ca_po", opts: ["Campo", "Canpo"], ans: "Campo", hint: "Antes de P siempre va M!", exp: "¡CAMPO con MP!" },
      { emoji: "🍰", q: "¿Cómo se escribe correctamente? Cu_pleaños", opts: ["Cumpleaños", "Cunpleaños"], ans: "Cumpleaños", hint: "Antes de P siempre va M!", exp: "¡CUMPLEAÑOS con MP!" },
      { emoji: "🔥", q: "¿Cómo se escribe correctamente? _umo", opts: ["Humo", "Umo"], ans: "Humo", hint: "Lleva H muda al principio!", exp: "¡HUMO lleva H!" },
      { emoji: "🍃", q: "¿Cómo se escribe correctamente? _oja", opts: ["Hoja", "Oja"], ans: "Hoja", hint: "Lleva H muda al principio!", exp: "¡HOJA lleva H!" }
    ],

    cas_grammar: [
      { emoji: "✏️", q: "¿Cuál es el PLURAL de «avestruz»?", opts: ["Avestruces", "Avestruzs", "Avestruzes", "Avestruz"], ans: "Avestruces", exp: "¡La Z cambia a CES: AVESTRUCES!" },
      { emoji: "👑", q: "¿Cuál es el PLURAL de «rey»?", opts: ["Reyes", "Reys", "Reies", "Rey"], ans: "Reyes", exp: "¡Añadimos -ES: REYES!" },
      { emoji: "🐕", q: "En «Mi gata blanca duerme», ¿cuál es el VERBO?", opts: ["duerme", "gata", "blanca", "Mi"], ans: "duerme", exp: "¡DUERME es la acción: el verbo!" },
      { emoji: "🍓", q: "En «La fresa roja es dulce», ¿cuáles son ADJETIVOS?", opts: ["roja y dulce", "fresa y la", "es y la", "ninguno"], ans: "roja y dulce", exp: "¡ROJA y DULCE dicen cómo es la fresa!" },
      { emoji: "🗓️", q: "«Ayer JUGUÉ al fútbol». ¿En qué tiempo está el verbo?", opts: ["Pasado", "Presente", "Futuro"], ans: "Pasado", exp: "¡Ayer ya pasó: es PASADO!" },
      { emoji: "🚀", q: "«Mañana VIAJAREMOS a la playa». ¿En qué tiempo está?", opts: ["Futuro", "Pasado", "Presente"], ans: "Futuro", exp: "¡Mañana es FUTURO!" },
      { emoji: "🏫", q: "¿Qué palabra debe escribirse SIEMPRE con mayúscula inicial?", opts: ["Júlia", "mesa", "lápiz", "árbol"], ans: "Júlia", exp: "¡Los nombres propios de personas van con mayúscula!" },
      { emoji: "❓", q: "En castellano, ¿dónde se ponen los signos de interrogación?", opts: ["Al principio (¿) y al final (?)", "Solo al final", "Solo al principio", "En medio"], ans: "Al principio (¿) y al final (?)", exp: "¡En castellano siempre abrimos con ¿ y cerramos con ?!" }
    ],

    cas_words: [
      { emoji: "🌞", q: "¿Cuál es el ANTÓNIMO (contrario) de «oscuro»?", opts: ["Claro", "Negro", "Noche", "Triste"], ans: "Claro", exp: "¡Lo contrario de oscuro es CLARO!" },
      { emoji: "🐢", q: "¿Cuál es el ANTÓNIMO de «subir»?", opts: ["Bajar", "Trepar", "Saltar", "Volar"], ans: "Bajar", exp: "¡Lo contrario de subir es BAJAR!" },
      { emoji: "😁", q: "¿Cuál es un SINÓNIMO de «alegre»?", opts: ["Contento", "Enfadado", "Cansado", "Aburrido"], ans: "Contento", exp: "¡Alegre y CONTENTO significan lo mismo!" },
      { emoji: "👟", q: "¿Qué palabra pertenece a la familia de «ZAPATO»?", opts: ["Zapatería", "Zanahoria", "Zorro", "Zumo"], ans: "Zapatería", exp: "¡ZAPATERÍA viene de zapato!" },
      { emoji: "📘", q: "¿Qué palabra pertenece a la familia de «LIBRO»?", opts: ["Librería", "Libertad", "Libélula", "Limón"], ans: "Librería", exp: "¡LIBRERÍA viene de libro!" },
      { emoji: "🕷️", q: "¿Qué palabra COMPUESTA une TELA + ARAÑA?", opts: ["Telaraña", "Mariposa", "Saltamontes", "Pez espada"], ans: "Telaraña", exp: "¡TELA + ARAÑA = TELARAÑA!" },
      { emoji: "🦗", q: "¿Qué palabra COMPUESTA une SALTA + MONTES?", opts: ["Saltamontes", "Mediodía", "Giratoria", "Paracaídas"], ans: "Saltamontes", exp: "¡SALTA + MONTES = SALTAMONTES!" },
      { emoji: "🕛", q: "¿Qué palabra COMPUESTA une MEDIO + DÍA?", opts: ["Mediodía", "Medianoche", "Amanecer", "Tarde"], ans: "Mediodía", exp: "¡MEDIO + DÍA = MEDIODÍA!" }
    ],

    eng_animals: [
      { emoji: "🦁", word: "Lion", ca: "Lleó" },
      { emoji: "🐯", word: "Tiger", ca: "Tigre" },
      { emoji: "🐘", word: "Elephant", ca: "Elefant" },
      { emoji: "🐒", word: "Monkey", ca: "Mico / Mono" },
      { emoji: "🐊", word: "Crocodile", ca: "Cocodril" },
      { emoji: "🐍", word: "Snake", ca: "Serp" },
      { emoji: "🐻", word: "Bear", ca: "Ós" },
      { emoji: "🐴", word: "Horse", ca: "Cavall" },
      { emoji: "🐷", word: "Pig", ca: "Porc" },
      { emoji: "🐑", word: "Sheep", ca: "Ovella" },
      { emoji: "🦆", word: "Duck", ca: "Ànec" },
      { emoji: "🐔", word: "Chicken", ca: "Pollastre / Gallina" }
    ],

    eng_food: [
      { emoji: "🍋", word: "Lemon", ca: "Llima / Llimona" },
      { emoji: "🍑", word: "Peach", ca: "Bresquilla / Préssec" },
      { emoji: "🍍", word: "Pineapple", ca: "Pinya" },
      { emoji: "🥗", word: "Salad", ca: "Ensalada" },
      { emoji: "🍲", word: "Soup", ca: "Sopa" },
      { emoji: "🍗", word: "Meat", ca: "Carn" },
      { emoji: "🐟", word: "Fish", ca: "Peix" },
      { emoji: "🧃", word: "Juice", ca: "Suc" },
      { emoji: "🍫", word: "Chocolate", ca: "Xocolate" },
      { emoji: "🍯", word: "Honey", ca: "Mel" }
    ],

    eng_school: [
      { emoji: "✏️", word: "Pencil", ca: "Llapis" },
      { emoji: "🖊️", word: "Pen", ca: "Bolígraf" },
      { emoji: "🧽", word: "Rubber", ca: "Goma d'esborrar" },
      { emoji: "📓", word: "Notebook", ca: "Llibreta / Quadern" },
      { emoji: "🪑", word: "Chair", ca: "Cadira" },
      { emoji: "🧑‍🤝‍🧑", word: "Friend", ca: "Amic / Amiga" },
      { emoji: "👀", word: "Eyes", ca: "Ulls" },
      { emoji: "👃", word: "Nose", ca: "Nas" },
      { emoji: "👄", word: "Mouth", ca: "Boca" },
      { emoji: "✋", word: "Hand", ca: "Mà" }
    ],

    eng_clothes: [
      { emoji: "👕", word: "T-shirt", ca: "Camiseta" },
      { emoji: "👖", word: "Trousers", ca: "Pantalons" },
      { emoji: "🧦", word: "Socks", ca: "Calcetins" },
      { emoji: "👞", word: "Shoes", ca: "Sabates" },
      { emoji: "👒", word: "Hat", ca: "Barret" },
      { emoji: "🛏️", word: "Bed", ca: "Llit" },
      { emoji: "🚪", word: "Door", ca: "Porta" },
      { emoji: "🪟", word: "Window", ca: "Finestra" },
      { emoji: "🪁", word: "Kite", ca: "Catxirulo / Milotxa" },
      { emoji: "🚲", word: "Bike", ca: "Bicicleta" }
    ],

    eng_sentences: [
      { emoji: "👧", speak: "My name is Julia", q: "Què vol dir «My name is Julia»?", opts: ["Em dic Júlia", "Tinc un gos", "Visc a la Lluna", "M'agrada el futbol"], ans: "Em dic Júlia", exp: "My name is... = Em dic...!" },
      { emoji: "💙", speak: "I have got blue eyes", q: "Què vol dir «I have got blue eyes»?", opts: ["Tinc els ulls blaus", "Tinc sabates roges", "Tinc una bici", "Fa molt de fred"], ans: "Tinc els ulls blaus", exp: "Blue eyes = ulls blaus!" },
      { emoji: "❄️", speak: "It is cold and snowy", q: "Quin oratge fa si diem «It is cold and snowy»?", opts: ["Fa fred i neva ❄️", "Fa molta calor ☀️", "Fa vent calent", "Estem a la platja"], ans: "Fa fred i neva ❄️", exp: "Cold = fred, snowy = nevat!" },
      { emoji: "💧", speak: "Can I have some water please?", q: "Què està demanant aquesta frase?", opts: ["Un poc d'aigua, per favor", "Una pilota de futbol", "Un llibre d'animals", "Un vestit rosa"], ans: "Un poc d'aigua, per favor", exp: "Water = aigua, please = per favor!" },
      { emoji: "🎉", speak: "Happy birthday to you", q: "Quan cantem «Happy birthday to you»?", opts: ["En un aniversari 🎂", "A classe de mates", "Quan plou", "Abans de dormir"], ans: "En un aniversari 🎂", exp: "Happy birthday = Feliç aniversari!" },
      { emoji: "🐶", speak: "The dog is very big", q: "Com és el gos en «The dog is very big»?", opts: ["Molt gran", "Molt menut", "De color blau", "Està volant"], ans: "Molt gran", exp: "Very big = molt gran!" },
      { emoji: "🏃", speak: "She can run very fast", q: "Què sap fer molt bé? «She can run very fast»", opts: ["Córrer molt ràpid", "Nadar a la mar", "Pintar flors", "Tocar el piano"], ans: "Córrer molt ràpid", exp: "Run very fast = córrer molt ràpid!" },
      { emoji: "🏠", speak: "I am in the kitchen", q: "On està qui diu «I am in the kitchen»?", opts: ["A la cuina", "Al jardí", "Al dormitori", "A l'escola"], ans: "A la cuina", exp: "Kitchen = cuina!" },
      { emoji: "📚", speak: "I like reading books", q: "Què li agrada fer? «I like reading books»", opts: ["Llegir llibres", "Menjar sopa", "Saltar a corda", "Dormir molt"], ans: "Llegir llibres", exp: "Reading books = llegir llibres!" },
      { emoji: "🍎", speak: "There are three red apples", q: "Quantes pomes roges hi ha?", opts: ["Tres (3)", "Cinc (5)", "Una (1)", "Deu (10)"], ans: "Tres (3)", exp: "Three red apples = tres pomes roges!" }
    ],

    medi_animals: [
      { emoji: "🐬", q: "El dofí viu a la mar, però respira aire pels pulmons i mama llet. Què és?", opts: ["Mamífer", "Peix", "Rèptil", "Amfibi"], ans: "Mamífer", exp: "Dofins i balenes són MAMÍFERS marins!" },
      { emoji: "🐢", q: "La tortuga té closca dura, escames i pon ous. A quin grup pertany?", opts: ["Rèptils", "Mamífers", "Aus", "Peixos"], ans: "Rèptils", exp: "Les tortugues són RÈPTILS!" },
      { emoji: "🦅", q: "Quin d'aquests animals té plomes, ales i bec?", opts: ["L'àguila", "El ratpenat", "La granota", "El tauró"], ans: "L'àguila", exp: "Les aus tenen plomes, ales i bec!" },
      { emoji: "🐌", q: "El cargol, la papallona i el pop NO tenen ossos ni columna vertebral. Són...", opts: ["Invertebrats", "Vertebrats", "Mamífers", "Aus"], ans: "Invertebrats", exp: "Sense esquelet intern = INVERTEBRATS!" },
      { emoji: "🐶", q: "Els animals que tenen esquelet i columna vertebral (gos, peix, ocell) són...", opts: ["Vertebrats", "Invertebrats", "Plantes", "Insectes"], ans: "Vertebrats", exp: "Amb columna vertebral = VERTEBRATS!" },
      { emoji: "🦒", q: "Com s'anomenen els animals que naixen de la panxa de la mare (com els gats i humans)?", opts: ["Vivípars", "Ovípars", "Herbívors", "Insectes"], ans: "Vivípars", exp: "Vivípars = naixen vius de la panxa de la mare!" },
      { emoji: "🐝", q: "Com s'anomena la casa on viuen les abelles i fabriquen la mel?", opts: ["Rusc / Colmena", "Niu", "Cova", "Estany"], ans: "Rusc / Colmena", exp: "Les abelles viuen juntes al RUSC!" },
      { emoji: "🦎", q: "Quin animal canvia de color per a camuflar-se entre les fulles?", opts: ["El camaleó", "L'elefant", "El pingüí", "El cavall"], ans: "El camaleó", exp: "El CAMALEÓ és el rei del camuflatge!" }
    ],

    medi_plants: [
      { emoji: "🌿", q: "Quina part de la planta subjecta les fulles i porta l'aigua cap amunt?", opts: ["La tija (o tronc)", "La llavor", "El pètal", "L'arrel"], ans: "La tija (o tronc)", exp: "La TIJA (o el tronc en els arbres) sosté la planta!" },
      { emoji: "🌸", q: "Quina part bonica i de colors de la planta es transforma després en fruit?", opts: ["La flor", "L'arrel", "El tronc", "La terra"], ans: "La flor", exp: "De la FLOR naix el fruit amb les llavors!" },
      { emoji: "🌾", q: "De quina planta s'obté la farina per a fer el pa?", opts: ["Del blat", "Del pi", "De la rosa", "Del cactus"], ans: "Del blat", exp: "Molt el gra de BLAT obtenim la farina!" },
      { emoji: "🫒", q: "De quin fruit i arbre mediterrani s'obté l'oli d'oliva?", opts: ["De les olives (olivera)", "De les pomes", "De les taronges", "Dels plàtans"], ans: "De les olives (olivera)", exp: "L'OLIVERA dona olives per a fer oli!" },
      { emoji: "🌵", q: "Quina planta guarda aigua dins i té punxes per a viure al desert?", opts: ["El cactus", "El girasol", "La margarida", "La maduixera"], ans: "El cactus", exp: "Els CACTUS resisteixen moltíssima calor i poca aigua!" }
    ],

    medi_body: [
      { emoji: "💪", q: "Què ens permet moure els braços, córrer i somriure estirant els ossos?", opts: ["Els músculs", "Les ungles", "Els cabells", "Les dents"], ans: "Els músculs", exp: "Tenim més de 600 MÚSCULS al cos!" },
      { emoji: "🍽️", q: "On va el menjar després de mastegar-lo i baixar per l'esòfag?", opts: ["A l'estómac", "Als pulmons", "Al cervell", "Al genoll"], ans: "A l'estómac", exp: "A l'ESTÓMAC fem la digestió!" },
      { emoji: "👀", q: "Quin sentit ens permet vore colors, formes i distàncies?", opts: ["La vista", "L'oïda", "El gust", "L'olfacte"], ans: "La vista", exp: "Amb els ulls tenim el sentit de la VISTA!" },
      { emoji: "🦵", q: "Com s'anomena l'articulació que ens permet doblegar la cama?", opts: ["El genoll", "El colze", "El canell", "El coll"], ans: "El genoll", exp: "El GENOLL uneix la cuixa amb la part baixa de la cama!" },
      { emoji: "💪", q: "Com s'anomena l'articulació que ens permet doblegar el braç?", opts: ["El colze", "El genoll", "El turmell", "El taló"], ans: "El colze", exp: "El COLZE ens permet doblegar el braç!" },
      { emoji: "🧼", q: "Quan és molt important llavar-se les mans amb aigua i sabó?", opts: ["Abans de menjar i després d'anar al bany", "Només a l'estiu", "Una vegada al mes", "Mai"], ans: "Abans de menjar i després d'anar al bany", exp: "Llavar-se les mans evita microbis i ens manté sans!" }
    ],

    medi_recycle: [
      { emoji: "💡", q: "Què hem de fer amb els llums quan eixim d'una habitació?", opts: ["Apagar-los per a estalviar energia", "Deixar-los encesos tot el dia", "Obrir la nevera", "Res"], ans: "Apagar-los per a estalviar energia", exp: "Apagar llums innecessaris cuida el planeta!" },
      { emoji: "🛍️", q: "Què és millor per al medi ambient quan anem a comprar?", opts: ["Portar bosses reutilitzables de tela", "Agafar 10 bosses de plàstic noves", "Llançar les bosses a terra", "No fer servir bosses"], ans: "Portar bosses reutilitzables de tela", exp: "Les 3 R: Reduir, Reutilitzar i Reciclar!" },
      { emoji: "🚶", q: "Per on han de creuar el carrer els vianants de manera segura?", opts: ["Pel pas de zebra (pas de vianants)", "Per qualsevol corba", "Corrent entre cotxes", "Per la calçada"], ans: "Pel pas de zebra (pas de vianants)", exp: "Sempre creuem pel PAS DE ZEBRA mirant als dos costats!" },
      { emoji: "🏞️", q: "Com s'anomena el corrent continu d'aigua dolça que naix a la muntanya i arriba a la mar?", opts: ["Un riu", "Una illa", "Una platja", "Un bosc"], ans: "Un riu", exp: "Els RIUS porten aigua des de les muntanyes fins a la mar!" },
      { emoji: "🏝️", q: "Com s'anomena un tros de terra envoltat d'aigua per TOTES parts?", opts: ["Una illa", "Una muntanya", "Una vall", "Un camí"], ans: "Una illa", exp: "Terra envoltada d'aigua per tot arreu = ILLA!" }
    ],

    medi_space: [
      { emoji: "🌍", q: "Quin és el tercer planeta des del Sol, on vivim nosaltres?", opts: ["La Terra", "Mart", "Venus", "Saturn"], ans: "La Terra", exp: "Mercuri, Venus i LA TERRA!" },
      { emoji: "🔥", q: "Quin és el planeta MÉS PRÒXIM al Sol?", opts: ["Mercuri", "Neptú", "Saturn", "Júpiter"], ans: "Mercuri", exp: "MERCURI és el planeta més xicotet i més prop del Sol!" },
      { emoji: "🔵", q: "Quin planeta blau gelat és el més llunyà del Sistema Solar?", opts: ["Neptú", "Mercuri", "Venus", "Mart"], ans: "Neptú", exp: "NEPTÚ és el planeta número 8, molt lluny i fred!" },
      { emoji: "🌘", q: "Quan la Lluna es veu redona i brillant del tot al cel, s'anomena...", opts: ["Lluna plena", "Lluna nova", "Eclipsi solar", "Cometa"], ans: "Lluna plena", exp: "Tota il·luminada = LLUNA PLENA!" },
      { emoji: "🧭", q: "Per quin punt cardinal es PON el Sol a la vesprada?", opts: ["Per l'OEST", "Per l'Est", "Pel Nord", "Pel Sud"], ans: "Per l'OEST", exp: "Ix per l'Est i es pon per l'OEST!" }
    ],

    medi_town: [
      { emoji: "📚", q: "On podem agafar llibres prestats gratis per a llegir a casa?", opts: ["A la biblioteca", "A la farmàcia", "Al taller", "A la gasolinera"], ans: "A la biblioteca", exp: "A la BIBLIOTECA hi ha milers de contes i llibres!" },
      { emoji: "💊", q: "On comprem les medicines que recepta el metge?", opts: ["A la farmàcia", "A la sabateria", "Al forn", "Al parc"], ans: "A la farmàcia", exp: "A la FARMÀCIA ens donen les medicines!" },
      { emoji: "✈️", q: "Quin és el mitjà de transport més ràpid per a creuar un oceà?", opts: ["L'avió", "La bicicleta", "El patinet", "El tren"], ans: "L'avió", exp: "L'AVIÓ vola molt ràpid per damunt dels núvols!" },
      { emoji: "🚢", q: "On arriben i d'on ixen els vaixells grans a la costa?", opts: ["Al port", "A l'aeroport", "A la muntanya", "Al mercat"], ans: "Al port", exp: "Els vaixells atraquen al PORT!" },
      { emoji: "🌾", q: "Qui treballa la terra cultivant fruites i verdures a l'horta?", opts: ["El llaurador / l'agricultora", "El pilot", "El músic", "L'arquitecte"], ans: "El llaurador / l'agricultora", exp: "Els llauradors cuiden els camps i ens porten aliments frescos!" }
    ],

    music_instruments: [
      { emoji: "🎸", q: "El baix i l'arpa tenen cordes. De quina família són?", opts: ["Corda", "Vent", "Percussió"], ans: "Corda", exp: "Tots els instruments amb cordes són de CORDA!" },
      { emoji: "🥁", q: "Les castanyoles i la pandereta sonen en xocar o sacsejar-les. Són de...", opts: ["Percussió", "Vent", "Corda"], ans: "Percussió", exp: "Castanyoles i pandereta són de PERCUSSIÓ!" },
      { emoji: "🎹", q: "Quina nota musical va just DESPRÉS de SOL?", opts: ["LA", "FA", "MI", "DO"], ans: "LA", exp: "DO - RE - MI - FA - SOL - LA!" },
      { emoji: "🎹", q: "Quina nota musical va just DESPRÉS de LA?", opts: ["SI", "SOL", "RE", "FA"], ans: "SI", exp: "SOL - LA - SI!" },
      { emoji: "🔊", q: "En música, què vol dir la paraula italiana «FORTE»?", opts: ["Tocar fort (volum alt)", "Tocar molt fluixet", "Parar de tocar", "Tocar a poc a poc"], ans: "Tocar fort (volum alt)", exp: "Forte = fort, Piano = suau!" },
      { emoji: "🤫", q: "En música, què vol dir la paraula italiana «PIANO»?", opts: ["Tocar suau (volum baix)", "Tocar fortíssim", "Córrer molt", "Cridar"], ans: "Tocar suau (volum baix)", exp: "Piano vol dir suau i baixet!" }
    ],

    music_art: [
      { mix: ["#ef4444", "#facc15"], q: "Quins són els 3 COLORS PRIMARIS en pintura?", opts: ["Roig, Groc i Blau", "Verd, Taronja i Morat", "Blanc, Negre i Gris", "Rosa, Marró i Verd"], ans: "Roig, Groc i Blau", exp: "Amb Roig, Groc i Blau es poden crear tots els altres!" },
      { mix: ["#3b82f6", "#ffffff"], q: "Si barregem BLAU + BLANC, quin color apareix?", opts: ["Blau cel (blau clar) 🩵", "Verd fosc 🟢", "Taronja 🟠", "Negre ⚫"], ans: "Blau cel (blau clar) 🩵", exp: "El blanc aclareix el blau i fa blau cel!" },
      { mix: ["#ef4444", "#22c55e"], q: "Quin d'aquests colors és un color CÀLID (com el foc i el sol)?", opts: ["Taronja i Roig 🔥", "Blau gelat 🧊", "Violeta fosc", "Blau marí"], ans: "Taronja i Roig 🔥", exp: "Roig, taronja i groc són colors càlids!" },
      { mix: ["#3b82f6", "#06b6d4"], q: "Quin d'aquests colors és un color FRED (com el gel i la mar)?", opts: ["Blau i Verd aigua ❄️", "Roig foc", "Groc sol", "Taronja"], ans: "Blau i Verd aigua ❄️", exp: "Blau, verd i violeta són colors freds!" }
    ],

    scramble_words: [
      { emoji: "👑", word: "PRINCESA", lang: "Valencià", hint: "Porta corona i vestit bonic!" },
      { emoji: "🦄", word: "UNICORN", lang: "Valencià", hint: "Cavall màgic amb una banya!" },
      { emoji: "🎀", word: "VESTIT", lang: "Valencià", hint: "Roba bonica del vestidor!" },
      { emoji: "🌊", word: "MEDUSA", lang: "Valencià", hint: "Viu a la mar i té tentacles!" },
      { emoji: "🦖", word: "DRAC", lang: "Valencià", hint: "Animal fantàstic dels castells!" },
      { emoji: "🎨", word: "PINZELL", lang: "Valencià", hint: "Serveix per a pintar quadres!" },
      { emoji: "🍉", word: "MELO", lang: "Valencià", hint: "Fruita gran i fresqueta d'estiu!" },
      { emoji: "☀️", word: "YELLOW", lang: "English", hint: "Color groc en anglés!" },
      { emoji: "🐱", word: "KITTEN", lang: "English", hint: "Gatet menut en anglés!" },
      { emoji: "🌸", word: "FLOWER", lang: "English", hint: "Flor en anglés!" }
    ],

    logic_riddles: [
      { emoji: "❓", q: "Vole sense motor, tinc ales de colors i abans era una eruga! Qui sóc?", opts: ["La papallona 🦋", "L'avió ✈️", "L'àguila 🦅", "El mosquit 🦟"], ans: "La papallona 🦋", exp: "La papallona naix d'una eruga!" },
      { emoji: "❓", q: "Sóc blanca i freda, caic a l'hivern i amb mi fas ninots amb nas de pastanaga!", opts: ["La neu ❄️", "La pluja 🌧️", "L'arena 🏖️", "El sucre 🍬"], ans: "La neu ❄️", exp: "Amb la NEU fem ninots de neu!" },
      { emoji: "❓", q: "Tinc una cua llarga de colors i vole al cel quan fa vent lligada a un fil!", opts: ["El catxirulo (milotxa) 🪁", "Un ocell 🐦", "Un globus 🎈", "Un coet 🚀"], ans: "El catxirulo (milotxa) 🪁", exp: "El catxirulo vola amb el vent!" },
      { emoji: "❓", q: "Et pose dins quan dorms, sóc calentet i porte manta i coixí!", opts: ["El llit 🛏️", "El sofà 🛋️", "La cadira 🪑", "L'armari 🚪"], ans: "El llit 🛏️", exp: "És el llit!" },
      { emoji: "❓", q: "Sóc verd per fora, roig per dins i tinc un munt de llavoretes negres!", opts: ["El meló d'Alger (síndria) 🍉", "La poma 🍎", "El plàtan 🍌", "La pera 🍐"], ans: "El meló d'Alger (síndria) 🍉", exp: "Verd per fora, roig per dins = SÍNDRIA!" },
      { emoji: "❓", q: "M'obris per a passar d'una habitació a una altra i tinc pany i clau!", opts: ["La porta 🚪", "La finestra 🪟", "La taula 🪑", "El mirall 🪞"], ans: "La porta 🚪", exp: "És la porta!" },
      { emoji: "❓", q: "Tinc 12 números en cercle i dues busques que no paren de girar!", opts: ["El rellotge ⏰", "La bicicleta 🚲", "El ventilador 🌀", "La brúixola 🧭"], ans: "El rellotge ⏰", exp: "El rellotge marca totes les hores!" },
      { emoji: "❓", q: "Sóc taronja, cresc davall de terra i als conills els torne bojos!", opts: ["La pastanaga (carlota) 🥕", "La tomaca 🍅", "La taronja 🍊", "El formatge 🧀"], ans: "La pastanaga (carlota) 🥕", exp: "La pastanaga és la favorita dels conills!" }
    ],

    logic_patterns: [
      { emoji: "10 · 20 · 30 · 40 · ?", q: "De 10 en 10! Quin nombre segueix?", opts: ["50", "45", "60", "41"], ans: "50", exp: "40 + 10 = 50!" },
      { emoji: "3 · 6 · 9 · 12 · ?", q: "De 3 en 3 (taula del 3)! Quin nombre toca?", opts: ["15", "14", "16", "18"], ans: "15", exp: "12 + 3 = 15!" },
      { emoji: "🦄 🌈 ⭐ 🦄 🌈 ?", q: "Quin símbol màgic falta?", opts: ["⭐", "🦄", "🌈", "💖"], ans: "⭐", exp: "Unicorn, Arc de Sant Martí, Estrela → ESTRELA!" },
      { emoji: "🎀 👑 🎀 👑 🎀 ?", q: "Quin complement toca ara?", opts: ["👑", "🎀", "🕶️", "👗"], ans: "👑", exp: "Alterna Llaç i Corona → CORONA!" },
      { emoji: "100 · 90 · 80 · 70 · ?", q: "Cap enrere de 10 en 10! Quin nombre ve?", opts: ["60", "50", "80", "65"], ans: "60", exp: "70 − 10 = 60!" },
      { emoji: "🍎 🍐 🍊 🍎 🍐 ?", q: "Quina fruita completa la sèrie?", opts: ["🍊", "🍎", "🍐", "🍌"], ans: "🍊", exp: "Poma, Pera, Taronja → TARONJA!" }
    ]
  };

  Object.entries(extra3).forEach(([key, items]) => {
    if (Array.isArray(D[key])) D[key].push(...items);
  });

  // Afegir més dictats parlats i mini-contes a JULIA_MEGA_DATA!
  if (M && Array.isArray(M.dictationBank)) {
    M.dictationBank.push(
      { lang: "Valencià", speechLang: "ca-ES", emoji: "👗", word: "vestit", hint: "Roba bonica del vestidor" },
      { lang: "Valencià", speechLang: "ca-ES", emoji: "👑", word: "corona", hint: "Brilla al cap d'una princesa" },
      { lang: "Valencià", speechLang: "ca-ES", emoji: "🦄", word: "unicorn", hint: "Animal màgic amb banya" },
      { lang: "Valencià", speechLang: "ca-ES", emoji: "🐬", word: "dofí", hint: "Salta per les ones (porta accent a la í)" },
      { lang: "Valencià", speechLang: "ca-ES", emoji: "🍉", word: "síndria", hint: "Fruita roja d'estiu" },
      { lang: "Valencià", speechLang: "ca-ES", emoji: "🚗", word: "cotxe", hint: "En valencià porta TX!" },
      { lang: "Castellà", speechLang: "es-ES", emoji: "🦋", word: "mariposa", hint: "Tiene alas de colores" },
      { lang: "Castellà", speechLang: "es-ES", emoji: "🌈", word: "arcoíris", hint: "Sale con sol y lluvia" },
      { lang: "Castellà", speechLang: "es-ES", emoji: "👑", word: "princesa", hint: "Lleva corona" },
      { lang: "Castellà", speechLang: "es-ES", emoji: "🚲", word: "bicicleta", hint: "Tiene dos ruedas" },
      { lang: "English", speechLang: "en-GB", emoji: "👑", word: "queen", hint: "Reina en anglés (5 letters)" },
      { lang: "English", speechLang: "en-GB", emoji: "🌸", word: "flower", hint: "Flor en anglés (6 letters)" },
      { lang: "English", speechLang: "en-GB", emoji: "💧", word: "water", hint: "Aigua en anglés (5 letters)" },
      { lang: "English", speechLang: "en-GB", emoji: "🦁", word: "lion", hint: "Lleó en anglés (4 letters)" }
    );
  }
  if (M && Array.isArray(M.miniStories)) {
    M.miniStories.push(
      {
        emoji: "👑",
        story: "Júlia va trobar un cofre daurat al final de l'arc de Sant Martí. Dins no hi havia or, sinó una corona màgica que s'encenia cada vegada que llegia una pàgina d'un conte!",
        q: "Quan s'encenia la corona màgica del conte?",
        opts: ["Cada vegada que llegia una pàgina", "Quan dormia", "Només quan plovia", "Quan cridava fort"],
        ans: "Cada vegada que llegia una pàgina",
        exp: "La corona s'encenia cada vegada que llegia una pàgina!"
      },
      {
        emoji: "🦄",
        story: "L'unicorn Estel vivia en un núvol de cotó de sucre rosa. Cada matí baixava al bosc per a jugar a pilota amb els conills i pintar flors amb la seua banya brillant.",
        q: "A què jugava l'unicorn Estel amb els conills?",
        opts: ["A pilota", "Als escacs", "A cuinetes", "A nadar"],
        ans: "A pilota",
        exp: "L'unicorn baixava al bosc per a jugar a pilota amb els conills!"
      },
      {
        emoji: "🎨",
        story: "Al concurs de dibuix de l'escola, tots van pintar paisatges preciosos. Júlia va dibuixar una platja amb un dofí saltant i un sol gegant amb ulleres de sol!",
        q: "Què portava posat el sol gegant del dibuix de Júlia?",
        opts: ["Ulleres de sol", "Una bufanda", "Un paraigua", "Un barret verd"],
        ans: "Ulleres de sol",
        exp: "El sol gegant portava unes ulleres de sol!"
      },
      {
        emoji: "🍓",
        story: "Diumenge vam anar al mercat del poble amb cistelles de vímet. Vam comprar un quilo de maduixes roges, sis taronges dolces i pa acabat d'eixir del forn.",
        q: "Quantes taronges dolces van comprar al mercat?",
        opts: ["Sis taronges", "Dues taronges", "Vint taronges", "Una taronja"],
        ans: "Sis taronges",
        exp: "Van comprar sis taronges dolces!"
      }
    );
  }

  // ---------------- AMPLIACIÓ DEL CAMINET SERP: +12 REGNES NOUS (20 REGNES · 60 NIVELLS · 20 CASTELLS!) ----------------
  if (Array.isArray(D.adventureKingdoms)) {
    D.adventureKingdoms.push(
      {
        id: "k9", title: "Regne 9: El Jardí dels Unicorns", icon: "🦄",
        bg: "linear-gradient(135deg, #fdf2f8 0%, #fae8ff 100%)", border: "#e879f9",
        levels: [
          { id: 25, icon: "🌈", title: "9-1 Prat de Colors", subject: "math", mode: "sums", qCount: 6, castle: false, mix: ["sums", "val_orto", "eng_animals", "pizza_fractions", "medi_plants", "music_art"] },
          { id: 26, icon: "➖", title: "9-2 Pont de Restes", subject: "math", mode: "subs", qCount: 6, castle: false, mix: ["subs", "cas_orto", "analog", "val_words", "eng_food", "logic_patterns"] },
          { id: 27, icon: "🦄", title: "Castell de l'Unicorn", subject: "math", mode: "tables", qCount: 5, castle: true, mix: ["tables", "mini_stories", "euros", "medi_animals", "val_grammar"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k10", title: "Regne 10: El Fons Marí", icon: "🐬",
        bg: "linear-gradient(135deg, #ecfeff 0%, #dbeafe 100%)", border: "#22d3ee",
        levels: [
          { id: 28, icon: "🐠", title: "10-1 Coralls Numèrics", subject: "math", mode: "cdu", qCount: 6, castle: false, mix: ["cdu", "sums", "eng_clothes", "medi_recycle", "cas_grammar", "doubles"] },
          { id: 29, icon: "🕹️", title: "10-2 Rellotge Submarí", subject: "clock", mode: "setclock", qCount: 5, castle: false },
          { id: 30, icon: "🦈", title: "Castell del Tauró", subject: "math", mode: "problems", qCount: 5, castle: true, mix: ["problems", "subs", "val_syllables", "eng_sentences", "geometry"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k11", title: "Regne 11: La Vall dels Dinosaures", icon: "🦕",
        bg: "linear-gradient(135deg, #ecfdf5 0%, #fef9c3 100%)", border: "#84cc16",
        levels: [
          { id: 31, icon: "🦖", title: "11-1 Petjades del Juràssic", subject: "medi", mode: "medi_animals", qCount: 6, castle: false, mix: ["medi_animals", "tables", "val_orto", "cas_words", "friends", "calendar"] },
          { id: 32, icon: "🔤", title: "11-2 Paraules Fòssils", subject: "logic", mode: "word_scramble", qCount: 5, castle: false },
          { id: 33, icon: "🦖", title: "Castell del T-Rex", subject: "math", mode: "sums", qCount: 5, castle: true, mix: ["sums", "logic_riddles", "pizza_fractions", "eng_school", "medi_body"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k12", title: "Regne 12: El Parc de la Música", icon: "🎸",
        bg: "linear-gradient(135deg, #fff1f2 0%, #ede9fe 100%)", border: "#fb7185",
        levels: [
          { id: 34, icon: "🎵", title: "12-1 Escala de Notes", subject: "music", mode: "music_instruments", qCount: 6, castle: false, mix: ["music_instruments", "subs", "mini_stories", "eng_days", "compare", "val_words"] },
          { id: 35, icon: "🗣️", title: "12-2 Dictat Musical", subject: "valencia", mode: "dictation_speech", qCount: 5, castle: false },
          { id: 36, icon: "🦊", title: "Castell de la Guineu DJ", subject: "music", mode: "music_art", qCount: 5, castle: true, mix: ["music_art", "tables", "cas_reading", "euros", "medi_town"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k13", title: "Regne 13: El Desert de les Piràmides", icon: "🐪",
        bg: "linear-gradient(135deg, #fefce8 0%, #ffedd5 100%)", border: "#f59e0b",
        levels: [
          { id: 37, icon: "🔺", title: "13-1 Oasi Geomètric", subject: "math", mode: "geometry", qCount: 6, castle: false, mix: ["geometry", "sums", "val_grammar", "eng_animals", "shop", "logic_patterns"] },
          { id: 38, icon: "💶", title: "13-2 Mercat de Tresors", subject: "clock", mode: "change", qCount: 6, castle: false, mix: ["change", "subs", "cas_orto", "medi_space", "doubles", "val_reading"] },
          { id: 39, icon: "🐪", title: "Castell de la Piràmide", subject: "math", mode: "problems", qCount: 5, castle: true, mix: ["problems", "tables", "eng_sentences", "val_orto", "calendar"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k14", title: "Regne 14: La Muntanya Nevada", icon: "❄️",
        bg: "linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)", border: "#38bdf8",
        levels: [
          { id: 40, icon: "⛄", title: "14-1 Neu i Càlcul", subject: "math", mode: "sums", qCount: 6, castle: false, mix: ["sums", "pizza_fractions", "cas_grammar", "eng_clothes", "medi_plants", "analog"] },
          { id: 41, icon: "🧩", title: "14-2 Enigmes Gelats", subject: "logic", mode: "logic_riddles", qCount: 6, castle: false, mix: ["logic_riddles", "subs", "val_syllables", "music_instruments", "cdu", "eng_food"] },
          { id: 42, icon: "🐧", title: "Castell del Pingüí", subject: "math", mode: "tables", qCount: 5, castle: true, mix: ["tables", "mini_stories", "medi_animals", "cas_words", "friends"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k15", title: "Regne 15: La Ciutat dels Robots", icon: "🤖",
        bg: "linear-gradient(135deg, #f1f5f9 0%, #ddd6fe 100%)", border: "#8b5cf6",
        levels: [
          { id: 43, icon: "⚡", title: "15-1 Circuits Màgics", subject: "math", mode: "friends", qCount: 6, castle: false, mix: ["friends", "sums", "eng_school", "val_words", "geometry", "medi_recycle"] },
          { id: 44, icon: "🔤", title: "15-2 Codi Secret", subject: "logic", mode: "word_scramble", qCount: 5, castle: false },
          { id: 45, icon: "🤖", title: "Castell del Mega Robot", subject: "math", mode: "subs", qCount: 5, castle: true, mix: ["subs", "tables", "eng_sentences", "cas_orto", "euros"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k16", title: "Regne 16: El Bosc de les Fades", icon: "🧚",
        bg: "linear-gradient(135deg, #fdf2f8 0%, #dcfce7 100%)", border: "#f472b6",
        levels: [
          { id: 46, icon: "🌸", title: "16-1 Sender de Flors", subject: "valencia", mode: "mini_stories", qCount: 6, castle: false, mix: ["mini_stories", "sums", "music_art", "eng_animals", "medi_body", "doubles"] },
          { id: 47, icon: "🕹️", title: "16-2 Rellotge Encantat", subject: "clock", mode: "setclock", qCount: 5, castle: false },
          { id: 48, icon: "🦋", title: "Castell de la Fada", subject: "valencia", mode: "val_orto", qCount: 5, castle: true, mix: ["val_orto", "pizza_fractions", "cas_reading", "tables", "medi_space"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k17", title: "Regne 17: L'Horta Valenciana", icon: "🍊",
        bg: "linear-gradient(135deg, #fff7ed 0%, #ecfccb 100%)", border: "#fb923c",
        levels: [
          { id: 49, icon: "🍊", title: "17-1 Tarongers i Mates", subject: "math", mode: "problems", qCount: 6, castle: false, mix: ["problems", "sums", "val_grammar", "medi_town", "eng_food", "calendar"] },
          { id: 50, icon: "🗣️", title: "17-2 Dictat de l'Horta", subject: "valencia", mode: "dictation_speech", qCount: 5, castle: false },
          { id: 51, icon: "🎇", title: "Castell de les Falles", subject: "valencia", mode: "val_words", qCount: 5, castle: true, mix: ["val_words", "subs", "shop", "music_instruments", "logic_riddles"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k18", title: "Regne 18: El Planeta dels Estels", icon: "🪐",
        bg: "linear-gradient(135deg, #eef2ff 0%, #fce7f3 100%)", border: "#6366f1",
        levels: [
          { id: 52, icon: "🚀", title: "18-1 Òrbita de Sabers", subject: "medi", mode: "medi_space", qCount: 6, castle: false, mix: ["medi_space", "tables", "cas_orto", "eng_days", "compare", "pizza_fractions"] },
          { id: 53, icon: "🧱", title: "18-2 Estels i Centenes", subject: "math", mode: "cdu", qCount: 6, castle: false, mix: ["cdu", "sums", "val_reading", "medi_animals", "eng_sentences", "logic_patterns"] },
          { id: 54, icon: "🛸", title: "Castell de l'Ovni", subject: "math", mode: "subs", qCount: 5, castle: true, mix: ["subs", "problems", "mini_stories", "geometry", "cas_words"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k19", title: "Regne 19: La Copa del Món", icon: "🏆",
        bg: "linear-gradient(135deg, #fef9c3 0%, #fee2e2 100%)", border: "#eab308",
        levels: [
          { id: 55, icon: "⚽", title: "19-1 Quarts de Final", subject: "math", mode: "sums", qCount: 6, castle: false, mix: ["sums", "tables", "val_orto", "eng_animals", "euros", "medi_body"] },
          { id: 56, icon: "🥇", title: "19-2 Semifinal Mundial", subject: "math", mode: "subs", qCount: 6, castle: false, mix: ["subs", "pizza_fractions", "cas_grammar", "mini_stories", "analog", "music_art"] },
          { id: 57, icon: "🦁", title: "Castell del Campió", subject: "math", mode: "tables", qCount: 5, castle: true, mix: ["tables", "sums", "eng_sentences", "logic_riddles", "change"], reward: "👗 Regal + 👑 Llegenda + 🎰!" }
        ]
      },
      {
        id: "k20", title: "Regne 20: El Palau de la Reina Júlia!", icon: "👑",
        bg: "linear-gradient(135deg, #fdf2f8 0%, #fef08a 50%, #dbeafe 100%)", border: "#ec4899",
        levels: [
          { id: 58, icon: "💎", title: "20-1 Camí de Diamants", subject: "math", mode: "sums", qCount: 6, castle: false, mix: ["sums", "subs", "val_words", "cas_orto", "eng_sentences", "medi_space"] },
          { id: 59, icon: "🌟", title: "20-2 Prova de Superestrella", subject: "math", mode: "tables", qCount: 6, castle: false, mix: ["tables", "pizza_fractions", "mini_stories", "problems", "music_instruments", "logic_riddles"] },
          { id: 60, icon: "👑", title: "GRAN PALAU FINAL!", subject: "math", mode: "tables", qCount: 6, castle: true, mix: ["sums", "subs", "tables", "val_orto", "eng_sentences", "mini_stories"], reward: "👑 +25 ⭐ · 👗 Regal · 2 Llegendes · 🎰!" }
        ]
      }
    );
  }

  if (M && M.bosses) {
    Object.assign(M.bosses, {
      27: { name: "Unicorn Màgic", emoji: "🦄", hp: 5, intro: "Hola Júlia! Supera 5 reptes màgics i guanyaràs un vestit!", hit: "Quina màgia tens!", defeat: "Ets increïble! Cap al Fons Marí!" },
      30: { name: "Tauró Somrient", emoji: "🦈", hp: 5, intro: "Xap xap! A vore si resols els meus problemes marins!", hit: "Quin cervell més ràpid!", defeat: "M'has guanyat! T'òbric la Vall dels Dinosaures!" },
      33: { name: "T-Rex Juganer", emoji: "🦖", hp: 5, intro: "GROOOAR! Només les més llestes passen pel meu pont!", hit: "Ui! Eixa resposta era gegant!", defeat: "Campiona juràssica! Segueix endavant!" },
      36: { name: "Guineu DJ", emoji: "🦊", hp: 5, intro: "Posa-li ritme! Encerta 5 preguntes al compàs!", hit: "Quin ritmasso!", defeat: "Bravo, súper artista!" },
      39: { name: "Camell Faraó", emoji: "🐪", hp: 5, intro: "Desxifra els enigmes de la Gran Piràmide!", hit: "Digna d'una reina!", defeat: "Tresor desbloquejat!" },
      42: { name: "Pingüí Patinador", emoji: "🐧", hp: 5, intro: "Brrr! Escalfa la pissarra amb 5 encerts!", hit: "Això sí que crema!", defeat: "Has fos el gel! Cap als Robots!" },
      45: { name: "Mega Robot 3000", emoji: "🤖", hp: 5, intro: "BIP-BOP! Processant repte matemàtic i d'idiomes!", hit: "ERROR! Ets massa intel·ligent!", defeat: "Sistema superat! Benvinguda al Bosc de les Fades!" },
      48: { name: "Fada dels Contes", emoji: "🦋", hp: 5, intro: "Amb pols d'estreles i bona lletra venceràs!", hit: "Preciós! Com una fada!", defeat: "Has guanyat les ales de l'Horta!" },
      51: { name: "Drac de les Falles", emoji: "🎇", hp: 5, intro: "Traca i festa! Demostra tot el que saps!", hit: "BOOM! Quin encert!", defeat: "Visca Júlia! Cap a l'espai!" },
      54: { name: "Capità de l'Ovni", emoji: "🛸", hp: 5, intro: "Viatgers espacials, 5 encerts per a aterrar!", hit: "Velocitat de la llum!", defeat: "Aterratge perfecte a la Copa del Món!" },
      57: { name: "Lleó del Mundial", emoji: "🦁", hp: 5, intro: "XIULET INICIAL! Marca 5 gols de coneixement!", hit: "GOLÀS PER L'ESCAIRE!", defeat: "A LA GRAN FINAL DEL PALAU!" },
      60: { name: "Gran Guardià Reial", emoji: "👑", hp: 6, intro: "Benvinguda al Gran Palau Final! 6 encerts per a la Corona Suprema!", hit: "IMPARABLE, JÚLIA!", defeat: "REINA ABSOLUTA DE 2N DE PRIMÀRIA! 👑🎉⚽" }
    });
  }
})();
