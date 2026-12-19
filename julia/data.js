/* =========================================================
   BANC DE CONTINGUTS AMPLIAT · APP DE JÚLIA (2N DE PRIMÀRIA)
   Currículum LOMLOE Comunitat Valenciana · +450 preguntes i generadors!
   ========================================================= */

window.JULIA_DATA = {
  subjects: {
    math: {
      id: "math",
      name: "Matemàtiques",
      icon: "🔢",
      accent: "#ff6b6b",
      soft: "#fff1f2",
      desc: "Càlcul mental, taules de multiplicar, centenes-desenes-unitats, geometria i problemes!",
      modes: [
        { id: "sums", emoji: "➕", title: "Sumes", desc: "Sumes adaptades al teu nivell (amb teclat numèric!)." },
        { id: "subs", emoji: "➖", title: "Restes", desc: "Restes sense portar-ne i portant-ne." },
        { id: "tables", emoji: "✖️", title: "Taules de multiplicar", desc: "Practica una taula concreta o totes barrejades!" },
        { id: "cdu", emoji: "🧱", title: "Centenes, Desenes i Unitats", desc: "Descompon nombres fins al 999 (C · D · U)." },
        { id: "doubles", emoji: "👯", title: "Doble, Meitat i Parell/Imparell", desc: "Calcula el doble, la meitat i endevina si és parell!" },
        { id: "compare", emoji: "⚖️", title: "Major, menor i sèries", desc: "Anterior, posterior, signes < > = i sèries numèriques." },
        { id: "friends", emoji: "🤝", title: "Amics del 10 i del 100", desc: "Quant falta per a arribar a 10 o a 100? Càlcul mental!" },
        { id: "geometry", emoji: "🔺", title: "Geometria i Mesures", desc: "Figures geomètriques dibuixades, cm/m, kg i litres!" },
        { id: "problems", emoji: "🧩", title: "Problemes curts", desc: "Llig amb atenció i resol 12 tipus de problemes!" },
        { id: "pizza_fractions", emoji: "🍕", title: "Pizzes i Fraccions!", desc: "Meitat (1/2), terç (1/3) i quart (1/4) amb pizzes dibuixades!" },
        { id: "sort_math", emoji: "🧲", title: "Arrossega i Classifica!", desc: "Classifica parells/imparells, mesures, 2D/3D i operacions!" },
        { id: "pixel_art", emoji: "🎨", title: "Pixel Art per Càlculs!", desc: "Resol operacions i descobreix un dibuix secret píxel a píxel!" },
        { id: "blitz", emoji: "⚡", title: "Contrarellotge 60 segons!", desc: "Quantes operacions encertes en 1 minut? Bat el teu rècord!" }
      ]
    },
    clock: {
      id: "clock",
      name: "Rellotge i Euros",
      icon: "⏰",
      accent: "#f59e0b",
      soft: "#fffbeb",
      desc: "Llig i mou les busques del rellotge, compta euros, torna el canvi i domina el calendari!",
      modes: [
        { id: "analog", emoji: "🕒", title: "Quina hora és?", desc: "Mira les busques del rellotge i tria l'hora correcta." },
        { id: "setclock", emoji: "🕹️", title: "Posa tu l'hora!", desc: "Mou les busques del rellotge fins a l'hora que et demane!" },
        { id: "euros", emoji: "💶", title: "Compta els euros", desc: "Suma les monedes i bitllets que hi ha a la safata." },
        { id: "shop", emoji: "🛍️", title: "La botigueta de Júlia", desc: "Quants diners costen dues cosetes juntes?" },
        { id: "change", emoji: "💰", title: "Torna el canvi!", desc: "Pagues amb un bitllet o moneda: quant et sobra?" },
        { id: "calendar", emoji: "📅", title: "Calendari: Dies i Mesos", desc: "Dies de la setmana, mesos de l'any i estacions." },
        { id: "sort_clock", emoji: "🧲", title: "Arrossega: Temps i Euros!", desc: "Classifica dies/mesos, estacions i bitllets/monedes!" }
      ]
    },
    valencia: {
      id: "valencia",
      name: "Valencià",
      icon: "📖",
      accent: "#10b981",
      soft: "#ecfdf5",
      desc: "Ortografia, síl·labes, vocabulari, frases, dictat amb veu i mini-històries!",
      modes: [
        { id: "val_orto", emoji: "✍️", title: "Ortografia (b/v, r/rr, l·l...)", desc: "40 reptes per a escriure sense cap falta!" },
        { id: "val_dictation", emoji: "🎧", title: "Dictat amb teclat!", desc: "Escolta o mira el dibuix i escriu la paraula en valencià!" },
        { id: "val_syllables", emoji: "👏", title: "Comptem síl·labes", desc: "Fes palmes i descobreix quantes síl·labes té cada paraula." },
        { id: "val_words", emoji: "🔄", title: "Contraris, Sinònims i Plurals", desc: "Antònims, sinònims, femení i plural." },
        { id: "val_grammar", emoji: "🧩", title: "Frases, Articles i Paraules", desc: "Completa frases amb el/la/l', noms, verbs i adjectius." },
        { id: "val_reading", emoji: "📚", title: "Mini-històries", desc: "12 històries curtetes amb preguntes de comprensió." },
        { id: "mini_stories", emoji: "🌟", title: "Contes Curts de Júlia", desc: "Llig micro-contes (futbol, espai, animals) i respon!" },
        { id: "dictation_speech", emoji: "🗣️", title: "Dictat Parlat amb Veu!", desc: "Escolta la paraula parlada (o en càmera lenta 🐢) i escriu-la!" },
        { id: "sort_valencia", emoji: "🧲", title: "Arrossega i Classifica!", desc: "Arrossega paraules per síl·labes, b/v, articles o tipus!" }
      ]
    },
    castella: {
      id: "castella",
      name: "Castellà",
      icon: "✏️",
      accent: "#8b5cf6",
      soft: "#f5f3ff",
      desc: "¡Ortografía, gramática, sílabas, vocabulario y 14 lecturas divertidas!",
      modes: [
        { id: "cas_orto", emoji: "📝", title: "Ortografía (ca/que, r/rr, mp/mb)", desc: "36 retos para dominar la ortografía de 2.º." },
        { id: "cas_grammar", emoji: "🏷️", title: "Nombres, adjetivos y verbos", desc: "¿Es una cosa, cómo es o una acción? ¡Y tiempos verbales!" },
        { id: "cas_words", emoji: "🔁", title: "Sinónimos, antónimos y familias", desc: "Encuentra palabras contrarias, parecidas o de la misma familia." },
        { id: "cas_syllables", emoji: "👏", title: "Sílabas y palabras compuestas", desc: "Cuenta sílabas y descubre palabras compuestas." },
        { id: "cas_reading", emoji: "📖", title: "Lectura comprensiva", desc: "14 mini-cuentos para leer y acertar la respuesta." },
        { id: "sort_castella", emoji: "🧲", title: "¡Arrastra y Clasifica!", desc: "Clasifica nombres/verbos/adjetivos, MP/MB y tiempos verbales!" }
      ]
    },
    english: {
      id: "english",
      name: "Anglés",
      icon: "🇬🇧",
      accent: "#3b82f6",
      soft: "#eff6ff",
      desc: "Let's play in English! Més de 140 paraules i frases amb pronunciació real!",
      modes: [
        { id: "eng_animals", emoji: "🦁", title: "Animals & Nature", desc: "28 paraules d'animals i natura amb àudio." },
        { id: "eng_food", emoji: "🍓", title: "Food, Drinks & Colors", desc: "28 paraules de menjar, begudes i colors." },
        { id: "eng_school", emoji: "🎒", title: "School, Family & Body", desc: "26 paraules del cole, família i parts del cos." },
        { id: "eng_clothes", emoji: "👕", title: "Clothes, House & Toys", desc: "Roba, habitacions de casa i joguets amb àudio!" },
        { id: "eng_days", emoji: "🌤️", title: "Numbers, Days & Weather", desc: "Nombres fins al 20, dies de la setmana i l'oratge." },
        { id: "eng_sentences", emoji: "💬", title: "Easy Sentences", desc: "24 frases senzilles en anglés per a completar i escoltar!" },
        { id: "sort_english", emoji: "🧲", title: "Drag & Sort in English!", desc: "Arrossega paraules en anglés al seu grup!" }
      ]
    },
    medi: {
      id: "medi",
      name: "Medi i Natura",
      icon: "🌍",
      accent: "#14b8a6",
      soft: "#f0fdfa",
      desc: "Animals, plantes, cos humà, reciclatge, l'espai i el nostre poble i ciutat!",
      modes: [
        { id: "medi_animals", emoji: "🐢", title: "Els Animals", desc: "Vertebrats, mamífers, aus, rèptils, amfibis, peixos..." },
        { id: "medi_plants", emoji: "🌱", title: "Plantes, Aigua i Estacions", desc: "Parts de la planta, estats de l'aigua i el cicle de l'aigua." },
        { id: "medi_body", emoji: "🧠", title: "El Cos, els 5 Sentits i Salut", desc: "Sentits, ossos, músculs, òrgans i hàbits saludables." },
        { id: "medi_recycle", emoji: "♻️", title: "Reciclatge i Paisatges", desc: "Contenidors, paisatges de costa/muntanya i seguretat viària." },
        { id: "medi_space", emoji: "🪐", title: "La Terra, el Sol i l'Espai", desc: "El dia i la nit, els planetes, la Lluna i punts cardinals." },
        { id: "medi_town", emoji: "🏘️", title: "Pobles, Ciutats, Oficis i Transports", desc: "Oficis, serveis del poble, transports i la nostra terra!" },
        { id: "sort_medi", emoji: "🧲", title: "Arrossega: Animals i Natura!", desc: "Classifica mamífers/aus/peixos, reciclatge i estats de l'aigua!" }
      ]
    },
    music: {
      id: "music",
      name: "Música i Art",
      icon: "🎵",
      accent: "#ec4899",
      soft: "#fdf2f8",
      desc: "Toca el piano amb so real, aprén els instruments, barreja colors i coneix artistes!",
      modes: [
        { id: "music_piano", emoji: "🎹", title: "Piano Interactiu i Notes", desc: "Toca melodies i endevina les notes DO-RE-MI-FA-SOL-LA-SI!" },
        { id: "music_instruments", emoji: "🎺", title: "Instruments i Famílies", desc: "És de corda, de vent o de percussió?" },
        { id: "music_art", emoji: "🎨", title: "Barreja de Colors i Art", desc: "Colors primaris, secundaris, freds/càlids i pintors!" },
        { id: "sort_music", emoji: "🧲", title: "Arrossega: Instruments i Colors!", desc: "Classifica corda/vent/percussió i colors càlids/freds!" }
      ]
    },
    logic: {
      id: "logic",
      name: "Lògica i Jocs",
      icon: "🧠",
      accent: "#6366f1",
      soft: "#eef2ff",
      desc: "Jocs de memòria 3D, construir paraules lletra a lletra, endevinalles i patrons!",
      modes: [
        { id: "memory_emoji", emoji: "🃏", title: "Memory d'Animals i Emojis", desc: "Gira les cartes i troba totes les parelles!" },
        { id: "memory_eng", emoji: "🇬🇧", title: "Memory d'Anglés!", desc: "Emparella cada dibuix amb el seu nom en anglés!" },
        { id: "memory_tables", emoji: "✖️", title: "Memory de Multiplicacions!", desc: "Uneix cada multiplicació amb el seu resultat!" },
        { id: "word_scramble", emoji: "🔤", title: "Construeix la Paraula!", desc: "Ordena les lletres per a formar la paraula correcta." },
        { id: "logic_riddles", emoji: "🕵️‍♀️", title: "Endevinalles Divertides", desc: "20 endevinalles en valencià per a pensar i riure!" },
        { id: "logic_patterns", emoji: "🧩", title: "Patrons i Sèries Lògiques", desc: "Descobreix quin dibuix continua la seqüència!" },
        { id: "pixel_art", emoji: "🎨", title: "Pixel Art Secret!", desc: "Pinta dibuixos secrets resolent càlculs!" },
        { id: "sort_logic", emoji: "🧲", title: "Arrossega i Classifica!", desc: "Classifica transports (terra/mar/aire) i éssers vius/inerts!" }
      ]
    }
  },

  mascots: [
    { id: "ladybird", emoji: "🐞", name: "Marieta", starsReq: 0 },
    { id: "butterfly", emoji: "🦋", name: "Papallona", starsReq: 10 },
    { id: "unicorn", emoji: "🦄", name: "Unicorn", starsReq: 20 },
    { id: "cat", emoji: "🐱", name: "Gatet", starsReq: 35 },
    { id: "fox", emoji: "🦊", name: "Guineu", starsReq: 50 },
    { id: "panda", emoji: "🐼", name: "Panda", starsReq: 70 },
    { id: "dolphin", emoji: "🐬", name: "Dofí", starsReq: 90 },
    { id: "dragon", emoji: "🐉", name: "Drac Màgic", starsReq: 120 }
  ],

  badges: [
    { id: "first_star", icon: "🌟", name: "Primera Estrela", req: "Aconsegueix el teu primer encert", check: (s) => s.stars >= 1 },
    { id: "streak_5", icon: "🔥", name: "Ratxa de Foc", req: "5 encerts seguits sense fallar", check: (s) => s.bestStreak >= 5 },
    { id: "streak_10", icon: "⚡", name: "SuperRatxa 10!", req: "10 encerts seguits sense fallar", check: (s) => s.bestStreak >= 10 },
    { id: "math_10", icon: "🧮", name: "Mestra del Càlcul", req: "10 encerts en Matemàtiques", check: (s) => (s.perSubject.math || 0) >= 10 },
    { id: "math_30", icon: "📐", name: "Geni Matemàtic", req: "30 encerts en Matemàtiques", check: (s) => (s.perSubject.math || 0) >= 30 },
    { id: "clock_8", icon: "⏰", name: "Reina del Rellotge", req: "8 encerts en Rellotge i Euros", check: (s) => (s.perSubject.clock || 0) >= 8 },
    { id: "clock_20", icon: "💶", name: "Experta en Euros", req: "20 encerts en Rellotge i Euros", check: (s) => (s.perSubject.clock || 0) >= 20 },
    { id: "val_10", icon: "📖", name: "Superlectora", req: "10 encerts en Valencià", check: (s) => (s.perSubject.valencia || 0) >= 10 },
    { id: "val_25", icon: "🦉", name: "Sàvia del Valencià", req: "25 encerts en Valencià", check: (s) => (s.perSubject.valencia || 0) >= 25 },
    { id: "cas_10", icon: "✏️", name: "Escritora Estrella", req: "10 encerts en Castellà", check: (s) => (s.perSubject.castella || 0) >= 10 },
    { id: "eng_10", icon: "🇬🇧", name: "English Star", req: "10 encerts en Anglés", check: (s) => (s.perSubject.english || 0) >= 10 },
    { id: "eng_25", icon: "🗣️", name: "English Champion", req: "25 encerts en Anglés", check: (s) => (s.perSubject.english || 0) >= 25 },
    { id: "medi_10", icon: "🌍", name: "Exploradora Natura", req: "10 encerts en Medi i Natura", check: (s) => (s.perSubject.medi || 0) >= 10 },
    { id: "music_8", icon: "🎵", name: "Artista Musical", req: "8 encerts en Música i Art", check: (s) => (s.perSubject.music || 0) >= 8 },
    { id: "logic_8", icon: "🧠", name: "Mestra de la Lògica", req: "8 encerts en Lògica i Jocs", check: (s) => (s.perSubject.logic || 0) >= 8 },
    { id: "daily_1", icon: "🎁", name: "Missió Complida!", req: "Completa una Missió del Dia", check: (s) => (s.dailyMissionsDone || 0) >= 1 },
    { id: "stars_50", icon: "🏅", name: "Campiona de 2n!", req: "Arriba a 50 estreles totals", check: (s) => s.stars >= 50 },
    { id: "stars_100", icon: "👑", name: "Llegenda 100 Estreles", req: "Arriba a 100 estreles totals!", check: (s) => s.stars >= 100 },
    { id: "cards_5", icon: "⚽", name: "Col·leccionista Futbol", req: "Aconsegueix 5 cromos de futbol", check: (s) => Object.keys(s.cards || {}).length >= 5 },
    { id: "cards_16", icon: "🌍", name: "Mig Àlbum 50/100!", req: "Aconsegueix 50 cromos diferents", check: (s) => Object.keys(s.cards || {}).length >= 50 },
    { id: "cards_all", icon: "🏆", name: "Mega Àlbum 100/100!", req: "Col·lecciona els 100 cromos mundials!", check: (s) => Object.keys(s.cards || {}).length >= 100 },
    { id: "cards_hist", icon: "👑", name: "Fan de les Llegendes", req: "Aconsegueix 3 Històrics del Barça", check: (s) => ["messi","iniesta","xavi","puyol","ronaldinho","cruyff","putellas","busquets","pique","neymar","suarez","guardiola"].filter((id) => (s.cards || {})[id] > 0).length >= 3 },
    { id: "boss_3", icon: "🐉", name: "Caçadora de Castells", req: "Venç 3 Jefes Finals del Mapa", check: (s) => [3, 6, 9, 12, 15, 18, 21, 24].filter((id) => (s.adventureStars || {})[id] > 0).length >= 3 }
  ],

  /* ---------------- GEOMETRIA I MESURES (MATEMÀTIQUES) ---------------- */
  geometry_bank: [
    { shape: "triangle", q: "Com s'anomena aquesta figura que té 3 costats i 3 vèrtexs?", opts: ["Triangle", "Quadrat", "Cercle", "Rectangle"], ans: "Triangle", exp: "El triangle sempre té 3 costats i 3 puntes (vèrtexs)!" },
    { shape: "square", q: "Té 4 costats TOTS IGUALS. Com s'anomena?", opts: ["Quadrat", "Triangle", "Pentàgon", "Cercle"], ans: "Quadrat", exp: "El quadrat té 4 costats iguals i 4 vèrtexs." },
    { shape: "rect", q: "Té 4 costats (2 llargs i 2 curts). Quina figura és?", opts: ["Rectangle", "Quadrat", "Triangle", "Hexàgon"], ans: "Rectangle", exp: "El rectangle té 4 costats iguals de dos en dos." },
    { shape: "circle", q: "No té costats rectes ni vèrtexs, és redona. Quina figura és?", opts: ["Cercle", "Quadrat", "Triangle", "Pentàgon"], ans: "Cercle", exp: "El cercle està format per una línia corba tancada!" },
    { shape: "pentagon", q: "Compta els costats! Té 5 costats. Com s'anomena?", opts: ["Pentàgon", "Quadrat", "Hexàgon", "Triangle"], ans: "Pentàgon", exp: "Un polígon de 5 costats és un pentàgon." },
    { shape: "hexagon", q: "Compta els costats! Té 6 costats (com una cel·la d'abella). Què és?", opts: ["Hexàgon", "Pentàgon", "Rectangle", "Triangle"], ans: "Hexàgon", exp: "Un polígon de 6 costats és un hexàgon!" },
    { shape: "cube", q: "Un dau de parxís té forma de...", opts: ["Cub", "Esfera", "Cilindre", "Con"], ans: "Cub", exp: "El cub té 6 cares quadrades iguals, com un dau!" },
    { emoji: "⚽", q: "Una pilota de futbol té forma de cos geomètric anomenat...", opts: ["Esfera", "Cub", "Cilindre", "Piràmide"], ans: "Esfera", exp: "Les pilotes i el planeta Terra tenen forma d'esfera!" },
    { emoji: "🥫", q: "Una llauna de refresc o un rotllo de paper té forma de...", opts: ["Cilindre", "Cub", "Con", "Triangle"], ans: "Cilindre", exp: "El cilindre té dues bases redones i roda fàcilment." },
    { emoji: "🍦", q: "El cucurutxo d'un gelat o un barret d'aniversari té forma de...", opts: ["Con", "Cub", "Esfera", "Prisma"], ans: "Con", exp: "El con té una base redona i acaba en punta!" },
    { emoji: "📏", q: "Amb què mesurem la llargària d'un llapis?", opts: ["En centímetres (cm)", "En litres (l)", "En quilograms (kg)"], ans: "En centímetres (cm)", exp: "Les coses xicotetes les mesurem en centímetres amb el regle!" },
    { emoji: "🚪", q: "Quants centímetres té 1 metre (1 m)?", opts: ["100 cm", "10 cm", "50 cm", "1000 cm"], ans: "100 cm", exp: "1 metre són exactament 100 centímetres!" },
    { emoji: "🥛", q: "En quina unitat mesurem la llet o l'aigua d'una botella?", opts: ["En litres (l)", "En metres (m)", "En quilograms (kg)"], ans: "En litres (l)", exp: "Els líquids (aigua, llet, suc) es mesuren en litres!" },
    { emoji: "🍉", q: "Si pesem un meló d'Alger a la bàscula, en què el mesurem?", opts: ["En quilograms (kg)", "En litres (l)", "En centímetres (cm)"], ans: "En quilograms (kg)", exp: "La massa/pes dels aliments es mesura en quilos (kg) i grams (g)." },
    { emoji: "🥛", q: "Quants mig litres (½ l) fan 1 litre sencer?", opts: ["2 mig litres", "4 mig litres", "3 mig litres", "10 mig litres"], ans: "2 mig litres", exp: "Mig litre + mig litre = 1 litre sencer!" },
    { emoji: "⚖️", q: "Quants quarts de quilo fan 1 quilo sencer?", opts: ["4 quarts", "2 quarts", "3 quarts", "5 quarts"], ans: "4 quarts", exp: "Un quilo es divideix en 4 quarts de quilo (250g × 4)!" }
  ],

  /* ---------------- CALENDARI (RELLOTGE I EUROS) ---------------- */
  calendar_bank: [
    { emoji: "📅", q: "Quants dies té una setmana?", opts: ["7 dies", "5 dies", "10 dies", "12 dies"], ans: "7 dies", exp: "Dilluns, dimarts, dimecres, dijous, divendres, dissabte i diumenge: 7 dies!" },
    { emoji: "🗓️", q: "Quants mesos té un any sencer?", opts: ["12 mesos", "10 mesos", "7 mesos", "24 mesos"], ans: "12 mesos", exp: "Un any té 12 mesos, des de gener fins a desembre." },
    { emoji: "☀️", q: "Quin dia de la setmana va DESPRÉS de dimecres?", opts: ["Dijous", "Dimarts", "Divendres", "Dilluns"], ans: "Dijous", exp: "Dilluns, dimarts, dimecres, DIJOUS!" },
    { emoji: "🎉", q: "Quin dia de la setmana va ABANS de dissabte?", opts: ["Divendres", "Diumenge", "Dijous", "Dilluns"], ans: "Divendres", exp: "Abans del dissabte sempre ve el divendres!" },
    { emoji: "🌸", q: "Quin mes va DESPRÉS de març?", opts: ["Abril", "Febrer", "Maig", "Juny"], ans: "Abril", exp: "Gener, febrer, març, ABRIL!" },
    { emoji: "🎄", q: "Quin és l'ÚLTIM mes de l'any?", opts: ["Desembre", "Gener", "Novembre", "Octubre"], ans: "Desembre", exp: "Desembre és el mes número 12, l'últim de l'any!" },
    { emoji: "🎆", q: "Quin és el PRIMER mes de l'any?", opts: ["Gener", "Febrer", "Desembre", "Setembre"], ans: "Gener", exp: "L'any comença sempre l'1 de gener." },
    { emoji: "❤️", q: "Quin és el mes més curt de l'any (té 28 o 29 dies)?", opts: ["Febrer", "Gener", "Abril", "Agost"], ans: "Febrer", exp: "Febrer té 28 dies (i 29 als anys de traspàs!)." },
    { emoji: "🏖️", q: "Quins mesos són d'ESTIU i vacances escolars?", opts: ["Juliol i agost", "Gener i febrer", "Octubre i novembre"], ans: "Juliol i agost", exp: "Juliol i agost són els mesos més calorosos de l'estiu!" },
    { emoji: "🎒", q: "En quin mes sol començar el curs escolar al cole?", opts: ["Setembre", "Juliol", "Març", "Desembre"], ans: "Setembre", exp: "El curs escolar comença al mes de setembre." },
    { emoji: "⏰", q: "Quantes hores té un dia complet (dia + nit)?", opts: ["24 hores", "12 hores", "60 hores", "10 hores"], ans: "24 hores", exp: "Un dia complet té 24 hores!" },
    { emoji: "⏱️", q: "Quants minuts té 1 hora?", opts: ["60 minuts", "30 minuts", "100 minuts", "24 minuts"], ans: "60 minuts", exp: "1 hora = 60 minuts (i mitja hora = 30 minuts!)." },
    { emoji: "🕒", q: "Quants minuts té MITJA hora?", opts: ["30 minuts", "15 minuts", "60 minuts", "20 minuts"], ans: "30 minuts", exp: "La meitat de 60 són 30 minuts!" },
    { emoji: "🍕", q: "Quants minuts té UN QUART d'hora?", opts: ["15 minuts", "30 minuts", "10 minuts", "45 minuts"], ans: "15 minuts", exp: "Un quart d'hora són 15 minuts!" },
    { emoji: "🗓️", q: "Quants dies té un any normal?", opts: ["365 dies", "100 dies", "30 dies", "500 dies"], ans: "365 dies", exp: "Un any normal té 365 dies (i 366 si és de traspàs)." },
    { emoji: "🍂", q: "Quantes estacions té l'any?", opts: ["4 estacions", "2 estacions", "6 estacions", "12 estacions"], ans: "4 estacions", exp: "Primavera, estiu, tardor i hivern!" }
  ],

  /* ---------------- VALENCIÀ (AMPLIAT) ---------------- */
  val_orto: [
    { emoji: "🎈", q: "Com s'escriu correctament? _aló", opts: ["Baló", "Való"], ans: "Baló", hint: "Comença amb B, com bàsquet!", exp: "S'escriu «baló» amb B." },
    { emoji: "🐄", q: "Com s'escriu correctament? _aca", opts: ["Vaca", "Baca"], ans: "Vaca", hint: "L'animal que dona llet va amb V.", exp: "L'animal s'escriu «vaca» amb V." },
    { emoji: "🚌", q: "Com s'escriu correctament? Auto_ús", opts: ["Autobús", "Autovús"], ans: "Autobús", hint: "Sempre porta B!", exp: "S'escriu «autobús» amb B." },
    { emoji: "⛵", q: "Com s'escriu correctament? _aixell", opts: ["Vaixell", "Baixell"], ans: "Vaixell", hint: "Comença amb V de vela!", exp: "En valencià s'escriu «vaixell» amb V." },
    { emoji: "☁️", q: "Com s'escriu correctament? Nú_ol", opts: ["Núvol", "Núbol"], ans: "Núvol", hint: "Porta V!", exp: "En valencià s'escriu «núvol» amb V." },
    { emoji: "✈️", q: "Com s'escriu correctament? A_ió", opts: ["Avió", "Abió"], ans: "Avió", hint: "Porta V de volar!", exp: "«Avió» s'escriu amb V." },
    { emoji: "🌳", q: "Com s'escriu correctament? _osc", opts: ["Bosc", "Vosc"], ans: "Bosc", hint: "Comença amb B!", exp: "En valencià s'escriu «bosc» amb B." },
    { emoji: "🚲", q: "Com s'escriu correctament? _icicleta", opts: ["Bicicleta", "Vicicleta"], ans: "Bicicleta", hint: "Comença amb B (bi = dues rodes)!", exp: "«Bicicleta» sempre comença amb B." },
    { emoji: "🌧️", q: "Com s'escriu correctament? Plu_a", opts: ["Pluja", "Pluga"], ans: "Pluja", hint: "Davant de A/O/U escrivim J.", exp: "Davant de a/o/u escrivim J: «pluja»." },
    { emoji: "🧀", q: "Com s'escriu correctament? Format_e", opts: ["Formatge", "Formatje"], ans: "Formatge", hint: "Davant de E/I sol anar amb G.", exp: "Davant de e/i escrivim G: «formatge»." },
    { emoji: "🦒", q: "Com s'escriu correctament? _irafa", opts: ["Girafa", "Jirafa"], ans: "Girafa", hint: "En valencià, davant de I escrivim G!", exp: "En valencià «girafa» s'escriu amb G!" },
    { emoji: "🌻", q: "Com s'escriu correctament? _irasol", opts: ["Girasol", "Jirasol"], ans: "Girasol", hint: "Davant de I va G!", exp: "«Girasol» s'escriu amb G." },
    { emoji: "🧸", q: "Com s'escriu correctament? _oguet", opts: ["Joguet", "Goguet"], ans: "Joguet", hint: "Davant de O escrivim J!", exp: "Davant de a/o/u escrivim J: «joguet»." },
    { emoji: "🐕", q: "Com s'escriu correctament? Go_", opts: ["Gos", "Goss"], ans: "Gos", hint: "Al final de paraula només una S.", exp: "«Gos» porta una sola S (i dues en «gossos»)." },
    { emoji: "🚗", q: "Com s'escriu correctament? Ca_etera", opts: ["Carretera", "Caretera"], ans: "Carretera", hint: "Sona forta entre dues vocals!", exp: "Entre vocals, la R forta s'escriu RR: «carretera»." },
    { emoji: "🌹", q: "Com s'escriu correctament? _osa", opts: ["Rosa", "Rrosa"], ans: "Rosa", hint: "Al principi de paraula MAI posem dues R.", exp: "A principi de paraula sempre una sola R: «rosa»." },
    { emoji: "🍐", q: "Com s'escriu correctament? Pe_a", opts: ["Pera", "Perra"], ans: "Pera", hint: "La fruita sona suau: només una R!", exp: "La R suau entre vocals s'escriu amb una sola R: «pera»." },
    { emoji: "🏫", q: "Com s'escriu correctament? Co__egi", opts: ["Col·legi", "Colegi"], ans: "Col·legi", hint: "Porta ela geminada (l·l)!", exp: "«Col·legi» s'escriu amb l·l." },
    { emoji: "🎬", q: "Com s'escriu correctament? Pe__ícula", opts: ["Pel·lícula", "Película"], ans: "Pel·lícula", hint: "També porta l·l!", exp: "«Pel·lícula» s'escriu amb ela geminada (l·l)." },
    { emoji: "🦍", q: "Com s'escriu correctament? Gori__a", opts: ["Goril·la", "Gorila"], ans: "Goril·la", hint: "En valencià porta l·l!", exp: "«Goril·la» s'escriu amb l·l." },
    { emoji: "☂️", q: "Com s'escriu correctament? Parai_ües", opts: ["Paraigües", "Paraigues"], ans: "Paraigües", hint: "Si la U sona, necessita dièresi (ü)!", exp: "«Paraigües» porta dièresi sobre la ü." },
    { emoji: "🐧", q: "Com s'escriu correctament? Pin_í", opts: ["Pingüí", "Pingí"], ans: "Pingüí", hint: "Pronunciem la U, així que porta ü!", exp: "«Pingüí» porta dièresi sobre la ü." },
    { emoji: "🎺", q: "Com s'escriu correctament? Tro_peta", opts: ["Trompeta", "Tronpeta"], ans: "Trompeta", hint: "Abans de P i B sempre va la M!", exp: "Davant de P i B sempre escrivim M: «trompeta»." },
    { emoji: "🥁", q: "Com s'escriu correctament? Ta_bor", opts: ["Tambor", "Tanbor"], ans: "Tambor", hint: "Recorda la regla: davant de B va M!", exp: "Davant de B sempre va M: «tambor»." },
    { emoji: "🎃", q: "Com s'escriu correctament? Ca_pana", opts: ["Campana", "Canpana"], ans: "Campana", hint: "Davant de P sempre escrivim M!", exp: "«Campana» s'escriu amb M davant de P." },
    { emoji: "👧", q: "Com s'escriu el nom propi d'una xiqueta?", opts: ["Júlia", "júlia"], ans: "Júlia", hint: "Els noms propis sempre comencen en majúscula!", exp: "Els noms propis sempre porten majúscula inicial." },
    { emoji: "🏰", q: "Com s'escriu el nom d'un poble o ciutat?", opts: ["Catadau", "catadau"], ans: "Catadau", hint: "Els noms de pobles i ciutats són noms propis!", exp: "Els noms de pobles sempre comencen amb majúscula." },
    { emoji: "🍰", q: "Com s'escriu correctament? Pa_tís", opts: ["Pastís", "Passtís"], ans: "Pastís", hint: "Abans d'una consonant només una S.", exp: "«Pastís» s'escriu amb una sola S." },
    { emoji: "🐟", q: "Com s'escriu correctament? Pei_", opts: ["Peix", "Peich"], ans: "Peix", hint: "En valencià usem la X!", exp: "«Peix» s'escriu amb X al final." },
    { emoji: "🍫", q: "Com s'escriu correctament? _ocolate", opts: ["Xocolate", "Chocolat"], ans: "Xocolate", hint: "En valencià comença per X!", exp: "En valencià escrivim «xocolate» amb X." },
    { emoji: "🎒", q: "Com s'escriu correctament? Mo__illa", opts: ["Motxilla", "Mochilla"], ans: "Motxilla", hint: "En valencià el so 'ch' entre vocals és TX!", exp: "En valencià s'escriu «motxilla» amb TX." },
    { emoji: "🚗", q: "Com s'escriu correctament? Co__e", opts: ["Cotxe", "Coche"], ans: "Cotxe", hint: "En valencià escrivim TX!", exp: "«Cotxe» s'escriu amb TX." },
    { emoji: "🦋", q: "Com s'escriu correctament? Papa__ona", opts: ["Papallona", "Papayona"], ans: "Papallona", hint: "S'escriu amb LL!", exp: "«Papallona» s'escriu amb LL." },
    { emoji: "🛏️", q: "Com s'escriu correctament? _it", opts: ["Llit", "Yit"], ans: "Llit", hint: "Comença amb LL!", exp: "En valencià s'escriu «llit» amb LL." },
    { emoji: "🌙", q: "Com s'escriu correctament? _una", opts: ["Lluna", "Luna"], ans: "Lluna", hint: "En valencià comença per LL!", exp: "«Lluna» s'escriu amb LL." },
    { emoji: "🍎", q: "Com s'escriu correctament? Ma_ana / Po_a", opts: ["Poma", "Pomma"], ans: "Poma", hint: "Només porta una M!", exp: "«Poma» porta una sola M." },
    { emoji: "🐝", q: "Com s'escriu correctament? A_ella", opts: ["Abella", "Avella"], ans: "Abella", hint: "Porta B!", exp: "«Abella» s'escriu amb B." },
    { emoji: "🍓", q: "Com s'escriu correctament? Madui_a", opts: ["Maduixa", "Maduicha"], ans: "Maduixa", hint: "Porta IX!", exp: "«Maduixa» s'escriu amb X." },
    { emoji: "🧣", q: "Com s'escriu correctament? _ufanda", opts: ["Bufanda", "Vufanda"], ans: "Bufanda", hint: "Comença amb B!", exp: "«Bufanda» s'escriu amb B." },
    { emoji: "🎸", q: "Com s'escriu correctament? _itarra", opts: ["Guitarra", "Gitarra"], ans: "Guitarra", hint: "Perquè sone suau amb I necessita GU!", exp: "«Guitarra» s'escriu amb GU i amb RR." }
  ],

  val_syllables: [
    { emoji: "☀️", word: "SOL", count: 1, split: "SOL" },
    { emoji: "🍞", word: "PA", count: 1, split: "PA" },
    { emoji: "🌊", word: "MAR", count: 1, split: "MAR" },
    { emoji: "🐱", word: "GAT", count: 1, split: "GAT" },
    { emoji: "🌸", word: "FLOR", count: 1, split: "FLOR" },
    { emoji: "🐟", word: "PEIX", count: 1, split: "PEIX" },
    { emoji: "🚂", word: "TREN", count: 1, split: "TREN" },
    { emoji: "🌈", word: "ARC", count: 1, split: "ARC" },
    { emoji: "🏠", word: "CASA", count: 2, split: "CA-SA" },
    { emoji: "🌙", word: "LLUNA", count: 2, split: "LLU-NA" },
    { emoji: "🍎", word: "POMA", count: 2, split: "PO-MA" },
    { emoji: "📚", word: "LLIBRE", count: 2, split: "LLI-BRE" },
    { emoji: "🐶", word: "GOSSET", count: 2, split: "GOS-SET" },
    { emoji: "🍌", word: "PLÀTAN", count: 2, split: "PLÀ-TAN" },
    { emoji: "🍉", word: "MELÓ", count: 2, split: "ME-LÓ" },
    { emoji: "🌳", word: "ARBRE", count: 2, split: "AR-BRE" },
    { emoji: "⭐", word: "ESTRELA", count: 3, split: "ES-TRE-LA" },
    { emoji: "🐢", word: "TORTUGA", count: 3, split: "TOR-TU-GA" },
    { emoji: "🎒", word: "MOTXILLA", count: 3, split: "MO-TXI-LLA" },
    { emoji: "🐘", word: "ELEFANT", count: 3, split: "E-LE-FANT" },
    { emoji: "🍓", word: "MADUIXA", count: 3, split: "MA-DUI-XA" },
    { emoji: "🌻", word: "GIRASOL", count: 3, split: "GI-RA-SOL" },
    { emoji: "🦒", word: "GIRAFA", count: 3, split: "GI-RA-FA" },
    { emoji: "🍅", word: "TOMACA", count: 3, split: "TO-MA-CA" },
    { emoji: "🍊", word: "TARONJA", count: 3, split: "TA-RON-JA" },
    { emoji: "🏫", word: "ESCOLA", count: 3, split: "ES-CO-LA" },
    { emoji: "🎸", word: "GUITARRA", count: 3, split: "GUI-TAR-RA" },
    { emoji: "🐞", word: "MARIETA", count: 4, split: "MA-RI-E-TA" },
    { emoji: "🦋", word: "PAPALLONA", count: 4, split: "PA-PA-LLO-NA" },
    { emoji: "🚲", word: "BICICLETA", count: 4, split: "BI-CI-CLE-TA" },
    { emoji: "🍫", word: "XOCOLATE", count: 4, split: "XO-CO-LA-TE" },
    { emoji: "🦕", word: "DINOSAURE", count: 4, split: "DI-NO-SAU-RE" },
    { emoji: "📞", word: "TELÈFON", count: 3, split: "TE-LÈ-FON" },
    { emoji: "🐊", word: "COCODRIL", count: 3, split: "CO-CO-DRIL" },
    { emoji: "🚁", word: "HELICÒPTER", count: 4, split: "HE-LI-CÒP-TER" },
    { emoji: "🖥️", word: "ORDINADOR", count: 4, split: "OR-DI-NA-DOR" }
  ],

  val_words: [
    { emoji: "🔥", q: "Quin és el CONTRARI de «calent»?", opts: ["Fred", "Gran", "Ràpid", "Dolç"], ans: "Fred", exp: "El contrari de calent és fred." },
    { emoji: "🐘", q: "Quin és el CONTRARI de «gran»?", opts: ["Xicotet", "Alt", "Fort", "Ple"], ans: "Xicotet", exp: "El contrari de gran és xicotet (o menut)." },
    { emoji: "😊", q: "Quin és el CONTRARI d'«alegre»?", opts: ["Trist", "Content", "Divertit", "Net"], ans: "Trist", exp: "El contrari d'alegre és trist." },
    { emoji: "🐢", q: "Quin és el CONTRARI de «lent»?", opts: ["Ràpid", "Baix", "Curt", "Dur"], ans: "Ràpid", exp: "El contrari de lent és ràpid." },
    { emoji: "🌙", q: "Quin és el CONTRARI de «dia»?", opts: ["Nit", "Tarda", "Sol", "Núvol"], ans: "Nit", exp: "El contrari de dia és nit." },
    { emoji: "🚪", q: "Quin és el CONTRARI d'«obert»?", opts: ["Tancat", "Ample", "Buit", "Nou"], ans: "Tancat", exp: "El contrari d'obert és tancat." },
    { emoji: "🥛", q: "Quin és el CONTRARI de «ple»?", opts: ["Buit", "Alt", "Dolç", "Suau"], ans: "Buit", exp: "El contrari de ple és buit." },
    { emoji: "⬆️", q: "Quin és el CONTRARI de «pujar»?", opts: ["Baixar", "Córrer", "Saltar", "Entrar"], ans: "Baixar", exp: "El contrari de pujar és baixar." },
    { emoji: "🍬", q: "Quin és el CONTRARI de «dolç»?", opts: ["Salat", "Roig", "Tou", "Gran"], ans: "Salat", exp: "Dolç i salat són contraris!" },
    { emoji: "🧼", q: "Quin és el CONTRARI de «net»?", opts: ["Brut", "Nou", "Sec", "Llarg"], ans: "Brut", exp: "El contrari de net és brut." },
    { emoji: "📏", q: "Quin és el CONTRARI de «llarg»?", opts: ["Curt", "Alt", "Pesat", "Ample"], ans: "Curt", exp: "El contrari de llarg és curt." },
    { emoji: "😃", q: "Quina paraula significa el MATEIX (sinònim) que «content»?", opts: ["Alegre", "Enfadat", "Cansat", "Dormit"], ans: "Alegre", exp: "Content i alegre són sinònims." },
    { emoji: "🏡", q: "Quina paraula significa el MATEIX que «bonic»?", opts: ["Preciós", "Lleig", "Brut", "Vell"], ans: "Preciós", exp: "Bonic i preciós signifiquen el mateix." },
    { emoji: "🏃", q: "Quin és un SINÒNIM de «ràpid»?", opts: ["Veloç", "Lent", "Alt", "Trist"], ans: "Veloç", exp: "Ràpid i veloç signifiquen el mateix." },
    { emoji: "🗣️", q: "Quin és un SINÒNIM de «xarrar»?", opts: ["Parlar", "Callar", "Dormir", "Cantar"], ans: "Parlar", exp: "Xarrar i parlar són sinònims." },
    { emoji: "👟", q: "Com és el PLURAL de «sabata»?", opts: ["Sabates", "Sabatas", "Sabatons", "Sabata"], ans: "Sabates", exp: "En valencià: «sabata» → «sabates»." },
    { emoji: "🌸", q: "Com és el PLURAL de «flor»?", opts: ["Flors", "Flores", "Florss", "Flor"], ans: "Flors", exp: "El plural de flor és «flors»." },
    { emoji: "🐟", q: "Com és el PLURAL de «peix»?", opts: ["Peixos", "Peixs", "Peixes", "Peix"], ans: "Peixos", exp: "El plural de peix és «peixos»." },
    { emoji: "✏️", q: "Com és el PLURAL de «llapis»?", opts: ["Llapis", "Llapissos", "Llapises", "Llapiz"], ans: "Llapis", exp: "«Un llapis» i «dos llapis» s'escriu igual!" },
    { emoji: "🦁", q: "Com és el FEMENÍ de «lleó»?", opts: ["Lleona", "Lleoa", "Lleons", "Lleonets"], ans: "Lleona", exp: "El femení de lleó és «lleona»." },
    { emoji: "🐱", q: "Com és el FEMENÍ de «gat»?", opts: ["Gata", "Gats", "Gateta", "Gato"], ans: "Gata", exp: "El femení de gat és «gata»." },
    { emoji: "👦", q: "Com és el FEMENÍ de «xiquet»?", opts: ["Xiqueta", "Xiquets", "Xic", "Xica"], ans: "Xiqueta", exp: "El femení de xiquet és «xiqueta»." },
    { emoji: "🍞", q: "Quina paraula és de la família de «PA»?", opts: ["Forn / Panet", "Sabata", "Rellotge", "Núvol"], ans: "Forn / Panet", exp: "Panet ve de la paraula pa!" },
    { emoji: "🌊", q: "Quina paraula és de la família de «MAR»?", opts: ["Mariner", "Muntanya", "Camió", "Finestra"], ans: "Mariner", exp: "Mariner, marea i marí són de la família de mar!" }
  ],

  val_grammar: [
    { emoji: "💧", q: "Quin article posem davant d'«aigua»? ___ aigua", opts: ["L'", "El", "La", "Els"], ans: "L'", hint: "Davant de vocal s'apostrofa!", exp: "Diem «l'aigua» amb apòstrof!" },
    { emoji: "🌳", q: "Quin article posem davant d'«arbre»? ___ arbre", opts: ["L'", "El", "La", "Les"], ans: "L'", hint: "Comença per vocal!", exp: "Diem «l'arbre» amb apòstrof!" },
    { emoji: "🏫", q: "Quin article posem davant d'«escola»? ___ escola", opts: ["L'", "La", "El", "Els"], ans: "L'", hint: "Comença per E (vocal)!", exp: "Diem «l'escola»!" },
    { emoji: "🍎", q: "Tria l'article correcte: ___ pomes són roges.", opts: ["Les", "Els", "La", "El"], ans: "Les", exp: "«Pomes» és femení plural: «Les pomes»." },
    { emoji: "📚", q: "Tria l'article correcte: ___ llibres estan a la taula.", opts: ["Els", "Les", "El", "La"], ans: "Els", exp: "«Llibres» és masculí plural: «Els llibres»." },
    { emoji: "🏃‍♀️", q: "En «Júlia CORR pel pati», quina paraula indica l'ACCIÓ (verb)?", opts: ["Corr", "Júlia", "Pati", "Pel"], ans: "Corr", exp: "«Corr» és el verb (l'acció que fa Júlia)." },
    { emoji: "🎨", q: "En «El llapis VERD pinta molt bé», quina paraula diu COM ÉS (adjectiu)?", opts: ["Verd", "Llapis", "Pinta", "El"], ans: "Verd", exp: "«Verd» és l'adjectiu perquè diu el color del llapis." },
    { emoji: "🐶", q: "En «El gosset MENJA pinso», quin és el VERB?", opts: ["Menja", "Gosset", "Pinso", "El"], ans: "Menja", exp: "«Menja» és l'acció: és el verb!" },
    { emoji: "❓", q: "Quin signe posem al final d'una pregunta? Com et dius___", opts: ["?", ".", ",", ":"], ans: "?", exp: "Les preguntes acaben amb el signe d'interrogació (?)." },
    { emoji: "🎉", q: "Quin signe posem quan expressem alegria o sorpresa? Quina sort___", opts: ["!", "?", ",", ";"], ans: "!", exp: "Les exclamacions porten el signe d'admiració (!)." },
    { emoji: "🧩", q: "Quina frase està BEN ordenada?", opts: ["La gata dorm al sofà.", "Dorm sofà al la gata.", "Sofà la dorm gata al."], ans: "La gata dorm al sofà.", exp: "«La gata dorm al sofà.» té sentit complet!" },
    { emoji: "🧩", q: "Completa la frase: Ahir nosaltres ___ al cine.", opts: ["vam anar", "anirem", "vaig", "vas"], ans: "vam anar", exp: "Com que diu «ahir» (passat) i «nosaltres», és «vam anar»." },
    { emoji: "🧩", q: "Completa la frase: Demà jo ___ un pastís.", opts: ["faré", "vaig fer", "fem", "fas"], ans: "faré", exp: "«Demà» és futur: «Demà jo faré un pastís»." },
    { emoji: "🧩", q: "Quina paraula és un NOM PROPI?", opts: ["València", "ciutat", "cadira", "pilota"], ans: "València", exp: "«València» és el nom propi d'una ciutat!" },
    { emoji: "🧩", q: "Quina paraula NO és una fruita (intrús)?", opts: ["Martell", "Poma", "Pera", "Taronja"], ans: "Martell", exp: "El martell és una ferramenta, no una fruita!" },
    { emoji: "🧩", q: "Quina paraula NO és un mitjà de transport?", opts: ["Armari", "Tren", "Avió", "Bicicleta"], ans: "Armari", exp: "L'armari és un moble, no un transport!" }
  ],

  val_reading: [
    {
      emoji: "🐶",
      story: "En Lluc té un gosset marró que es diu Tobi. Cada vesprada van junts al parc a jugar amb una pilota blava. A Tobi li encanta córrer darrere de la pilota!",
      q: "De quin color és la pilota amb què juguen?",
      opts: ["Blava", "Marró", "Roja", "Verda"],
      ans: "Blava",
      exp: "El text diu que juguen amb una pilota blava (marró és el gosset!)."
    },
    {
      emoji: "🍓",
      story: "Diumenge, Júlia i sa mare van fer un pastís de maduixa per a berenar. Van posar set maduixes dalt de tot i el van compartir amb l'iaia.",
      q: "Quantes maduixes van posar dalt del pastís?",
      opts: ["Set", "Cinc", "Deu", "Dues"],
      ans: "Set",
      exp: "Van posar set maduixes dalt de tot!"
    },
    {
      emoji: "🚲",
      story: "A l'estiu, Pau aprén a anar en bicicleta sense rodetes. Primer es posa el casc verd i les genolleres per a no fer-se mal si cau.",
      q: "Què es posa Pau abans de pujar a la bicicleta?",
      opts: ["El casc verd i les genolleres", "Un paraigua i botes", "Una bufanda roja", "Les ulleres de bussejar"],
      ans: "El casc verd i les genolleres",
      exp: "Sempre cal posar-se el casc per a anar segurs en bici!"
    },
    {
      emoji: "🐞",
      story: "Una marieta roja amb sis puntets negres vivia en un roser del jardí. Quan plovia, s'amagava baix d'una fulla gran per a no banyar-se.",
      q: "On s'amagava la marieta quan plovia?",
      opts: ["Baix d'una fulla gran", "Dins d'una casa", "En un riu", "Dalt d'un núvol"],
      ans: "Baix d'una fulla gran",
      exp: "S'amagava baix d'una fulla gran del roser."
    },
    {
      emoji: "🐢",
      story: "La tortuga Lola és molt tranquil·la i li agrada menjar enciam fresc i carlota. A l'hivern dorm molt perquè fa fred.",
      q: "Què li agrada menjar a la tortuga Lola?",
      opts: ["Enciam i carlota", "Xocolate i gelat", "Peix i formatge", "Sopa calenta"],
      ans: "Enciam i carlota",
      exp: "El text explica que li agrada menjar enciam fresc i carlota."
    },
    {
      emoji: "🌊",
      story: "Dissabte la classe de 2n va anar d'excursió a la platja. Van recollir petxines xicotetes i van construir un castell d'arena enorme.",
      q: "Quin dia va anar la classe d'excursió?",
      opts: ["Dissabte", "Dilluns", "Dimarts", "Divendres"],
      ans: "Dissabte",
      exp: "Van anar d'excursió dissabte."
    },
    {
      emoji: "🍊",
      story: "L'avi de Marc té un hort ple de tarongers. A l'hivern cullen taronges dolces per a fer suc natural cada matí abans d'anar a l'escola.",
      q: "En quina estació cullen les taronges?",
      opts: ["A l'hivern", "A l'estiu", "A la primavera"],
      ans: "A l'hivern",
      exp: "A l'hivern cullen taronges per a fer suc!"
    },
    {
      emoji: "🦉",
      story: "El mussol Blauet dorm durant tot el dia dalt d'un pi molt alt. Quan cau la nit i ix la lluna, obri els seus ulls grossos i ix a volar.",
      q: "Quan dorm el mussol Blauet?",
      opts: ["Durant tot el dia", "Només a la nit", "A l'hora de sopar"],
      ans: "Durant tot el dia",
      exp: "Els mussols són animals nocturns: dormen de dia!"
    },
    {
      emoji: "🎨",
      story: "Hui a classe de Plàstica hem pintat un arc de Sant Martí amb aquarel·les. A Sara se li ha acabat el color blau i Carla li ha deixat el seu.",
      q: "Quin color se li ha acabat a Sara?",
      opts: ["El blau", "El groc", "El verd", "El roig"],
      ans: "El blau",
      exp: "A Sara se li havia acabat el blau i Carla li l'ha deixat!"
    },
    {
      emoji: "🚂",
      story: "El tren groc passa cada matí pel pont de pedra del poble. Quan arriba a l'estació fa «piii-piii!» per a avisar els viatgers.",
      q: "Per on passa el tren groc?",
      opts: ["Pel pont de pedra", "Per dins del mar", "Per damunt d'un núvol"],
      ans: "Pel pont de pedra",
      exp: "Passa cada matí pel pont de pedra del poble."
    },
    {
      emoji: "📚",
      story: "Tots els divendres, la mestra ens porta a la biblioteca. Júlia ha triat un llibre de dinosaures perquè vol saber com vivia el Triceratops.",
      q: "De què tracta el llibre que ha triat Júlia?",
      opts: ["De dinosaures", "De pirates", "De cuina", "De futbol"],
      ans: "De dinosaures",
      exp: "Ha triat un llibre de dinosaures!"
    },
    {
      emoji: "☔",
      story: "Aquest matí el cel estava gris i ha començat a ploure. Martí s'ha posat les botes d'aigua grogues i ha saltat en dos bassals grans.",
      q: "De quin color són les botes d'aigua de Martí?",
      opts: ["Grogues", "Rojes", "Negres", "Blaves"],
      ans: "Grogues",
      exp: "Martí s'ha posat les botes d'aigua grogues!"
    }
  ],

  /* ---------------- CASTELLÀ (AMPLIAT) ---------------- */
  cas_orto: [
    { emoji: "🧀", q: "¿Cómo se escribe correctamente? _eso", opts: ["Queso", "Ceso"], ans: "Queso", hint: "Con E y con I usamos QU.", exp: "Se escribe «queso» (ca, que, qui, co, cu)." },
    { emoji: "🏠", q: "¿Cómo se escribe correctamente? _asa", opts: ["Casa", "Quasa"], ans: "Casa", hint: "Con A, O y U usamos C.", exp: "Se escribe «casa» con C." },
    { emoji: "🦟", q: "¿Cómo se escribe correctamente? Mos_ito", opts: ["Mosquito", "Moscito"], ans: "Mosquito", hint: "Delante de I usamos QU.", exp: "Se escribe «mosquito» con QU." },
    { emoji: "🦓", q: "¿Cómo se escribe correctamente? _ebra", opts: ["Cebra", "Zebra"], ans: "Cebra", hint: "Delante de E e I va C (za, ce, ci, zo, zu).", exp: "Se escribe «cebra» con C." },
    { emoji: "👟", q: "¿Cómo se escribe correctamente? _apato", opts: ["Zapato", "Capato"], ans: "Zapato", hint: "Delante de A, O y U usamos Z.", exp: "Se escribe «zapato» con Z." },
    { emoji: "🍒", q: "¿Cómo se escribe correctamente? _ereza", opts: ["Cereza", "Zereza"], ans: "Cereza", hint: "Delante de E va C (ce) y delante de A va Z (za).", exp: "Se escribe «cereza»." },
    { emoji: "🦊", q: "¿Cómo se escribe correctamente? _orro", opts: ["Zorro", "Corro"], ans: "Zorro", hint: "Con O usamos Z (zo).", exp: "Se escribe «zorro» con Z." },
    { emoji: "🎸", q: "¿Cómo se escribe correctamente? _itarra", opts: ["Guitarra", "Gitarra"], ans: "Guitarra", hint: "Para que suene suave con I necesita la U muda: GUI.", exp: "Se escribe «guitarra» con GU." },
    { emoji: "🦅", q: "¿Cómo se escribe correctamente? Á_ila", opts: ["Águila", "Ágila"], ans: "Águila", hint: "Necesita GUI para sonar suave!", exp: "Se escribe «águila» con GUI." },
    { emoji: "🐶", q: "¿Cómo se escribe correctamente? Pe_o (el animal)", opts: ["Perro", "Pero"], ans: "Perro", hint: "Entre vocales, la R fuerte lleva dos: RR.", exp: "El animal se escribe «perro» con RR." },
    { emoji: "🐭", q: "¿Cómo se escribe correctamente? _atón", opts: ["Ratón", "Rratón"], ans: "Ratón", hint: "Al principio de palabra NUNCA se ponen dos R.", exp: "Al principio siempre una sola R: «ratón»." },
    { emoji: "🚗", q: "¿Cómo se escribe correctamente? Ca_o", opts: ["Carro", "Caro"], ans: "Carro", hint: "Suena fuerte entre vocales: RR!", exp: "Se escribe «carro» con RR." },
    { emoji: "🔔", q: "¿Cómo se escribe correctamente? Ca_pana", opts: ["Campana", "Canpana"], ans: "Campana", hint: "Antes de P y B siempre se escribe M.", exp: "Delante de P siempre va M: «campana»." },
    { emoji: "🚒", q: "¿Cómo se escribe correctamente? Bo_bero", opts: ["Bombero", "Bonbero"], ans: "Bombero", hint: "Antes de B siempre se escribe M.", exp: "Delante de B siempre va M: «bombero»." },
    { emoji: "👒", q: "¿Cómo se escribe correctamente? So_brero", opts: ["Sombrero", "Sonbrero"], ans: "Sombrero", hint: "Delante de B siempre va M!", exp: "«Sombrero» lleva M antes de B." },
    { emoji: "☔", q: "¿Cómo se escribe correctamente? Parag_as", opts: ["Paraguas", "Paragüas"], ans: "Paraguas", hint: "Con A (gua) NO hace falta diéresis.", exp: "«Paraguas» no lleva diéresis." },
    { emoji: "🐧", q: "¿Cómo se escribe correctamente? Ping_ino", opts: ["Pingüino", "Pinguino"], ans: "Pingüino", hint: "Si pronunciamos la U en gui, ¡necesita los dos puntitos!", exp: "«Pingüino» lleva diéresis en la ü." },
    { emoji: "🍦", q: "¿Cómo se escribe correctamente? _elado", opts: ["Helado", "Elado"], ans: "Helado", hint: "Lleva H muda al principio!", exp: "«Helado» se escribe con H inicial." },
    { emoji: "🥚", q: "¿Cómo se escribe correctamente? _uevo", opts: ["Huevo", "Uevo"], ans: "Huevo", hint: "Las palabras que empiezan por hue- llevan H!", exp: "Siempre llevan H las palabras que empiezan por hue-: «huevo»." },
    { emoji: "🦴", q: "¿Cómo se escribe correctamente? _ueso", opts: ["Hueso", "Ueso"], ans: "Hueso", hint: "Empieza por hue-, ¡lleva H!", exp: "«Hueso» se escribe con H." },
    { emoji: "📚", q: "¿Cómo se escribe correctamente? Li_ro", opts: ["Libro", "Livro"], ans: "Libro", hint: "Delante de R siempre se escribe B (br).", exp: "Siempre escribimos B antes de L y R: «libro»." },
    { emoji: "⬜", q: "¿Cómo se escribe correctamente? _lanco", opts: ["Blanco", "Vlanco"], ans: "Blanco", hint: "Delante de L siempre va B (bl)!", exp: "«Blanco» se escribe con B." },
    { emoji: "🌞", q: "¿Cuál está bien escrita?", opts: ["Valencia", "valencia"], ans: "Valencia", hint: "Los nombres de ciudades son nombres propios.", exp: "Los nombres propios siempre empiezan en mayúscula." },
    { emoji: "❓", q: "¿Cuál pregunta está bien escrita en castellano?", opts: ["¿Cómo te llamas?", "Cómo te llamas?"], ans: "¿Cómo te llamas?", hint: "En castellano se abre (¿) y se cierra (?)!", exp: "En castellano siempre ponemos el signo al principio y al final." }
  ],

  cas_grammar: [
    { emoji: "🍎", q: "La palabra «MANZANA» es un...", opts: ["Nombre (sustantivo)", "Adjetivo", "Verbo"], ans: "Nombre (sustantivo)", exp: "«Manzana» nombra una fruta: es un sustantivo." },
    { emoji: "🏃‍♀️", q: "La palabra «CORRER» es un...", opts: ["Verbo (acción)", "Nombre (sustantivo)", "Adjetivo"], ans: "Verbo (acción)", exp: "«Correr» es una acción: es un verbo." },
    { emoji: "🌟", q: "La palabra «BONITO» es un...", opts: ["Adjetivo (cómo es)", "Verbo (acción)", "Nombre (sustantivo)"], ans: "Adjetivo (cómo es)", exp: "«Bonito» dice cómo es algo: es un adjetivo." },
    { emoji: "🐕", q: "La palabra «PERRO» es un...", opts: ["Nombre (sustantivo)", "Verbo (acción)", "Adjetivo"], ans: "Nombre (sustantivo)", exp: "«Perro» nombra un animal: es un sustantivo." },
    { emoji: "🤸", q: "La palabra «SALTAR» es un...", opts: ["Verbo (acción)", "Adjetivo", "Nombre (sustantivo)"], ans: "Verbo (acción)", exp: "«Saltar» es una acción: es un verbo." },
    { emoji: "🧊", q: "En «El agua está FRÍA», la palabra FRÍA es un...", opts: ["Adjetivo (cómo es)", "Verbo (acción)", "Nombre (sustantivo)"], ans: "Adjetivo (cómo es)", exp: "«Fría» dice cómo está el agua: es un adjetivo." },
    { emoji: "📖", q: "En «Júlia LEE un cuento», ¿cuál es el VERBO?", opts: ["Lee", "Júlia", "Cuento", "Un"], ans: "Lee", exp: "«Lee» es la acción que hace Júlia." },
    { emoji: "🎨", q: "En «El lápiz AZUL», ¿cuál es el ADJETIVO?", opts: ["Azul", "Lápiz", "El"], ans: "Azul", exp: "«Azul» nos dice de qué color es el lápiz." },
    { emoji: "👩‍🏫", q: "¿Cuál de estas palabras es un NOMBRE PROPIO?", opts: ["Júlia", "niña", "mesa", "perro"], ans: "Júlia", exp: "«Júlia» es un nombre propio y lleva mayúscula." },
    { emoji: "🍰", q: "¿Qué artículo va delante de «pastel»?", opts: ["El", "La", "Las", "Unas"], ans: "El", exp: "«Pastel» es masculino singular: «El pastel»." },
    { emoji: "🦋", q: "«MARIPOSAS» está en...", opts: ["Femenino plural", "Masculino singular", "Masculino plural"], ans: "Femenino plural", exp: "«Las mariposas» → femenino y plural (varias!)." },
    { emoji: "⏳", q: "En «AYER jugué al parque», el verbo está en...", opts: ["Pasado", "Presente", "Futuro"], ans: "Pasado", exp: "«Ayer jugué» ya ocurrió: es PASADO." },
    { emoji: "⏰", q: "En «AHORA estudio en el PC», el verbo está en...", opts: ["Presente", "Pasado", "Futuro"], ans: "Presente", exp: "«Ahora estudio» ocurre en este momento: es PRESENTE." },
    { emoji: "🚀", q: "En «MAÑANA iremos a la playa», el verbo está en...", opts: ["Futuro", "Pasado", "Presente"], ans: "Futuro", exp: "«Mañana iremos» ocurrirá después: es FUTURO." },
    { emoji: "👫", q: "¿Qué pronombre sustituye a «Marta y yo»?", opts: ["Nosotras / Nosotros", "Él", "Tú", "Ellos"], ans: "Nosotras / Nosotros", exp: "Si me incluyo a mí («y yo»), somos nosotros/nosotras!" },
    { emoji: "🐈", q: "¿Cuál es el plural de «lápiz»?", opts: ["Lápices", "Lápizs", "Lapizes"], ans: "Lápices", exp: "Las palabras terminadas en Z cambian a -CES en plural: «lápices»!" }
  ],

  cas_words: [
    { emoji: "⬆️", q: "¿Cuál es el ANTÓNIMO (contrario) de «subir»?", opts: ["Bajar", "Saltar", "Correr", "Entrar"], ans: "Bajar", exp: "Lo contrario de subir es bajar." },
    { emoji: "💡", q: "¿Cuál es el ANTÓNIMO de «encender»?", opts: ["Apagar", "Iluminar", "Abrir", "Mirar"], ans: "Apagar", exp: "Lo contrario de encender es apagar." },
    { emoji: "😊", q: "¿Cuál es el SINÓNIMO (igual) de «feliz»?", opts: ["Contento", "Triste", "Enfadado", "Lento"], ans: "Contento", exp: "Feliz y contento significan lo mismo." },
    { emoji: "🏃", q: "¿Cuál es el SINÓNIMO de «rápido»?", opts: ["Veloz", "Despacio", "Pequeño", "Antiguo"], ans: "Veloz", exp: "Rápido y veloz son sinónimos." },
    { emoji: "🧊", q: "¿Cuál es el ANTÓNIMO de «duro»?", opts: ["Blando", "Grande", "Pesado", "Alto"], ans: "Blando", exp: "Lo contrario de duro es blando." },
    { emoji: "🧹", q: "¿Cuál es el ANTÓNIMO de «limpio»?", opts: ["Sucio", "Nuevo", "Claro", "Largo"], ans: "Sucio", exp: "Lo contrario de limpio es sucio." },
    { emoji: "🏠", q: "¿Cuál es el SINÓNIMO de «hogar»?", opts: ["Casa", "Calle", "Árbol", "Coche"], ans: "Casa", exp: "Hogar y casa significan lo mismo." },
    { emoji: "🗣️", q: "¿Cuál es el SINÓNIMO de «hablar»?", opts: ["Charlar", "Callar", "Dormir", "Comer"], ans: "Charlar", exp: "Hablar y charlar son sinónimos." },
    { emoji: "🌙", q: "¿Cuál es el ANTÓNIMO de «despierto»?", opts: ["Dormido", "Alegre", "Alto", "Fuerte"], ans: "Dormido", exp: "Lo contrario de despierto es dormido." },
    { emoji: "📦", q: "¿Cuál es el ANTÓNIMO de «pesado»?", opts: ["Ligero", "Grande", "Largo", "Duro"], ans: "Ligero", exp: "Lo contrario de pesado es ligero." },
    { emoji: "🌸", q: "¿Qué palabra es de la familia de «FLOR»?", opts: ["Floristería", "Coche", "Mesa", "Zapato"], ans: "Floristería", exp: "Floristería, florecer y florero son de la familia de flor!" },
    { emoji: "👟", q: "¿Qué palabra es de la familia de «ZAPATO»?", opts: ["Zapatería", "Panadería", "Librería", "Pescadería"], ans: "Zapatería", exp: "Zapatero y zapatería pertenecen a la familia de zapato." },
    { emoji: "🐶", q: "¿Cuál es el DIMINUTIVO de «perro»?", opts: ["Perrito", "Perrazo", "Perros"], ans: "Perrito", exp: "Los diminutivos (-ito/-ita) indican tamaño pequeño: «perrito»." },
    { emoji: "🏠", q: "¿Cuál es el AUMENTATIVO de «casa»?", opts: ["Casaza / Casona", "Casita", "Casas"], ans: "Casaza / Casona", exp: "Los aumentativos indican tamaño grande!" }
  ],

  cas_syllables: [
    { emoji: "☀️", q: "¿Cuántas sílabas tiene «SOL»?", opts: ["1 sílaba", "2 sílabas", "3 sílabas", "4 sílabas"], ans: "1 sílaba", exp: "SOL tiene 1 sílaba (monosílaba)." },
    { emoji: "🐱", q: "¿Cuántas sílabas tiene «GATO»?", opts: ["2 sílabas", "1 sílaba", "3 sílabas", "4 sílabas"], ans: "2 sílabas", exp: "GA-TO tiene 2 sílabas." },
    { emoji: "🍌", q: "¿Cuántas sílabas tiene «PLÁTANO»?", opts: ["3 sílabas", "2 sílabas", "4 sílabas", "1 sílaba"], ans: "3 sílabas", exp: "PLÁ-TA-NO tiene 3 sílabas." },
    { emoji: "🦋", q: "¿Cuántas sílabas tiene «MARIPOSA»?", opts: ["4 sílabas", "2 sílabas", "3 sílabas", "5 sílabas"], ans: "4 sílabas", exp: "MA-RI-PO-SA tiene 4 sílabas." },
    { emoji: "🐘", q: "¿Cuántas sílabas tiene «ELEFANTE»?", opts: ["4 sílabas", "3 sílabas", "2 sílabas", "5 sílabas"], ans: "4 sílabas", exp: "E-LE-FAN-TE tiene 4 sílabas." },
    { emoji: "✏️", q: "«SACA + PUNTAS» forma la palabra compuesta...", opts: ["Sacapuntas", "Puntasaca", "Sacalápiz"], ans: "Sacapuntas", exp: "Dos palabras juntas forman una palabra compuesta: «sacapuntas»!" },
    { emoji: "🌻", q: "«GIRA + SOL» forma la palabra compuesta...", opts: ["Girasol", "Solgira", "Giraluna"], ans: "Girasol", exp: "«Girasol» viene de girar + sol!" },
    { emoji: "☂️", q: "«PARA + AGUAS» forma la palabra compuesta...", opts: ["Paraguas", "Aguapara", "Paralluvia"], ans: "Paraguas", exp: "«Paraguas» es una palabra compuesta (para + aguas)!" },
    { emoji: "🎂", q: "«CUMPLE + AÑOS» forma la palabra compuesta...", opts: ["Cumpleaños", "Añocumple", "Cumpledías"], ans: "Cumpleaños", exp: "«Cumpleaños» une cumple + años!" },
    { emoji: "🕷️", q: "«TELA + ARAÑA» forma la palabra compuesta...", opts: ["Telaraña", "Arañatela", "Telahilo"], ans: "Telaraña", exp: "«Telaraña» une tela + araña!" },
    { emoji: "🏀", q: "«BALÓN + CESTO» forma la palabra compuesta...", opts: ["Baloncesto", "Cestobalón", "Balonpié"], ans: "Baloncesto", exp: "«Baloncesto» une balón + cesto!" },
    { emoji: "🚌", q: "¿Cómo se separa bien «AMIGO» en sílabas?", opts: ["A-MI-GO", "AM-I-GO", "A-MIG-O"], ans: "A-MI-GO", exp: "Se separa A-MI-GO (3 sílabas)." }
  ],

  cas_reading: [
    {
      emoji: "🐱",
      story: "Misi es una gata blanca con ojos verdes. Por la mañana duerme en el sofá y por la tarde persigue mariposas en el patio.",
      q: "¿De qué color son los ojos de Misi?",
      opts: ["Verdes", "Blancos", "Azules", "Negros"],
      ans: "Verdes",
      exp: "Misi es blanca, ¡y sus ojos son verdes!"
    },
    {
      emoji: "🚀",
      story: "Leo quiere ser astronauta cuando sea mayor. Ha hecho un cohete de cartón plateado con ayuda de su hermana Sofía.",
      q: "¿De qué material han hecho el cohete?",
      opts: ["De cartón", "De madera", "De cristal", "De plástico"],
      ans: "De cartón",
      exp: "Hicieron un cohete de cartón plateado."
    },
    {
      emoji: "🌻",
      story: "En el huerto del colegio hemos plantado girasoles y tomates. Cada lunes y jueves los regamos con una regadera amarilla.",
      q: "¿Qué días riegan el huerto?",
      opts: ["Lunes y jueves", "Martes y viernes", "Sábados y domingos", "Todos los días"],
      ans: "Lunes y jueves",
      exp: "Riegan las plantas cada lunes y jueves."
    },
    {
      emoji: "⚽",
      story: "En el recreo, Marta, Hugo y Clara jugaron un partido amistoso. Al terminar, bebieron agua y recogieron el balón.",
      q: "¿Qué hicieron al terminar el partido?",
      opts: ["Bebieron agua y recogieron el balón", "Se fueron a dormir", "Pintaron un cuadro", "Leyeron un mapa"],
      ans: "Bebieron agua y recogieron el balón",
      exp: "¡Muy buena lectura! Bebieron agua y recogieron el balón."
    },
    {
      emoji: "🐝",
      story: "Las abejas vuelan de flor en flor recogiendo néctar dulce. Luego regresan a su colmena y fabrican miel dorada.",
      q: "¿Dónde fabrican la miel las abejas?",
      opts: ["En su colmena", "En un río", "En una cueva de hielo", "En un nido de barro"],
      ans: "En su colmena",
      exp: "Las abejas viven y fabrican miel en la colmena."
    },
    {
      emoji: "🎸",
      story: "A Dani le encanta la música. Los martes va a clase de guitarra y practica una canción muy alegre para el festival de fin de curso.",
      q: "¿Qué instrumento toca Dani?",
      opts: ["La guitarra", "El piano", "La flauta", "La batería"],
      ans: "La guitarra",
      exp: "Dani va a clase de guitarra los martes!"
    },
    {
      emoji: "🧁",
      story: "El abuelo Tomás ha horneado diez magdalenas de limón. Ha puesto cinco en una caja para sus nietos y cinco para los vecinos.",
      q: "¿De qué sabor son las magdalenas?",
      opts: ["De limón", "De fresa", "De chocolate", "De plátano"],
      ans: "De limón",
      exp: "El abuelo horneó magdalenas de limón."
    },
    {
      emoji: "🐬",
      story: "Los delfines son animales muy inteligentes que viven en el mar. Nadan en grupo y saltan fuera del agua jugando con las olas.",
      q: "¿Cómo nadan los delfines?",
      opts: ["En grupo", "Siempre solos", "Por las montañas"],
      ans: "En grupo",
      exp: "Los delfines nadan en grupo y saltan con las olas."
    }
  ],

  /* ---------------- ANGLÉS (AMPLIAT) ---------------- */
  eng_animals: [
    { emoji: "🐶", word: "Dog", ca: "Gos" },
    { emoji: "🐱", word: "Cat", ca: "Gat" },
    { emoji: "🦁", word: "Lion", ca: "Lleó" },
    { emoji: "🐘", word: "Elephant", ca: "Elefant" },
    { emoji: "🐵", word: "Monkey", ca: "Mico" },
    { emoji: "🐸", word: "Frog", ca: "Granota" },
    { emoji: "🐟", word: "Fish", ca: "Peix" },
    { emoji: "🐦", word: "Bird", ca: "Ocell" },
    { emoji: "🐢", word: "Turtle", ca: "Tortuga" },
    { emoji: "🐰", word: "Rabbit", ca: "Conill" },
    { emoji: "🦋", word: "Butterfly", ca: "Papallona" },
    { emoji: "🐞", word: "Ladybird", ca: "Marieta" },
    { emoji: "🐴", word: "Horse", ca: "Cavall" },
    { emoji: "🐄", word: "Cow", ca: "Vaca" },
    { emoji: "🐷", word: "Pig", ca: "Porc" },
    { emoji: "🐑", word: "Sheep", ca: "Ovella" },
    { emoji: "🦆", word: "Duck", ca: "Ànec" },
    { emoji: "🐻", word: "Bear", ca: "Ós" },
    { emoji: "🐯", word: "Tiger", ca: "Tigre" },
    { emoji: "🦒", word: "Giraffe", ca: "Girafa" },
    { emoji: "🦓", word: "Zebra", ca: "Zebra" },
    { emoji: "🐧", word: "Penguin", ca: "Pingüí" },
    { emoji: "🐬", word: "Dolphin", ca: "Dofí" },
    { emoji: "🐍", word: "Snake", ca: "Serp" },
    { emoji: "☀️", word: "Sun", ca: "Sol" },
    { emoji: "🌳", word: "Tree", ca: "Arbre" },
    { emoji: "🌸", word: "Flower", ca: "Flor" },
    { emoji: "🌈", word: "Rainbow", ca: "Arc de Sant Martí" }
  ],

  eng_food: [
    { emoji: "🍎", word: "Apple", ca: "Poma" },
    { emoji: "🍌", word: "Banana", ca: "Plàtan" },
    { emoji: "🍓", word: "Strawberry", ca: "Maduixa" },
    { emoji: "🍊", word: "Orange", ca: "Taronja" },
    { emoji: "🍐", word: "Pear", ca: "Pera" },
    { emoji: "🍉", word: "Watermelon", ca: "Meló d'Alger" },
    { emoji: "🍇", word: "Grapes", ca: "Raïm" },
    { emoji: "🥕", word: "Carrot", ca: "Carlota" },
    { emoji: "🍅", word: "Tomato", ca: "Tomaca" },
    { emoji: "🧀", word: "Cheese", ca: "Formatge" },
    { emoji: "🍞", word: "Bread", ca: "Pa" },
    { emoji: "🥚", word: "Egg", ca: "Ou" },
    { emoji: "🍗", word: "Chicken", ca: "Pollastre" },
    { emoji: "🍕", word: "Pizza", ca: "Pizza" },
    { emoji: "🎂", word: "Cake", ca: "Pastís" },
    { emoji: "🍦", word: "Ice cream", ca: "Gelat" },
    { emoji: "🥛", word: "Milk", ca: "Llet" },
    { emoji: "💧", word: "Water", ca: "Aigua" },
    { emoji: "🧃", word: "Juice", ca: "Suc" },
    { emoji: "🔴", word: "Red", ca: "Roig" },
    { emoji: "🔵", word: "Blue", ca: "Blau" },
    { emoji: "🟡", word: "Yellow", ca: "Groc" },
    { emoji: "🟢", word: "Green", ca: "Verd" },
    { emoji: "🟣", word: "Purple", ca: "Morat" },
    { emoji: "🩷", word: "Pink", ca: "Rosa" },
    { emoji: "🟤", word: "Brown", ca: "Marró" },
    { emoji: "⚫", word: "Black", ca: "Negre" },
    { emoji: "⚪", word: "White", ca: "Blanc" }
  ],

  eng_school: [
    { emoji: "✏️", word: "Pencil", ca: "Llapis" },
    { emoji: "🖊️", word: "Pen", ca: "Bolígraf" },
    { emoji: "📚", word: "Book", ca: "Llibre" },
    { emoji: "📓", word: "Notebook", ca: "Llibreta" },
    { emoji: "🎒", word: "Schoolbag", ca: "Motxilla" },
    { emoji: "✂️", word: "Scissors", ca: "Tisores" },
    { emoji: "📏", word: "Ruler", ca: "Regle" },
    { emoji: "🧽", word: "Rubber", ca: "Goma d'esborrar" },
    { emoji: "👩‍🏫", word: "Teacher", ca: "Mestra / Mestre" },
    { emoji: "👩", word: "Mum", ca: "Mare" },
    { emoji: "👨", word: "Dad", ca: "Pare" },
    { emoji: "👧", word: "Sister", ca: "Germana" },
    { emoji: "👦", word: "Brother", ca: "Germà" },
    { emoji: "👵", word: "Grandma", ca: "Iaia" },
    { emoji: "👴", word: "Grandpa", ca: "Iaio" },
    { emoji: "👶", word: "Baby", ca: "Bebé" },
    { emoji: "👀", word: "Eyes", ca: "Ulls" },
    { emoji: "👃", word: "Nose", ca: "Nas" },
    { emoji: "👂", word: "Ears", ca: "Orelles" },
    { emoji: "👄", word: "Mouth", ca: "Boca" },
    { emoji: "💇‍♀️", word: "Hair", ca: "Cabell" },
    { emoji: "✋", word: "Hand", ca: "Mà" },
    { emoji: "🦶", word: "Foot", ca: "Peu" },
    { emoji: "💪", word: "Arm", ca: "Braç" },
    { emoji: "🦵", word: "Leg", ca: "Cama" },
    { emoji: "🗣️", word: "Head", ca: "Cap" }
  ],

  eng_clothes: [
    { emoji: "👕", word: "T-shirt", ca: "Camiseta" },
    { emoji: "👖", word: "Trousers", ca: "Pantalons" },
    { emoji: "👗", word: "Dress", ca: "Vestit" },
    { emoji: "👟", word: "Shoes", ca: "Sabates" },
    { emoji: "🧦", word: "Socks", ca: "Calcetins" },
    { emoji: "🧥", word: "Coat", ca: "Abric" },
    { emoji: "🧢", word: "Hat", ca: "Gorra / Barret" },
    { emoji: "🧣", word: "Scarf", ca: "Bufanda" },
    { emoji: "🛏️", word: "Bed", ca: "Llit" },
    { emoji: "🪑", word: "Chair", ca: "Cadira" },
    { emoji: "🚪", word: "Door", ca: "Porta" },
    { emoji: "🪟", word: "Window", ca: "Finestra" },
    { emoji: "🛋️", word: "Sofa", ca: "Sofà" },
    { emoji: "🍳", word: "Kitchen", ca: "Cuina" },
    { emoji: "🛁", word: "Bathroom", ca: "Bany" },
    { emoji: "🏡", word: "House", ca: "Casa" },
    { emoji: "⚽", word: "Ball", ca: "Pilota" },
    { emoji: "🧸", word: "Teddy bear", ca: "Ós de peluix" },
    { emoji: "🚲", word: "Bike", ca: "Bicicleta" },
    { emoji: "🪁", word: "Kite", ca: "Milotxa / Cometa" },
    { emoji: "🚂", word: "Train", ca: "Tren" },
    { emoji: "🚗", word: "Car", ca: "Cotxe" }
  ],

  eng_days: [
    { emoji: "1️⃣", word: "One", ca: "U (1)" },
    { emoji: "5️⃣", word: "Five", ca: "Cinc (5)" },
    { emoji: "8️⃣", word: "Eight", ca: "Huit (8)" },
    { emoji: "🔟", word: "Ten", ca: "Deu (10)" },
    { emoji: "1️⃣1️⃣", word: "Eleven", ca: "Onze (11)" },
    { emoji: "1️⃣2️⃣", word: "Twelve", ca: "Dotze (12)" },
    { emoji: "1️⃣5️⃣", word: "Fifteen", ca: "Quinze (15)" },
    { emoji: "1️⃣8️⃣", word: "Eighteen", ca: "Díhuit (18)" },
    { emoji: "2️⃣0️⃣", word: "Twenty", ca: "Vint (20)" },
    { emoji: "📅", word: "Monday", ca: "Dilluns" },
    { emoji: "📅", word: "Tuesday", ca: "Dimarts" },
    { emoji: "📅", word: "Wednesday", ca: "Dimecres" },
    { emoji: "📅", word: "Thursday", ca: "Dijous" },
    { emoji: "📅", word: "Friday", ca: "Divendres" },
    { emoji: "🎉", word: "Saturday", ca: "Dissabte" },
    { emoji: "🌞", word: "Sunday", ca: "Diumenge" },
    { emoji: "☀️", word: "Sunny", ca: "Assolellat" },
    { emoji: "🌧️", word: "Rainy", ca: "Plujós" },
    { emoji: "☁️", word: "Cloudy", ca: "Ennuvolat" },
    { emoji: "💨", word: "Windy", ca: "Ventós" },
    { emoji: "❄️", word: "Snowy", ca: "Nevat" },
    { emoji: "🥶", word: "Cold", ca: "Fred" }
  ],

  eng_sentences: [
    { emoji: "🍎", speak: "I like apples", q: "Completa: «I ___ apples» (M'agraden les pomes)", opts: ["like", "jump", "blue", "book"], ans: "like", exp: "«I like apples» = M'agraden les pomes." },
    { emoji: "🐱", speak: "It is a cat", q: "Completa: «It ___ a cat» (És un gat)", opts: ["is", "are", "am", "have"], ans: "is", exp: "Amb «It» sempre usem «is»: It is a cat!" },
    { emoji: "👋", speak: "Hello, my name is Júlia", q: "Com diem «Hola, em dic Júlia» en anglés?", opts: ["Hello, my name is Júlia", "Goodbye, I am red", "Thank you, pencil", "Good night, table"], ans: "Hello, my name is Júlia", exp: "«Hello, my name is Júlia»!" },
    { emoji: "☀️", speak: "It is sunny today", q: "Fa sol hui! Com es diu en anglés?", opts: ["It is sunny today", "It is raining today", "It is snowing today", "It is windy today"], ans: "It is sunny today", exp: "«Sunny» vol dir assolellat!" },
    { emoji: "🎂", speak: "I am seven years old", q: "Com responem a «How old are you?»", opts: ["I am seven years old", "I am blue", "It is a dog", "Yes, please"], ans: "I am seven years old", exp: "Per a l'edat diem «I am ... years old»." },
    { emoji: "🙏", speak: "Thank you very much", q: "Com donem les gràcies en anglés?", opts: ["Thank you!", "Sorry!", "Sit down!", "Open the book!"], ans: "Thank you!", exp: "«Thank you!» vol dir «Gràcies!»." },
    { emoji: "🐶", speak: "I have got a dog", q: "«Tinc un gos» en anglés:", opts: ["I have got a dog", "I am a dog", "She is green", "Two books"], ans: "I have got a dog", exp: "«I have got a dog» = Tinc un gos." },
    { emoji: "🌧️", speak: "It is raining", q: "Està plovent! Com es diu en anglés?", opts: ["It is raining", "It is sunny", "It is hot", "It is yellow"], ans: "It is raining", exp: "«Raining» vol dir plovent." },
    { emoji: "🏊‍♀️", speak: "I can swim", q: "«Sé nadar / Puc nadar» en anglés:", opts: ["I can swim", "I like chair", "It is Monday", "Two red cats"], ans: "I can swim", exp: "«I can swim» = Puc/sé nadar!" },
    { emoji: "🚲", speak: "I can ride a bike", q: "«Sé anar en bici» en anglés:", opts: ["I can ride a bike", "I am a bike", "Open the door", "Good morning"], ans: "I can ride a bike", exp: "«Ride a bike» vol dir anar en bicicleta." },
    { emoji: "🌅", speak: "Good morning", q: "Com diem «Bon dia» en anglés?", opts: ["Good morning", "Good night", "Goodbye", "See you"], ans: "Good morning", exp: "«Good morning» = Bon dia!" },
    { emoji: "🌙", speak: "Good night", q: "Com diem «Bona nit» en anglés?", opts: ["Good night", "Good morning", "Hello", "Thank you"], ans: "Good night", exp: "«Good night» = Bona nit!" },
    { emoji: "🩷", speak: "My favourite colour is pink", q: "Completa: «My favourite ___ is pink»", opts: ["colour", "dog", "Monday", "book"], ans: "colour", exp: "«My favourite colour is pink» = El meu color favorit és el rosa." },
    { emoji: "🦁", speak: "The lion is big", q: "«El lleó és gran» en anglés:", opts: ["The lion is big", "The lion is small", "The fish is blue", "I like milk"], ans: "The lion is big", exp: "«Big» = gran, «small» = xicotet!" },
    { emoji: "🐭", speak: "The mouse is small", q: "«El ratolí és xicotet» en anglés:", opts: ["The mouse is small", "The mouse is big", "The mouse is green", "It is cold"], ans: "The mouse is small", exp: "«Small» vol dir xicotet." },
    { emoji: "📚", speak: "There are three books", q: "«Hi ha tres llibres» en anglés:", opts: ["There are three books", "There is one cat", "I am happy", "Stand up"], ans: "There are three books", exp: "Per a plural (tres llibres) usem «There are»!" }
  ],

  /* ---------------- MEDI I NATURA (AMPLIAT) ---------------- */
  medi_animals: [
    { emoji: "🐶", q: "El gos, el gat i el dofí beuen llet de xicotets. Què són?", opts: ["Mamífers", "Aus", "Peixos", "Insectes"], ans: "Mamífers", exp: "Els mamífers naixen del ventre de sa mare i mamen llet." },
    { emoji: "🦅", q: "Quin grup d'animals té plomes, bec i ales?", opts: ["Les aus (ocells)", "Els rèptils", "Els amfibis", "Els peixos"], ans: "Les aus (ocells)", exp: "Les aus tenen plomes, ales i naixen d'ous!" },
    { emoji: "🐢", q: "La tortuga i el cocodril tenen escates i naixen d'ous. Què són?", opts: ["Rèptils", "Mamífers", "Aus", "Insectes"], ans: "Rèptils", exp: "Tortugues, serps i sargantanes són rèptils." },
    { emoji: "🐸", q: "La granota pot viure a l'aigua i a la terra i té la pell humida. Què és?", opts: ["Un amfibi", "Un ocell", "Un mamífer", "Un peix"], ans: "Un amfibi", exp: "Les granotes i els gripaus són amfibis!" },
    { emoji: "🐄", q: "Els animals que només mengen plantes (vaca, conill, cavall) són...", opts: ["Herbívors", "Carnívors", "Omnívors"], ans: "Herbívors", exp: "Herbívors = mengen herba i plantes." },
    { emoji: "🦁", q: "Els animals que mengen carn (lleó, tauró, àguila) són...", opts: ["Carnívors", "Herbívors", "Omnívors"], ans: "Carnívors", exp: "Carnívors = mengen carn d'altres animals." },
    { emoji: "🐻", q: "L'ós, el porc i les persones mengem plantes i carn. Què som?", opts: ["Omnívors", "Herbívors", "Carnívors"], ans: "Omnívors", exp: "Els omnívors mengen tant aliments d'origen vegetal com animal!" },
    { emoji: "🐞", q: "La marieta i la papallona NO tenen columna vertebral ni ossos. Són...", opts: ["Invertebrats", "Vertebrats", "Mamífers"], ans: "Invertebrats", exp: "Els insectes són animals invertebrats." },
    { emoji: "🐟", q: "Com respiren els peixos davall de l'aigua?", opts: ["Per les brànquies", "Pels pulmons", "Per les ales"], ans: "Per les brànquies", exp: "Els peixos respiren sota l'aigua gràcies a les brànquies." },
    { emoji: "🐣", q: "Els animals que naixen d'un ou s'anomenen...", opts: ["Ovípars", "Vivípars", "Herbívors"], ans: "Ovípars", exp: "Ovípars = naixen d'ous; vivípars = naixen del ventre de la mare." },
    { emoji: "🐳", q: "La balena viu al mar, però respira aire i dona llet als seus fills. Què és?", opts: ["Un mamífer", "Un peix", "Un amfibi"], ans: "Un mamífer", exp: "La balena i el dofí són mamífers marins!" },
    { emoji: "🦇", q: "Quin és l'únic mamífer que sap volar?", opts: ["El ratpenat", "La gallina", "La papallona", "La tortuga"], ans: "El ratpenat", exp: "El ratpenat té ales, però és un mamífer!" },
    { emoji: "🐝", q: "Quantes potes tenen tots els insectes (formigues, abelles, marietes)?", opts: ["6 potes", "4 potes", "8 potes", "2 potes"], ans: "6 potes", exp: "Els insectes sempre tenen 6 potes (les aranyes en tenen 8!)." },
    { emoji: "🐌", q: "El caragol té closca però NO té ossos ni columna vertebral. Què és?", opts: ["Invertebrat", "Vertebrat", "Rèptil"], ans: "Invertebrat", exp: "El caragol és un mol·lusc invertebrat." },
    { emoji: "🐶", q: "Un animal que viu amb les persones a casa o a la granja és...", opts: ["Domèstic", "Salvatge", "Invertebrat"], ans: "Domèstic", exp: "Gossos, gats, vaques i gallines són animals domèstics." },
    { emoji: "🐘", q: "Els animals que viuen lliures a la natura (selva, bosc, sabana) són...", opts: ["Salvatges", "Domèstics", "De joguet"], ans: "Salvatges", exp: "Lleons, elefants, guineus i àguiles són salvatges." }
  ],

  medi_plants: [
    { emoji: "🌱", q: "Quina part de la planta està davall terra i absorbeix l'aigua?", opts: ["L'arrel", "La flor", "La fulla", "El fruit"], ans: "L'arrel", exp: "Les arrels subjecten la planta i absorbeixen aigua i sals minerals." },
    { emoji: "🌿", q: "Quina part de la planta subjecta les fulles i transporta l'aigua cap amunt?", opts: ["La tija (o tronc)", "La pedra", "L'arrel"], ans: "La tija (o tronc)", exp: "La tija (en els arbres es diu tronc) sosté la planta." },
    { emoji: "🍃", q: "Per on respiren les plantes i fabriquen el seu aliment amb la llum del sol?", opts: ["Per les fulles", "Per les pedres", "Pel fruit"], ans: "Per les fulles", exp: "Les fulles fabriquen l'aliment amb sol, aigua i aire!" },
    { emoji: "🍎", q: "Dins del fruit d'una planta trobem les...", opts: ["Llavors", "Arrels", "Fulles"], ans: "Llavors", exp: "De les llavors poden nàixer plantes noves!" },
    { emoji: "🌳", q: "Els arbres que perden les fulles a la tardor són de fulla...", opts: ["Caduca", "Perenne", "Verda sempre"], ans: "Caduca", exp: "Fulla caduca = cauen a la tardor; perenne = sempre tenen fulles (com el pi!)." },
    { emoji: "🌲", q: "El pi manté les seues fulles verdes tot l'any. És un arbre de fulla...", opts: ["Perenne", "Caduca", "D'aigua"], ans: "Perenne", exp: "Els arbres de fulla perenne no es queden pelats a l'hivern." },
    { emoji: "🧊", q: "En quin estat està l'aigua quan és un glaçó de gel o neu?", opts: ["Sòlid", "Líquid", "Gasós"], ans: "Sòlid", exp: "El gel i la neu són aigua en estat sòlid!" },
    { emoji: "💧", q: "En quin estat està l'aigua dels rius i del mar?", opts: ["Líquid", "Sòlid", "Gasós"], ans: "Líquid", exp: "L'aigua que bevem i dels rius és líquida." },
    { emoji: "♨️", q: "Quan bull aigua a una olla i ix vapor, en quin estat està?", opts: ["Gasós", "Sòlid", "Líquid"], ans: "Gasós", exp: "El vapor d'aigua està en estat gasós!" },
    { emoji: "☁️", q: "De què estan fets els núvols del cel?", opts: ["De gotetes menudes d'aigua", "De cotó de sucre", "De neu de paper"], ans: "De gotetes menudes d'aigua", exp: "Quan el sol calfa l'aigua, puja vapor i forma els núvols!" },
    { emoji: "🍂", q: "En quina estació cauen les fulles i comença el cole?", opts: ["Tardor", "Primavera", "Estiu", "Hivern"], ans: "Tardor", exp: "A la tardor baixen les temperatures i cauen les fulles." },
    { emoji: "🌸", q: "En quina estació ixen moltes flors i els dies s'allarguen?", opts: ["Primavera", "Hivern", "Tardor"], ans: "Primavera", exp: "La primavera és l'estació de les flors!" },
    { emoji: "⛄", q: "Quina és l'estació més freda de l'any?", opts: ["Hivern", "Estiu", "Primavera"], ans: "Hivern", exp: "A l'hivern fa fred i ens posem abric i bufanda." },
    { emoji: "☀️", q: "Què necessiten les plantes per a viure i créixer?", opts: ["Aigua, llum del sol, aire i terra", "Només foscor", "Només pedres"], ans: "Aigua, llum del sol, aire i terra", exp: "Són éssers vius i necessiten aigua, sol, aire i nutrients!" }
  ],

  medi_body: [
    { emoji: "👀", q: "Amb quin sentit veiem els colors i les formes?", opts: ["La vista", "L'oïda", "El gust", "L'olfacte"], ans: "La vista", exp: "L'òrgan de la vista són els ulls." },
    { emoji: "👂", q: "Amb quin sentit escoltem la música i les veus?", opts: ["L'oïda", "El tacte", "La vista", "El gust"], ans: "L'oïda", exp: "Escoltem gràcies al sentit de l'oïda (les orelles)." },
    { emoji: "👃", q: "Quin sentit ens permet olorar una flor o un pastís?", opts: ["L'olfacte", "El tacte", "L'oïda", "La vista"], ans: "L'olfacte", exp: "L'òrgan de l'olfacte és el nas." },
    { emoji: "👅", q: "Quin sentit ens fa notar si una maduixa és dolça o una llima és àcida?", opts: ["El gust", "L'olfacte", "El tacte"], ans: "El gust", exp: "La llengua és l'òrgan del sentit del gust." },
    { emoji: "✋", q: "Amb quin sentit notem si un peluix és suau o una pedra és freda?", opts: ["El tacte", "La vista", "El gust"], ans: "El tacte", exp: "Notem textures i temperatures gràcies a la pell (el tacte)!" },
    { emoji: "🦴", q: "El conjunt de tots els ossos del nostre cos s'anomena...", opts: ["Esquelet", "Múscul", "Estómac"], ans: "Esquelet", exp: "L'esquelet sosté el nostre cos i protegeix els òrgans!" },
    { emoji: "💪", q: "Què és tou, elàstic i ens permet moure els braços i les cames?", opts: ["Els músculs", "Les ungles", "Les dents"], ans: "Els músculs", exp: "Els músculs s'estiren i s'encongeixen per a moure l'esquelet!" },
    { emoji: "🦵", q: "El genoll, el colze i el canell són llocs on s'uneixen ossos. Es diuen...", opts: ["Articulacions", "Pulmons", "Sentits"], ans: "Articulacions", exp: "Les articulacions ens permeten doblegar el cos!" },
    { emoji: "❤️", q: "Quin òrgan batega i impulsa la sang per tot el cos?", opts: ["El cor", "L'estómac", "El genoll"], ans: "El cor", exp: "El cor bomba la sang sense parar." },
    { emoji: "🫁", q: "Quins òrgans s'omplin d'aire quan respirem?", opts: ["Els pulmons", "Els ossos", "Les orelles"], ans: "Els pulmons", exp: "Quan inspirem, l'aire entra fins als dos pulmons!" },
    { emoji: "🧠", q: "Quin òrgan està dins del cap i ens ajuda a pensar, aprendre i recordar?", opts: ["El cervell", "El cor", "El fetge"], ans: "El cervell", exp: "El cervell controla tot el nostre cos i els nostres pensaments!" },
    { emoji: "🦷", q: "Què hem de fer després dels àpats per a cuidar les dents?", opts: ["Raspallar-nos les dents", "Menjar més llepolies", "No beure aigua"], ans: "Raspallar-nos les dents", exp: "Raspallar-se les dents evita les càries!" },
    { emoji: "🥦", q: "Quin d'aquests berenars és el més saludable?", opts: ["Fruita i un entrepà", "Un munt de xuxes", "Refresc amb molt de sucre"], ans: "Fruita i un entrepà", exp: "La fruita i els aliments naturals ens donen energia sana!" },
    { emoji: "😴", q: "Per a tindre energia i créixer, quantes hores hauria de dormir un xiquet de 2n?", opts: ["Unes 10 hores", "3 hores", "1 hora"], ans: "Unes 10 hores", exp: "Dormir bé ajuda el cos i el cervell a créixer sans!" }
  ],

  medi_recycle: [
    { emoji: "🧴", q: "A quin contenidor llancem les botelles de plàstic, llaunes i brics?", opts: ["Groc 🟡", "Blau 🔵", "Verd 🟢", "Marró 🟤"], ans: "Groc 🟡", exp: "Al contenidor GROC van els envasos de plàstic, llaunes i brics!" },
    { emoji: "📦", q: "A quin contenidor llancem el paper i les caixes de cartró?", opts: ["Blau 🔵", "Groc 🟡", "Verd 🟢", "Marró 🟤"], ans: "Blau 🔵", exp: "El paper i el cartró van sempre al contenidor BLAU." },
    { emoji: "🫙", q: "A quin contenidor van els pots i botelles de vidre?", opts: ["Verd 🟢", "Blau 🔵", "Groc 🟡", "Marró 🟤"], ans: "Verd 🟢", exp: "El vidre (sense taps!) va al contenidor VERD." },
    { emoji: "🍌", q: "On llancem les peles de plàtan i les restes de menjar (orgànic)?", opts: ["Marró 🟤", "Blau 🔵", "Groc 🟡", "Verd 🟢"], ans: "Marró 🟤", exp: "Les restes orgàniques van al contenidor MARRÓ." },
    { emoji: "🔋", q: "On hem de portar les piles gastades perquè no contaminen?", opts: ["A un contenidor especial de piles", "A terra al parc", "Al mar"], ans: "A un contenidor especial de piles", exp: "Les piles contaminen molt i sempre van al seu contenidor especial!" },
    { emoji: "🚦", q: "Quan podem creuar pel pas de vianants?", opts: ["Quan el ninot del semàfor està VERD", "Quan està ROIG", "Corrent sense mirar"], ans: "Quan el ninot del semàfor està VERD", exp: "Sempre creuem en verd i mirant a banda i banda!" },
    { emoji: "🚗", q: "Quan viatgem en cotxe, què hem de portar SEMPRE posat?", opts: ["El cinturó de seguretat i la cadireta", "Els peus damunt del seient", "La porta oberta"], ans: "El cinturó de seguretat i la cadireta", exp: "El cinturó ens protegeix sempre en cada viatge!" },
    { emoji: "🏖️", q: "Un paisatge amb platja, penya-segats i mar és un paisatge de...", opts: ["Costa", "Muntanya", "Plana d'interior"], ans: "Costa", exp: "Les platges i el mar formen el paisatge de costa." },
    { emoji: "🏔️", q: "On trobem cims molt alts, valls i boscos d'alta muntanya?", opts: ["Paisatge de muntanya", "Paisatge de costa", "Fons marí"], ans: "Paisatge de muntanya", exp: "Els cims i valls són propis del paisatge de muntanya." },
    { emoji: "🌾", q: "Un terreny molt gran sense muntanyes, ideal per a conrear camps, és una...", opts: ["Plana", "Illa", "Serralada"], ans: "Plana", exp: "Les planes són terrenys plans molt bons per a l'agricultura." },
    { emoji: "🏝️", q: "Un tros de terra envoltat d'aigua per TOTS els costats és una...", opts: ["Illa", "Muntanya", "Vall"], ans: "Illa", exp: "Una illa està envoltada d'aigua per tot arreu!" },
    { emoji: "🚿", q: "Com podem estalviar aigua a casa?", opts: ["Tancant l'aixeta mentre ens ensabonem", "Deixant l'aixeta oberta sempre", "Omplint la banyera cada dia"], ans: "Tancant l'aixeta mentre ens ensabonem", exp: "Tancar l'aixeta ajuda a cuidar l'aigua del planeta!" }
  ],

  medi_space: [
    { emoji: "☀️", q: "El Sol és un planeta o una estrela?", opts: ["Una estrela", "Un planeta", "Un satèl·lit"], ans: "Una estrela", exp: "El Sol és una estrela gegant que ens dona llum i calor!" },
    { emoji: "🌍", q: "Com s'anomena el planeta on vivim?", opts: ["La Terra", "Mart", "La Lluna", "Júpiter"], ans: "La Terra", exp: "Vivim al planeta Terra, el planeta blau!" },
    { emoji: "🌕", q: "Quin astre gira al voltant de la Terra i el veiem de nit?", opts: ["La Lluna", "El Sol", "Saturn"], ans: "La Lluna", exp: "La Lluna és el satèl·lit natural de la Terra." },
    { emoji: "🌞", q: "Per què tenim el DIA i la NIT?", opts: ["Perquè la Terra gira sobre si mateixa", "Perquè el Sol s'apaga", "Perquè plou"], ans: "Perquè la Terra gira sobre si mateixa", exp: "Quan la nostra part mira al Sol és de dia; quan gira i queda a l'ombra és de nit!" },
    { emoji: "⏱️", q: "Quant tarda la Terra a donar una volta completa sobre si mateixa?", opts: ["1 dia (24 hores)", "1 any", "1 hora"], ans: "1 dia (24 hores)", exp: "Una volta sobre si mateixa dura exactament 1 dia (24 hores)!" },
    { emoji: "🗓️", q: "Quant tarda la Terra a donar una volta sencera al voltant del Sol?", opts: ["1 any (365 dies)", "1 setmana", "1 dia"], ans: "1 any (365 dies)", exp: "El moviment al voltant del Sol dura 1 any i provoca les estacions!" },
    { emoji: "🧭", q: "Quins són els 4 punts cardinals?", opts: ["Nord, Sud, Est i Oest", "Dalt, baix, dreta i esquerra", "Sol, Lluna, Mar i Cel"], ans: "Nord, Sud, Est i Oest", exp: "Nord (N), Sud (S), Est (E) i Oest (O)!" },
    { emoji: "🌅", q: "Per quin punt cardinal ix el Sol cada matí?", opts: ["Per l'Est", "Per l'Oest", "Pel Nord"], ans: "Per l'Est", exp: "El Sol ix per l'Est (cap al nostre mar Mediterrani!) i es pon per l'Oest." },
    { emoji: "🪐", q: "Quin planeta del Sistema Solar és famós pels seus anells grans?", opts: ["Saturn", "Mart", "Mercuri"], ans: "Saturn", exp: "Saturn té uns anells espectaculars de gel i roca!" },
    { emoji: "🔴", q: "Quin planeta és conegut com el «planeta roig»?", opts: ["Mart", "La Terra", "Neptú"], ans: "Mart", exp: "Mart té un color rogenc per la seua arena rica en ferro." },
    { emoji: "🌌", q: "Quants planetes té el nostre Sistema Solar?", opts: ["8 planetes", "3 planetes", "20 planetes"], ans: "8 planetes", exp: "Mercuri, Venus, Terra, Mart, Júpiter, Saturn, Urà i Neptú: 8 planetes!" },
    { emoji: "🌑", q: "Quan la Lluna es veu tota redona i brillant al cel, es diu...", opts: ["Lluna plena", "Lluna nova", "Quart minvant"], ans: "Lluna plena", exp: "Quan està completament il·luminada és Lluna plena!" }
  ],

  medi_town: [
    { emoji: "🚒", q: "Quins professionals apaguen incendis i ajuden en emergències?", opts: ["Els bombers i bomberes", "Els forners", "Els pintors"], ans: "Els bombers i bomberes", exp: "Els bombers ens protegeixen i apaguen focs!" },
    { emoji: "🩺", q: "Qui ens cura quan estem malalts al centre de salut o a l'hospital?", opts: ["Metges i infermeres", "Carteres", "Mecànics"], ans: "Metges i infermeres", exp: "Els metges i infermeres cuiden la nostra salut!" },
    { emoji: "🚜", q: "Qui conrea les taronges, les tomaques i les verdures al camp?", opts: ["Els llauradors / agricultors", "Els pilots", "Els músics"], ans: "Els llauradors / agricultors", exp: "Els llauradors treballen la terra per a donar-nos aliments!" },
    { emoji: "🏛️", q: "Com s'anomena l'edifici on treballen l'alcalde o l'alcaldessa d'un poble?", opts: ["Ajuntament", "Supermercat", "Aeroport"], ans: "Ajuntament", exp: "L'ajuntament organitza els serveis del poble o ciutat." },
    { emoji: "🚆", q: "El tren, l'autobús i la bicicleta són mitjans de transport...", opts: ["Terrestres (per terra)", "Marítims (per aigua)", "Aeris (per aire)"], ans: "Terrestres (per terra)", exp: "Circulen per carreteres, carrils bici o vies de tren!" },
    { emoji: "⛵", q: "El vaixell i el submarí són mitjans de transport...", opts: ["Marítims (per aigua)", "Aeris (per aire)", "Terrestres"], ans: "Marítims (per aigua)", exp: "Naveguen pel mar o pels rius." },
    { emoji: "✈️", q: "L'avió i l'helicòpter són mitjans de transport...", opts: ["Aeris (per aire)", "Terrestres", "Marítims"], ans: "Aeris (per aire)", exp: "Volen pel cel!" },
    { emoji: "🏙️", q: "On hi ha edificis molt alts, molts cotxes i moltíssima gent?", opts: ["A la ciutat", "Al bosc", "A una granja xicoteta"], ans: "A la ciutat", exp: "Les ciutats són grans i tenen molts barris i serveis." },
    { emoji: "🏘️", q: "On solen ser les cases més baixetes, els carrers tranquils i prop del camp?", opts: ["Al poble", "A un aeroport", "A un gratacels"], ans: "Al poble", exp: "Els pobles tenen menys habitants i carrers més tranquils!" },
    { emoji: "🌊", q: "Com s'anomena el mar que banya les platges de la Comunitat Valenciana?", opts: ["Mar Mediterrani", "Oceà Àrtic", "Mar Roig"], ans: "Mar Mediterrani", exp: "Les nostres costes estan banyades pel mar Mediterrani!" },
    { emoji: "🗺️", q: "Quines són les 3 províncies de la Comunitat Valenciana?", opts: ["Castelló, València i Alacant", "Madrid, Sevilla i Bilbao", "París, Roma i Londres"], ans: "Castelló, València i Alacant", exp: "Castelló al nord, València al centre i Alacant al sud!" },
    { emoji: "🚌", q: "Per què és bo usar transport públic (autobús, tren, metro)?", opts: ["Contamina menys que anar molts cotxes", "Fa més fum", "Ocupa més carrers"], ans: "Contamina menys que anar molts cotxes", exp: "En un sol autobús viatgen desenes de persones contaminant molt menys!" }
  ],

  /* ---------------- DICTAT EN VALENCIÀ ---------------- */
  val_dictation: [
    { emoji: "🐞", word: "marieta", hint: "L'animalet roig amb puntets negres!" },
    { emoji: "🏠", word: "casa", hint: "On vivim!" },
    { emoji: "🌙", word: "lluna", hint: "Comença per LL!" },
    { emoji: "☀️", word: "sol", hint: "3 lletres!" },
    { emoji: "🍎", word: "poma", hint: "Una fruita deliciosa!" },
    { emoji: "🍌", word: "plàtan", hint: "Fruita groga!" },
    { emoji: "🍓", word: "maduixa", hint: "Acaba en -xa!" },
    { emoji: "🐶", word: "gos", hint: "Una sola S al final!" },
    { emoji: "🐱", word: "gat", hint: "3 lletres!" },
    { emoji: "🐢", word: "tortuga", hint: "Animal molt lent amb closca." },
    { emoji: "🦋", word: "papallona", hint: "Porta LL al mig!" },
    { emoji: "🌳", word: "arbre", hint: "Té arrels, tronc i fulles." },
    { emoji: "🌸", word: "flor", hint: "4 lletres!" },
    { emoji: "📚", word: "llibre", hint: "Comença per LL i porta BR!" },
    { emoji: "🎒", word: "motxilla", hint: "Porta TX i LL!" },
    { emoji: "🚗", word: "cotxe", hint: "Porta TX!" },
    { emoji: "⛵", word: "vaixell", hint: "Comença per V i acaba en LL!" },
    { emoji: "☁️", word: "núvol", hint: "Porta V!" },
    { emoji: "🥁", word: "tambor", hint: "Davant de B sempre va M!" },
    { emoji: "🎺", word: "trompeta", hint: "Davant de P sempre va M!" },
    { emoji: "🐟", word: "peix", hint: "Acaba en X!" },
    { emoji: "🧀", word: "formatge", hint: "Porta TG!" },
    { emoji: "🌧️", word: "pluja", hint: "Davant de A va J!" },
    { emoji: "🎈", word: "baló", hint: "Comença per B!" }
  ],

  /* ---------------- MÚSICA I ART ---------------- */
  music_instruments: [
    { emoji: "🎸", q: "La guitarra té 6 cordes que fem sonar amb els dits. De quina família és?", opts: ["Corda", "Vent", "Percussió"], ans: "Corda", exp: "Guitarra, violí, arpa i piano tenen cordes!" },
    { emoji: "🎻", q: "El violí es toca fregant un arc sobre les cordes. De quina família és?", opts: ["Corda", "Vent", "Percussió"], ans: "Corda", exp: "El violí és un instrument de corda fregada!" },
    { emoji: "🎺", q: "Per a tocar la trompeta hem de bufar aire dins. De quina família és?", opts: ["Vent", "Corda", "Percussió"], ans: "Vent", exp: "Tots els instruments on bufem aire són de VENT!" },
    { emoji: "🪈", q: "La flauta dolça que toquem a l'escola és de la família de...", opts: ["Vent", "Percussió", "Corda"], ans: "Vent", exp: "La flauta sona quan bufem: és de vent!" },
    { emoji: "🥁", q: "El tambor i la bateria sonen quan els colpegem amb baquetes. De quina família són?", opts: ["Percussió", "Vent", "Corda"], ans: "Percussió", exp: "Els instruments que es colpegen o s'agiten són de PERCUSSIÓ!" },
    { emoji: "🪘", q: "Les maraques, el triangle i el xilòfon són instruments de...", opts: ["Percussió", "Vent", "Corda"], ans: "Percussió", exp: "Són instruments de percussió!" },
    { emoji: "🎷", q: "El saxofon sona bufant per la boquilla. A quina família pertany?", opts: ["Vent", "Corda", "Percussió"], ans: "Vent", exp: "El saxofon és un instrument de vent!" },
    { emoji: "🎵", q: "Quantes notes musicals té l'escala bàsica (Do, Re, Mi, Fa, Sol, La, Si)?", opts: ["7 notes", "5 notes", "10 notes", "3 notes"], ans: "7 notes", exp: "Són 7 notes: Do, Re, Mi, Fa, Sol, La, Si!" },
    { emoji: "🎼", q: "Com s'anomenen les 5 línies paral·leles on escrivim les notes musicals?", opts: ["Pentagrama", "Quadre", "Regle", "Laberint"], ans: "Pentagrama", exp: "El pentagrama té 5 línies i 4 espais!" },
    { emoji: "🎶", q: "Quina nota musical va DESPRÉS de MI? (Do, Re, Mi...)", opts: ["Fa", "Sol", "Re", "La"], ans: "Fa", exp: "Do, Re, Mi, FA, Sol, La, Si!" },
    { emoji: "🎶", q: "Quina nota musical va DESPRÉS de SOL? (Do, Re, Mi, Fa, Sol...)", opts: ["La", "Fa", "Si", "Re"], ans: "La", exp: "Després de Sol ve LA!" },
    { emoji: "🤫", q: "En música, un signe que ens indica que NO hem de fer so es diu...", opts: ["Silenci", "Soroll", "Aplaudiment"], ans: "Silenci", exp: "Els silencis són igual d'importants que les notes!" },
    { emoji: "🐘", q: "El so d'un elefant o d'un tambor gran és un so...", opts: ["Greu (baix)", "Agut (molt finet)"], ans: "Greu (baix)", exp: "Els sons grossos i profunds són greus; els dels ocellets són aguts!" },
    { emoji: "🐦", q: "El cant d'un ocellet xicotet o un xiulet és un so...", opts: ["Agut", "Greu"], ans: "Agut", exp: "Els sons finets i alts són aguts!" }
  ],

  music_art: [
    { mix: ["#ef4444", "#facc15"], q: "Si barregem pintura ROJA + GROGA, quin color ix?", opts: ["Taronja 🟠", "Verd 🟢", "Morat 🟣", "Blau 🔵"], ans: "Taronja 🟠", exp: "Roig + Groc = TARONJA!" },
    { mix: ["#3b82f6", "#facc15"], q: "Si barregem pintura BLAVA + GROGA, quin color ix?", opts: ["Verd 🟢", "Taronja 🟠", "Morat 🟣", "Rosa 🩷"], ans: "Verd 🟢", exp: "Blau + Groc = VERD!" },
    { mix: ["#ef4444", "#3b82f6"], q: "Si barregem pintura ROJA + BLAVA, quin color ix?", opts: ["Morat / Violeta 🟣", "Verd 🟢", "Groc 🟡", "Marró 🟤"], ans: "Morat / Violeta 🟣", exp: "Roig + Blau = MORAT (o violeta)!" },
    { mix: ["#ef4444", "#ffffff"], q: "Si barregem pintura ROJA + BLANCA, quin color ix?", opts: ["Rosa 🩷", "Negre ⚫", "Verd 🟢", "Blau 🔵"], ans: "Rosa 🩷", exp: "Roig + Blanc = ROSA!" },
    { mix: ["#0f172a", "#ffffff"], q: "Si barregem pintura NEGRA + BLANCA, quin color ix?", opts: ["Gris ⚪", "Groc 🟡", "Roig 🔴", "Verd 🟢"], ans: "Gris ⚪", exp: "Negre + Blanc = GRIS!" },
    { emoji: "🎨", q: "Quins són els 3 COLORS PRIMARIS tradicionals?", opts: ["Roig, Groc i Blau", "Verd, Taronja i Morat", "Blanc, Negre i Gris"], ans: "Roig, Groc i Blau", exp: "Amb Roig, Groc i Blau podem crear la resta de colors!" },
    { emoji: "🔥", q: "El roig, el taronja i el groc recorden el sol i el foc. Són colors...", opts: ["Càlids", "Freds", "Invisibles"], ans: "Càlids", exp: "Roig, taronja i groc són els colors càlids!" },
    { emoji: "🧊", q: "El blau, el verd i el violeta recorden el mar i el gel. Són colors...", opts: ["Freds", "Càlids", "Metàl·lics"], ans: "Freds", exp: "Blau, verd i violeta són colors freds!" },
    { emoji: "🏖️", q: "Quin famós pintor valencià va pintar les platges i la llum de València?", opts: ["Joaquim Sorolla", "Beethoven", "Mozart"], ans: "Joaquim Sorolla", exp: "Joaquim Sorolla és el «pintor de la llum» valencià!" },
    { emoji: "🌻", q: "Quin famós pintor va pintar «Els Girasols» i «La nit estrelada»?", opts: ["Vincent van Gogh", "Mickey Mouse", "Colom"], ans: "Vincent van Gogh", exp: "Van Gogh va pintar uns girasols grocs famosos arreu del món!" },
    { emoji: "🦋", q: "Si doblem una papallona per la meitat i les dues ales són iguals, diem que és...", opts: ["Simètrica", "Invisible", "Redona"], ans: "Simètrica", exp: "Les papallones i les cares tenen un eix de simetria!" },
    { emoji: "🌈", q: "Quants colors té l'arc de Sant Martí?", opts: ["7 colors", "3 colors", "2 colors", "15 colors"], ans: "7 colors", exp: "Roig, taronja, groc, verd, blau clar, blau fosc i violeta: 7 colors!" }
  ],

  /* ---------------- LÒGICA, ENDEVINALLES I PARAULES ---------------- */
  scramble_words: [
    { emoji: "🐞", word: "MARIETA", lang: "Valencià", hint: "Insecte roig amb puntets!" },
    { emoji: "🌙", word: "LLUNA", lang: "Valencià", hint: "Brilla de nit al cel!" },
    { emoji: "🍎", word: "POMA", lang: "Valencià", hint: "Fruita cruixent!" },
    { emoji: "🐢", word: "TORTUGA", lang: "Valencià", hint: "Porta la casa damunt!" },
    { emoji: "🌸", word: "FLOR", lang: "Valencià", hint: "Fa molt bona olor!" },
    { emoji: "📚", word: "LLIBRE", lang: "Valencià", hint: "Té pàgines per a llegir!" },
    { emoji: "🍓", word: "MADUIXA", lang: "Valencià", hint: "Fruita roja molt dolça!" },
    { emoji: "🌻", word: "GIRASOL", lang: "Valencià", hint: "Mira sempre al sol!" },
    { emoji: "🐱", word: "GATO", lang: "Castellà", hint: "Dice miau!" },
    { emoji: "🐶", word: "PERRO", lang: "Castellà", hint: "Dice guau!" },
    { emoji: "🌈", word: "ARCO", lang: "Castellà", hint: "Arco iris!" },
    { emoji: "🦁", word: "LION", lang: "English", hint: "El rei de la selva en anglés!" },
    { emoji: "🐸", word: "FROG", lang: "English", hint: "Granota en anglés!" },
    { emoji: "🐟", word: "FISH", lang: "English", hint: "Peix en anglés!" },
    { emoji: "🍎", word: "APPLE", lang: "English", hint: "Poma en anglés!" },
    { emoji: "☀️", word: "SUNNY", lang: "English", hint: "Assolellat en anglés!" },
    { emoji: "⭐", word: "STAR", lang: "English", hint: "Estrela en anglés!" },
    { emoji: "📘", word: "BOOK", lang: "English", hint: "Llibre en anglés!" }
  ],

  logic_riddles: [
    { emoji: "❓", q: "Or no és, plata no és; obri la cortina i voràs què és!", opts: ["El plàtan 🍌", "Una pedra 🪨", "Un cotxe 🚗", "Un núvol ☁️"], ans: "El plàtan 🍌", exp: "PLÀ-TA-N! («Plata no és»!)" },
    { emoji: "❓", q: "Blanca per dins, verda per fora; si vols que t'ho diga, espera!", opts: ["La pera 🍐", "La tomaca 🍅", "La neu ❄️", "Una cadira 🪑"], ans: "La pera 🍐", exp: "Es-PERA → La pera!" },
    { emoji: "❓", q: "Tinc quatre potes però no puc caminar; damunt meu poses els plats per a sopar.", opts: ["La taula 🪑", "El gos 🐶", "La pilota ⚽", "El rellotge ⏰"], ans: "La taula 🪑", exp: "La taula té 4 potes i no camina!" },
    { emoji: "❓", q: "Tinc agulles i no cus, tinc números i no sume, però sempre et dic què toca fer.", opts: ["El rellotge ⏰", "Les tisores ✂️", "Un llibre 📚", "Un peix 🐟"], ans: "El rellotge ⏰", exp: "El rellotge té agulles i números!" },
    { emoji: "❓", q: "Vole sense ales, xiulet sense boca, et pegue a la cara i no em pots vore!", opts: ["El vent 💨", "Un avió ✈️", "Un ocell 🐦", "Un globus 🎈"], ans: "El vent 💨", exp: "El vent bufa i no es veu!" },
    { emoji: "❓", q: "Sóc redó com una pilota, isc de matí i done llum i calor a tot el món.", opts: ["El Sol ☀️", "La Lluna 🌙", "Un semàfor 🚦", "Un gelat 🍦"], ans: "El Sol ☀️", exp: "El Sol ens dona llum i calor!" },
    { emoji: "❓", q: "Sempre vaig amb la meua casa damunt i camine a poc a poc sense córrer gens.", opts: ["El caragol / La tortuga 🐌", "El cavall 🐴", "L'àguila 🦅", "El dofí 🐬"], ans: "El caragol / La tortuga 🐌", exp: "Tant el caragol com la tortuga porten la closca a l'esquena!" },
    { emoji: "❓", q: "Tinc fulles però no sóc un arbre; et conte històries sense parlar!", opts: ["El llibre 📚", "Una flor 🌸", "Un tambor 🥁", "Una pilota ⚽"], ans: "El llibre 📚", exp: "Els llibres tenen fulles (pàgines) i conten històries!" },
    { emoji: "❓", q: "Sóc llarg i prim, porte vestit de fusta i quan escric em faig més menut.", opts: ["El llapis ✏️", "El regle 📏", "Un arbre 🌳", "Un tren 🚂"], ans: "El llapis ✏️", exp: "Com més punta li fem al llapis, més xicotet es fa!" },
    { emoji: "❓", q: "Quan plou m'obris damunt del cap; quan fa sol em tanques al racó.", opts: ["El paraigua ☂️", "La motxilla 🎒", "La finestra 🪟", "La sabata 👟"], ans: "El paraigua ☂️", exp: "El paraigua ens protegeix de la pluja!" },
    { emoji: "❓", q: "Què es banya com més seca?", opts: ["La tovallola 🧻", "El peix 🐟", "El sol ☀️", "El pa 🍞"], ans: "La tovallola 🧻", exp: "Quan la tovallola ens seca, ella es banya!" },
    { emoji: "❓", q: "Tinc dents però no mossegue, i cada matí t'ajude a pentinar-te.", opts: ["La pinta 🪮", "El lleó 🦁", "La forquilla 🍴", "El cocodril 🐊"], ans: "La pinta 🪮", exp: "La pinta té pues/dents per a pentinar els cabells!" },
    { emoji: "❓", q: "Quin animal té el coll més llarg del món per a menjar fulles dels arbres alts?", opts: ["La girafa 🦒", "La tortuga 🐢", "El pingüí 🐧", "La granota 🐸"], ans: "La girafa 🦒", exp: "La girafa pot arribar a les copes més altes!" },
    { emoji: "❓", q: "Som 7 germans de colors que eixim al cel quan plou i fa sol alhora.", opts: ["L'arc de Sant Martí 🌈", "Les estreles ⭐", "Els núvols ☁️", "Les fulles 🍃"], ans: "L'arc de Sant Martí 🌈", exp: "L'arc de Sant Martí apareix amb sol i pluja!" }
  ],

  logic_patterns: [
    { emoji: "🔴 🔵 🔴 🔵 🔴 ?", q: "Quin color continua la sèrie?", opts: ["🔵", "🔴", "🟢", "🟡"], ans: "🔵", exp: "Alterna Roig, Blau, Roig, Blau, Roig → BLAU!" },
    { emoji: "🐱 🐶 🐱 🐶 🐱 ?", q: "Quin animal toca ara?", opts: ["🐶", "🐱", "🐸", "🦁"], ans: "🐶", exp: "Gat, Gos, Gat, Gos, Gat → GOS!" },
    { emoji: "⭐ ⭐ 🌙 ⭐ ⭐ ?", q: "Observa bé! Què toca ara?", opts: ["🌙", "⭐", "☀️", "☁️"], ans: "🌙", exp: "El patró és: 2 estreles i 1 lluna → LLUNA!" },
    { emoji: "🍎 🍌 🍓 🍎 🍌 ?", q: "Quina fruita falta al final?", opts: ["🍓", "🍎", "🍌", "🍉"], ans: "🍓", exp: "Poma, Plàtan, Maduixa → es repeteix: MADUIXA!" },
    { emoji: "🔺 🟦 🟢 🔺 🟦 ?", q: "Quina figura continua?", opts: ["🟢", "🔺", "🟦", "⭐"], ans: "🟢", exp: "Triangle, Quadrat, Cercle → CERCLE VERD!" },
    { emoji: "🐞 🦋 🦋 🐞 🦋 ?", q: "Mira quants n'hi ha de cada! Què toca?", opts: ["🦋", "🐞", "🐝", "🐢"], ans: "🦋", exp: "1 marieta, 2 papallones → falta la segona PAPALLONA!" },
    { emoji: "🚗 🚂 ✈️ 🚗 🚂 ?", q: "Quin transport toca ara?", opts: ["✈️", "🚗", "🚂", "⛵"], ans: "✈️", exp: "Cotxe, Tren, Avió → AVIÓ!" },
    { emoji: "☀️ ☁️ 🌧️ ☀️ ☁️ ?", q: "Quin símbol de l'oratge continua?", opts: ["🌧️", "☀️", "☁️", "❄️"], ans: "🌧️", exp: "Sol, Núvol, Pluja → PLUJA!" },
    { emoji: "1️⃣ 2️⃣ 3️⃣ 1️⃣ 2️⃣ ?", q: "Quin nombre toca ara?", opts: ["3️⃣", "1️⃣", "2️⃣", "4️⃣"], ans: "3️⃣", exp: "El patró és 1, 2, 3 → 3!" },
    { emoji: "🎵 🎶 🎵 🎶 🎵 ?", q: "Quina nota toca ara?", opts: ["🎶", "🎵", "🎸", "🥁"], ans: "🎶", exp: "Alterna 🎵 i 🎶 → 🎶!" }
  ],

  /* ---------------- MAPA D'AVENTURA MESCLAT (8 REGNES · 24 NIVELLS · TOT INTERCALAT!) ---------------- */
  adventureKingdoms: [
    {
      id: "k1",
      title: "Regne 1: El Bosc d'Inici",
      sub: "Aventura mesclada! Sumes, Valencià, Anglés, Rellotge i Animals!",
      icon: "🌿",
      bg: "linear-gradient(135deg, #ecfdf5 0%, #dcfce7 100%)",
      border: "#4ade80",
      levels: [
        { id: 1, icon: "🌟", title: "1-1 Camí Mesclat", subject: "math", mode: "sums", qCount: 6, castle: false, mix: ["sums", "val_orto", "sort_medi", "eng_animals", "analog", "subs"] },
        { id: 2, icon: "➕", title: "1-2 Pissarra i Classifica", subject: "math", mode: "sums", qCount: 6, castle: false, mix: ["subs", "val_syllables", "sort_math", "cas_orto", "eng_food", "logic_patterns"] },
        { id: 3, icon: "🐉", title: "Castell del Drac Mix", subject: "math", mode: "tables", qCount: 5, castle: true, mix: ["tables", "sort_valencia", "euros", "medi_plants", "subs"], reward: "🎁 +5 ⭐ · 👑 Llegenda · 🎰 Ruleta!" }
      ]
    },
    {
      id: "k2",
      title: "Regne 2: La Platja del Tresor",
      sub: "Rellotge interactiu, restes portant-ne, anglés, música i euros!",
      icon: "🏖️",
      bg: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)",
      border: "#fbbf24",
      levels: [
        { id: 4, icon: "🕒", title: "2-1 Platja Variada", subject: "clock", mode: "analog", qCount: 6, castle: false, mix: ["analog", "subs", "sort_clock", "music_art", "val_grammar", "euros"] },
        { id: 5, icon: "🕹️", title: "2-2 Posa tu l'Hora!", subject: "clock", mode: "setclock", qCount: 5, castle: false },
        { id: 6, icon: "🐙", title: "Castell del Pop Mix", subject: "clock", mode: "euros", qCount: 5, castle: true, mix: ["euros", "sums", "sort_castella", "medi_body", "shop"], reward: "🎁 +5 ⭐ · 👑 Llegenda · 🎰 Ruleta!" }
      ]
    },
    {
      id: "k3",
      title: "Regne 3: La Muntanya Màgica",
      sub: "Ortografia, taules amb grups, endevinalles, natura i castellà!",
      icon: "🏔️",
      bg: "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)",
      border: "#a78bfa",
      levels: [
        { id: 7, icon: "✍️", title: "3-1 Cim de Lletres i Càlcul", subject: "valencia", mode: "val_orto", qCount: 6, castle: false, mix: ["val_orto", "tables", "medi_recycle", "cas_words", "friends", "eng_clothes"] },
        { id: 8, icon: "🍕", title: "3-2 Pizzes i Contes", subject: "math", mode: "pizza_fractions", qCount: 6, castle: false, mix: ["pizza_fractions", "mini_stories", "cdu", "pizza_fractions", "val_reading", "doubles"] },
        { id: 9, icon: "🧌", title: "Castell del Gegant Mix", subject: "castella", mode: "cas_orto", qCount: 5, castle: true, mix: ["cas_orto", "subs", "logic_riddles", "music_instruments", "compare"], reward: "🎁 +5 ⭐ · 👑 Llegenda · 🎰 Ruleta!" }
      ]
    },
    {
      id: "k4",
      title: "Regne 4: El Cel de les Arts",
      sub: "Anglés amb àudio, música, paraules estelars, geometria i dictat!",
      icon: "☁️",
      bg: "linear-gradient(135deg, #eff6ff 0%, #fce7f3 100%)",
      border: "#60a5fa",
      levels: [
        { id: 10, icon: "🎨", title: "4-1 Núvols de Colors i Mates", subject: "music", mode: "music_art", qCount: 6, castle: false, mix: ["music_art", "sort_english", "geometry", "val_words", "problems", "sort_music"] },
        { id: 11, icon: "🔤", title: "4-2 Paraules Estelars", subject: "logic", mode: "word_scramble", qCount: 5, castle: false },
        { id: 12, icon: "🦁", title: "Castell del Lleó Mix", subject: "music", mode: "music_instruments", qCount: 5, castle: true, mix: ["music_instruments", "tables", "sort_logic", "val_orto", "medi_space"], reward: "🎁 +5 ⭐ · 👑 Llegenda · 🎰 Ruleta!" }
      ]
    },
    {
      id: "k5",
      title: "Regne 5: La Galàxia dels Sabers",
      sub: "L'espai, dictat parlat, euros amb canvi, lògica i contes!",
      icon: "🚀",
      bg: "linear-gradient(135deg, #eef2ff 0%, #cffafe 100%)",
      border: "#6366f1",
      levels: [
        { id: 13, icon: "🪐", title: "5-1 Viatge Intergalàctic", subject: "medi", mode: "medi_space", qCount: 6, castle: false, mix: ["medi_space", "sums", "eng_animals", "cas_reading", "change", "logic_patterns"] },
        { id: 14, icon: "🗣️", title: "5-2 Dictat Espacial", subject: "valencia", mode: "dictation_speech", qCount: 5, castle: false },
        { id: 15, icon: "👾", title: "Castell de l'Alien Mix", subject: "logic", mode: "logic_riddles", qCount: 5, castle: true, mix: ["logic_riddles", "subs", "pizza_fractions", "eng_sentences", "medi_town"], reward: "🎁 +5 ⭐ · 👑 Llegenda · 🎰 Ruleta!" }
      ]
    },
    {
      id: "k6",
      title: "Regne 6: L'Illa de les Pizzes",
      sub: "Fraccions, problemes, animals, valencià i anglés barrejats!",
      icon: "🍕",
      bg: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)",
      border: "#fb923c",
      levels: [
        { id: 16, icon: "🧩", title: "6-1 Reptes de l'Illa", subject: "math", mode: "problems", qCount: 6, castle: false, mix: ["problems", "medi_animals", "val_syllables", "analog", "eng_food", "doubles"] },
        { id: 17, icon: "🔺", title: "6-2 Geometria i Natura", subject: "math", mode: "geometry", qCount: 6, castle: false, mix: ["geometry", "medi_plants", "cas_orto", "tables", "calendar", "music_art"] },
        { id: 18, icon: "👨‍🍳", title: "Castell del Xef Mix", subject: "math", mode: "pizza_fractions", qCount: 5, castle: true, mix: ["pizza_fractions", "sums", "mini_stories", "euros", "val_grammar"], reward: "🎁 +5 ⭐ · 👑 Llegenda · 🎰 Ruleta!" }
      ]
    },
    {
      id: "k7",
      title: "Regne 7: El Bosc dels Contes",
      sub: "Mini-contes, càlcul mental, música, cos humà i castellà!",
      icon: "🦉",
      bg: "linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)",
      border: "#f472b6",
      levels: [
        { id: 19, icon: "📖", title: "7-1 Ruta de Contes i Mates", subject: "valencia", mode: "mini_stories", qCount: 6, castle: false, mix: ["mini_stories", "friends", "medi_body", "eng_school", "subs", "cas_grammar"] },
        { id: 20, icon: "🧱", title: "7-2 Centenes, Rellotge i Art", subject: "math", mode: "cdu", qCount: 6, castle: false, mix: ["cdu", "analog", "music_instruments", "val_orto", "medi_recycle", "logic_riddles"] },
        { id: 21, icon: "🦉", title: "Castell del Mussol Mix", subject: "valencia", mode: "mini_stories", qCount: 5, castle: true, mix: ["mini_stories", "tables", "cas_reading", "eng_clothes", "change"], reward: "🎁 +5 ⭐ · 👑 Llegenda · 🎰 Ruleta!" }
      ]
    },
    {
      id: "k8",
      title: "Regne 8: L'Estadi dels Campions!",
      sub: "El Gran Torneig Final amb TOTES les assignatures de 2n!",
      icon: "⚽",
      bg: "linear-gradient(135deg, #dbeafe 0%, #ffe4e6 100%)",
      border: "#2563eb",
      levels: [
        { id: 22, icon: "⚡", title: "8-1 Semifinal Total", subject: "math", mode: "friends", qCount: 6, castle: false, mix: ["sums", "val_words", "eng_sentences", "pizza_fractions", "medi_space", "problems"] },
        { id: 23, icon: "🏆", title: "8-2 Entrenament de Campiona", subject: "math", mode: "tables", qCount: 6, castle: false, mix: ["tables", "subs", "cas_words", "mini_stories", "euros", "logic_riddles"] },
        { id: 24, icon: "👑", title: "Gran Estadi Final!", subject: "math", mode: "tables", qCount: 6, castle: true, mix: ["sums", "tables", "val_orto", "eng_sentences", "pizza_fractions", "mini_stories"], reward: "👑 +15 ⭐ · 2 Sobres Llegenda · 🎰 2 Tirades!" }
      ]
    }
  ]
};

