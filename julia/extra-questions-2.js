/* =========================================================
   APP DE JÚLIA — SEGONA GRAN AMPLIACIÓ (+210 PREGUNTES NOVES!)
   Superem les 1.000 preguntes curades de 2n de Primària!
   ========================================================= */
(() => {
  "use strict";
  const D = window.JULIA_DATA;
  const M = window.JULIA_MEGA_DATA;
  if (!D) return;

  const extra2 = {
    geometry_bank: [
      { emoji: "🔷", q: "Quants costats té un PENTÀGON?", opts: ["5 costats", "4 costats", "6 costats", "3 costats"], ans: "5 costats", exp: "Penta vol dir 5: el pentàgon té 5 costats!" },
      { emoji: "🐝", q: "Quants costats té un HEXÀGON (com les cel·les de les abelles)?", opts: ["6 costats", "5 costats", "8 costats", "4 costats"], ans: "6 costats", exp: "Hexa vol dir 6: l'hexàgon té 6 costats!" },
      { emoji: "📏", q: "Amb quin instrument mesurem la llargària d'un llapis?", opts: ["Amb un regle (cm)", "Amb una bàscula (kg)", "Amb un rellotge", "Amb un termòmetre"], ans: "Amb un regle (cm)", exp: "Les llargàries curtes es mesuren amb el regle en centímetres!" },
      { emoji: "⚖️", q: "Amb quin instrument sabem quant pesa una bossa de taronges?", opts: ["Amb una bàscula (kg)", "Amb un regle", "Amb un compàs", "Amb una lupa"], ans: "Amb una bàscula (kg)", exp: "La massa/pes es mesura amb la bàscula en quilos o grams!" },
      { emoji: "🌡️", q: "Què mesurem amb un termòmetre?", opts: ["La temperatura (calor/fred)", "L'hora", "El pes", "Els euros"], ans: "La temperatura (calor/fred)", exp: "El termòmetre mesura els graus de temperatura!" },
      { emoji: "🥤", q: "Quants quarts de litre caben dins d'1 litre sencer?", opts: ["4 quarts de litre", "2 quarts de litre", "3 quarts de litre", "10 quarts de litre"], ans: "4 quarts de litre", exp: "4 quarts formen 1 litre sencer!" },
      { emoji: "🚪", q: "Quina forma geomètrica té normalment una porta de casa?", opts: ["Rectangle", "Cercle", "Triangle", "Hexàgon"], ans: "Rectangle", exp: "Té 2 costats llargs i 2 costats curts: és un rectangle!" },
      { emoji: "🍕", q: "Quina forma plana té una porció de pizza?", opts: ["Triangle", "Quadrat", "Rectangle", "Cercle"], ans: "Triangle", exp: "Té 3 costats i 3 puntes: sembla un triangle!" },
      { emoji: "🪙", q: "Quina forma té una moneda d'1 euro?", opts: ["Cercle", "Quadrat", "Triangle", "Cub"], ans: "Cercle", exp: "Les monedes són circulars (cercles)!" },
      { emoji: "🔺", q: "Com s'anomenen les cantonades (puntes) d'un quadrat o triangle?", opts: ["Vèrtexs", "Cercles", "Metres", "Litres"], ans: "Vèrtexs", exp: "On s'uneixen dos costats es diu VÈRTEX!" }
    ],

    calendar_bank: [
      { emoji: "🗓️", q: "Quants mesos té un any sencer?", opts: ["12 mesos", "10 mesos", "7 mesos", "24 mesos"], ans: "12 mesos", exp: "De gener a desembre hi ha 12 mesos!" },
      { emoji: "☀️", q: "Quin mes ve just DESPRÉS de juny?", opts: ["Juliol", "Maig", "Agost", "Abril"], ans: "Juliol", exp: "Juny → JULIOL → Agost!" },
      { emoji: "🎒", q: "Quin mes comença normalment el curs escolar?", opts: ["Setembre", "Gener", "Juliol", "Abril"], ans: "Setembre", exp: "Al setembre comencem el cole!" },
      { emoji: "📅", q: "Si hui és dimecres, quin dia serà DEMÀ?", opts: ["Dijous", "Dimarts", "Divendres", "Dilluns"], ans: "Dijous", exp: "Dimecres → DIJOUS!" },
      { emoji: "📅", q: "Si hui és dilluns, quin dia va ser AHIR?", opts: ["Diumenge", "Dimarts", "Dissabte", "Divendres"], ans: "Diumenge", exp: "Abans de dilluns va ser DIUMENGE!" },
      { emoji: "🎉", q: "Quins dos dies formen el cap de setmana?", opts: ["Dissabte i diumenge", "Dilluns i dimarts", "Dijous i divendres", "Dimecres i dijous"], ans: "Dissabte i diumenge", exp: "Dissabte i diumenge són el cap de setmana!" },
      { emoji: "⏰", q: "Quants minuts té 1 hora sencera?", opts: ["60 minuts", "30 minuts", "100 minuts", "24 minuts"], ans: "60 minuts", exp: "1 hora = 60 minuts!" },
      { emoji: "🏖️", q: "Quina és l'estació més calorosa de l'any?", opts: ["Estiu", "Hivern", "Tardor", "Primavera"], ans: "Estiu", exp: "A l'estiu fa molta calor i anem a la platja o piscina!" }
    ],

    val_orto: [
      { emoji: "🐝", q: "Com s'escriu correctament? A_ella", opts: ["Abella", "Avella"], ans: "Abella", hint: "L'insecte que fa mel va amb B!", exp: "ABELLA s'escriu amb B!" },
      { emoji: "🌬️", q: "Com s'escriu correctament? _ent", opts: ["Vent", "Bent"], ans: "Vent", hint: "Vent i ventall van amb V!", exp: "VENT s'escriu amb V!" },
      { emoji: "⛵", q: "Com s'escriu correctament? _aixell", opts: ["Vaixell", "Baixell"], ans: "Vaixell", hint: "En valencià va amb V!", exp: "En valencià s'escriu VAIXELL amb V!" },
      { emoji: "✈️", q: "Com s'escriu correctament? A_ió", opts: ["Avió", "Abió"], ans: "Avió", hint: "Volar i avió van amb V!", exp: "AVIÓ s'escriu amb V!" },
      { emoji: "🦒", q: "Com s'escriu correctament? _irafa", opts: ["Girafa", "Jirafa"], ans: "Girafa", hint: "Davant d'I posem G!", exp: "En valencià és GIRAFA amb G!" },
      { emoji: "🍦", q: "Com s'escriu correctament? _elat", opts: ["Gelat", "Jelat"], ans: "Gelat", hint: "Davant d'E posem G!", exp: "GELAT s'escriu amb G!" },
      { emoji: "🦁", q: "Com s'escriu correctament? _eó", opts: ["Lleó", "Leó"], ans: "Lleó", hint: "En valencià comença amb LL!", exp: "LLEÓ comença amb LL!" },
      { emoji: "🌙", q: "Com s'escriu correctament? _una", opts: ["Lluna", "Luna"], ans: "Lluna", hint: "En valencià comença amb LL!", exp: "LLUNA comença amb LL!" },
      { emoji: "🐺", q: "Com s'escriu correctament? _op", opts: ["Llop", "Lop"], ans: "Llop", hint: "En valencià comença amb LL!", exp: "LLOP comença amb LL!" },
      { emoji: "🍎", q: "Com s'escriu correctament? Po_a", opts: ["Poma", "Pomma"], ans: "Poma", hint: "Només porta una M!", exp: "POMA s'escriu amb una M!" },
      { emoji: "🛏️", q: "Com s'escriu correctament? _it", opts: ["Llit", "Lit"], ans: "Llit", hint: "Comença amb LL!", exp: "LLIT s'escriu amb LL!" },
      { emoji: "🥛", q: "Com s'escriu correctament? _et", opts: ["Llet", "Let"], ans: "Llet", hint: "Comença amb LL!", exp: "LLET s'escriu amb LL!" },
      { emoji: "🍬", q: "Com s'escriu correctament? Dol_", opts: ["Dolç", "Dols"], ans: "Dolç", hint: "Acaba en C trencada (Ç)!", exp: "DOLÇ s'escriu amb Ç!" },
      { emoji: "🐻", q: "Com s'escriu correctament? Ó_os (plural d'ós)", opts: ["Óssos", "Ósos"], ans: "Óssos", hint: "So de S sorda entre vocals = SS!", exp: "ÓSSOS porta doble SS!" },
      { emoji: "🐟", q: "Com s'escriu correctament? Pei_", opts: ["Peix", "Peis"], ans: "Peix", hint: "Acaba en X!", exp: "PEIX s'escriu amb X!" },
      { emoji: "📦", q: "Com s'escriu correctament? Cai_a", opts: ["Caixa", "Caissa"], ans: "Caixa", hint: "S'escriu amb X!", exp: "CAIXA s'escriu amb X!" },
      { emoji: "👟", q: "Com s'escriu correctament? _abata", opts: ["Sabata", "Zabata"], ans: "Sabata", hint: "En valencià comença amb S!", exp: "SABATA s'escriu amb S!" },
      { emoji: "🦓", q: "Com s'escriu correctament? _ebra", opts: ["Zebra", "Cebra"], ans: "Zebra", hint: "En valencià comença amb Z!", exp: "En valencià és ZEBRA amb Z!" }
    ],

    val_syllables: [
      { emoji: "🚂", word: "TREN", count: 1, split: "TREN" },
      { emoji: "🌊", word: "MAR", count: 1, split: "MAR" },
      { emoji: "🏠", word: "CASA", count: 2, split: "CA-SA" },
      { emoji: "🌙", word: "LLUNA", count: 2, split: "LLU-NA" },
      { emoji: "🍌", word: "PLÀTAN", count: 2, split: "PLÀ-TAN" },
      { emoji: "🐢", word: "TORTUGA", count: 3, split: "TOR-TU-GA" },
      { emoji: "🍓", word: "MADUIXA", count: 3, split: "MA-DUI-XA" },
      { emoji: "🐘", word: "ELEFANT", count: 3, split: "E-LE-FANT" },
      { emoji: "🐊", word: "COCODRIL", count: 3, split: "CO-CO-DRIL" },
      { emoji: "🦖", word: "DINOSAURE", count: 4, split: "DI-NO-SAU-RE" },
      { emoji: "🍫", word: "XOCOLATE", count: 4, split: "XO-CO-LA-TE" },
      { emoji: "🚁", word: "HELICÒPTER", count: 4, split: "HE-LI-CÒP-TER" }
    ],

    val_words: [
      { emoji: "😊", q: "Quin és el CONTRARI de «feliç»?", opts: ["Trist", "Content", "Alegre", "Ràpid"], ans: "Trist", exp: "El contrari de feliç és TRIST!" },
      { emoji: "🧼", q: "Quin és el CONTRARI de «net»?", opts: ["Brut", "Nou", "Blanc", "Suau"], ans: "Brut", exp: "El contrari de net és BRUT!" },
      { emoji: "💡", q: "Quin és el CONTRARI de «encés»?", opts: ["Apagat", "Brillant", "Alt", "Obert"], ans: "Apagat", exp: "El contrari d'encés és APAGAT!" },
      { emoji: "🚪", q: "Quin és el CONTRARI d'«obert»?", opts: ["Tancat", "Ample", "Gran", "Buit"], ans: "Tancat", exp: "El contrari d'obert és TANCAT!" },
      { emoji: "🥛", q: "Quin és el CONTRARI de «ple»?", opts: ["Buit", "Alt", "Llarg", "Fred"], ans: "Buit", exp: "El contrari de ple és BUIT!" },
      { emoji: "🤫", q: "Quin és el CONTRARI de «soroll»?", opts: ["Silenci", "Música", "Crit", "Festa"], ans: "Silenci", exp: "El contrari de soroll és SILENCI!" },
      { emoji: "🐱", q: "Quin és el FEMENÍ de «gat»?", opts: ["Gata", "Gateta", "Gats", "Gossa"], ans: "Gata", exp: "El femení de gat és GATA!" },
      { emoji: "👑", q: "Quin és el FEMENÍ de «rei»?", opts: ["Reina", "Reia", "Princesa", "Dama"], ans: "Reina", exp: "El femení de rei és REINA!" },
      { emoji: "👦", q: "Quin és el PLURAL de «xiquet»?", opts: ["Xiquets", "Xiquetes", "Xiquetos", "Xiquet"], ans: "Xiquets", exp: "Afegim una S: XIQUETS!" },
      { emoji: "🐟", q: "Quin és el PLURAL de «peix»?", opts: ["Peixos", "Peixs", "Peixes", "Peix"], ans: "Peixos", exp: "Les paraules acabades en X fan el plural en -OS: PEIXOS!" }
    ],

    val_grammar: [
      { emoji: "⭐", q: "Quin article posem davant d'«estrela»? ___ estrela", opts: ["L'", "La", "El", "Els"], ans: "L'", hint: "Estrela comença per vocal E!", exp: "S'apostrofa: L'ESTRELA!" },
      { emoji: "🐦", q: "Quin article posem davant d'«ocell»? ___ ocell", opts: ["L'", "El", "La", "Les"], ans: "L'", hint: "Ocell comença per vocal O!", exp: "S'apostrofa: L'OCELL!" },
      { emoji: "🐶", q: "Quin article posem davant de «gossos»? ___ gossos", opts: ["Els", "Les", "El", "La"], ans: "Els", exp: "Gossos és masculí plural: ELS gossos!" },
      { emoji: "🌸", q: "Quin article posem davant de «flors»? ___ flors", opts: ["Les", "Els", "La", "El"], ans: "Les", exp: "Flors és femení plural: LES flors!" },
      { emoji: "🎨", q: "Quina d'aquestes paraules és un VERB (acció)?", opts: ["Pintar", "Pinzell", "Blau", "Paper"], ans: "Pintar", exp: "PINTAR és una acció: és un verb!" },
      { emoji: "🍉", q: "Quina d'aquestes paraules és un ADJECTIU?", opts: ["Dolça", "Menjar", "Síndria", "Plat"], ans: "Dolça", exp: "DOLÇA diu com és la fruita: és un adjectiu!" },
      { emoji: "❓", q: "Quin signe posem al final d'una pregunta? «Com et dius___»", opts: ["?", ".", ",", "!"], ans: "?", exp: "Les preguntes acaben amb el signe d'interrogació (?)!" },
      { emoji: "🎉", q: "Quin signe posem per a expressar sorpresa o alegria? «Quina sort___»", opts: ["!", "?", ",", ";"], ans: "!", exp: "Les exclamacions porten el signe d'admiració (!)!" }
    ],

    cas_orto: [
      { emoji: "🐸", q: "¿Cómo se escribe correctamente? _ana (al principio suena fuerte)", opts: ["Rana", "Rrana"], ans: "Rana", hint: "¡Al principio de palabra NUNCA se escribe RR!", exp: "¡Al principio siempre va una sola R: RANA!" },
      { emoji: "🚗", q: "¿Cómo se escribe correctamente? Ca_o", opts: ["Carro", "Caro"], ans: "Carro", hint: "Sonido fuerte entre vocales = RR!", exp: "¡CARRO se escribe con doble RR!" },
      { emoji: "🐝", q: "¿Cómo se escribe correctamente? A_eja", opts: ["Abeja", "Aveja"], ans: "Abeja", hint: "Abeja se escribe con B!", exp: "¡ABEJA va con B!" },
      { emoji: "🐄", q: "¿Cómo se escribe correctamente? _aca (el animal)", opts: ["Vaca", "Baca"], ans: "Vaca", hint: "El animal va con V!", exp: "¡VACA se escribe con V!" },
      { emoji: "☔", q: "¿Cómo se escribe correctamente? Llu_ia", opts: ["Lluvia", "Llubia"], ans: "Lluvia", hint: "Lluvia va con V!", exp: "¡LLUVIA se escribe con V!" },
      { emoji: "🥚", q: "¿Cómo se escribe correctamente? _uevo", opts: ["Huevo", "Uevo"], ans: "Huevo", hint: "Las palabras que empiezan por hue- llevan H!", exp: "¡HUEVO empieza por HUE- con H!" },
      { emoji: "🦴", q: "¿Cómo se escribe correctamente? _ueso", opts: ["Hueso", "Ueso"], ans: "Hueso", hint: "Empieza por hue-, ¡lleva H!", exp: "¡HUESO lleva H inicial!" },
      { emoji: "🌿", q: "¿Cómo se escribe correctamente? _ierba", opts: ["Hierba", "Ierba"], ans: "Hierba", hint: "Las palabras que empiezan por hie- llevan H!", exp: "¡HIERBA empieza por HIE- con H!" },
      { emoji: "🧙", q: "¿Cómo se escribe correctamente? _ruja", opts: ["Bruja", "Vruja"], ans: "Bruja", hint: "Antes de R siempre se escribe B (br)!", exp: "¡Con BR siempre va B: BRUJA!" },
      { emoji: "⚪", q: "¿Cómo se escribe correctamente? _lanco", opts: ["Blanco", "Vlanco"], ans: "Blanco", hint: "Antes de L siempre se escribe B (bl)!", exp: "¡Con BL siempre va B: BLANCO!" },
      { emoji: "💡", q: "¿Cómo se escribe correctamente? Bo_billa", opts: ["Bombilla", "Bonbilla"], ans: "Bombilla", hint: "Antes de B siempre va M!", exp: "¡BOMBILLA lleva MB!" },
      { emoji: "🎺", q: "¿Cómo se escribe correctamente? Tro_peta", opts: ["Trompeta", "Tronpeta"], ans: "Trompeta", hint: "Antes de P siempre va M!", exp: "¡TROMPETA lleva MP!" }
    ],

    cas_grammar: [
      { emoji: "🐟", q: "¿Cuál es el PLURAL de «pez»?", opts: ["Peces", "Pezs", "Pezes", "Pez"], ans: "Peces", exp: "¡La Z cambia a C antes de E: PECES!" },
      { emoji: "💡", q: "¿Cuál es el PLURAL de «luz»?", opts: ["Luces", "Luzs", "Luzes", "Luz"], ans: "Luces", exp: "¡Z → CES: LUCES!" },
      { emoji: "📖", q: "En «El perro grande», ¿cuál es el ADJETIVO?", opts: ["grande", "perro", "El"], ans: "grande", exp: "¡GRANDE dice cómo es el perro: es el adjetivo!" },
      { emoji: "⚽", q: "En «Júlia chuta el balón», ¿cuál es el VERBO?", opts: ["chuta", "Júlia", "balón", "el"], ans: "chuta", exp: "¡CHUTA es la acción: es el verbo!" },
      { emoji: "🏔️", q: "¿Qué palabra es un NOMBRE PROPIO (se escribe con mayúscula)?", opts: ["Valencia", "ciudad", "montaña", "mesa"], ans: "Valencia", exp: "¡Los nombres de ciudades y personas van en MAYÚSCULA!" },
      { emoji: "👧", q: "«___ jugamos al escondite». ¿Qué pronombre falta?", opts: ["Nosotros", "Yo", "Él", "Tú"], ans: "Nosotros", exp: "¡NOSOTROS jugamos!" }
    ],

    cas_words: [
      { emoji: "☔", q: "¿Qué palabra COMPUESTA sirve para protegerse de la lluvia?", opts: ["Paraguas", "Saltamontes", "Sacapuntas", "Cumpleaños"], ans: "Paraguas", exp: "¡PARA + AGUAS = PARAGUAS!" },
      { emoji: "✏️", q: "¿Qué palabra COMPUESTA sirve para afilar el lápiz?", opts: ["Sacapuntas", "Paraguas", "Baloncesto", "Mediodía"], ans: "Sacapuntas", exp: "¡SACA + PUNTAS = SACAPUNTAS!" },
      { emoji: "🏀", q: "¿Qué palabra COMPUESTA es un deporte con canasta?", opts: ["Baloncesto", "Girasol", "Parabrisas", "Pasatiempo"], ans: "Baloncesto", exp: "¡BALÓN + CESTO = BALONCESTO!" },
      { emoji: "🎂", q: "¿Qué palabra COMPUESTA celebramos una vez al año con velas?", opts: ["Cumpleaños", "Paracaídas", "Lavaplatos", "Espantapájaros"], ans: "Cumpleaños", exp: "¡CUMPLE + AÑOS = CUMPLEAÑOS!" },
      { emoji: "❄️", q: "¿Cuál es el ANTÓNIMO (contrario) de «calor»?", opts: ["Frío", "Sol", "Fuego", "Verano"], ans: "Frío", exp: "¡Lo contrario de calor es FRÍO!" },
      { emoji: "🎵", q: "¿Cuál es un SINÓNIMO de «bonito»?", opts: ["Hermoso", "Feo", "Roto", "Oscuro"], ans: "Hermoso", exp: "¡Bonito y HERMOSO significan lo mismo!" }
    ],

    cas_reading: [
      { emoji: "🐢", story: "La tortuga Catalina caminaba despacio por el jardín buscando lechuga fresca. Encontró una hoja muy crujiente debajo del limonero y la compartió con un pequeño caracol.", q: "¿Con quién compartió Catalina la hoja de lechuga?", opts: ["Con un pequeño caracol", "Con un pájaro", "Con un perro", "Con una rana"], ans: "Con un pequeño caracol", exp: "¡Catalina compartió su lechuga con un caracol!" },
      { emoji: "🎸", story: "El abuelo de Mateo toca la guitarra española todas las tardes en la terraza. Cuando canta canciones antiguas, los vecinos aplauden desde sus balcones.", q: "¿Cuándo toca la guitarra el abuelo de Mateo?", opts: ["Todas las tardes", "De madrugada", "Solo en Navidad", "Por la mañana temprano"], ans: "Todas las tardes", exp: "¡El texto dice que toca todas las tardes!" },
      { emoji: "🌧️", story: "Hoy amaneció lloviendo fuerte, así que Lucía se puso sus botas amarillas de agua y su chubasquero rojo. ¡Le encanta saltar sobre los charcos sin mojarse los pies!", q: "¿De qué color eran las botas de agua de Lucía?", opts: ["Amarillas", "Rojas", "Azules", "Verdes"], ans: "Amarillas", exp: "¡Sus botas de agua eran amarillas!" },
      { emoji: "🚀", story: "En el planetario apagaron todas las luces y el techo se llenó de estrellas brillantes. El guía señaló la Luna y explicó que tarda unos 28 días en dar la vuelta a la Tierra.", q: "¿Cuántos días tarda la Luna en dar la vuelta a la Tierra?", opts: ["Unos 28 días", "Un día", "Un año entero", "Cinco horas"], ans: "Unos 28 días", exp: "¡Tarda aproximadamente 28 días!" }
    ],

    eng_animals: [
      { emoji: "🐧", word: "Penguin", ca: "Pingüí" },
      { emoji: "🐢", word: "Turtle", ca: "Tortuga" },
      { emoji: "🐳", word: "Whale", ca: "Balena" },
      { emoji: "🐬", word: "Dolphin", ca: "Dofí" },
      { emoji: "🦅", word: "Eagle", ca: "Àguila" },
      { emoji: "🐇", word: "Rabbit", ca: "Conill" },
      { emoji: "🐹", word: "Hamster", ca: "Hàmster" },
      { emoji: "🦖", word: "Dinosaur", ca: "Dinosaure" }
    ],

    eng_food: [
      { emoji: "🍌", word: "Banana", ca: "Plàtan" },
      { emoji: "🍓", word: "Strawberry", ca: "Maduixa" },
      { emoji: "🍒", word: "Cherry", ca: "Cirera" },
      { emoji: "🧀", word: "Cheese", ca: "Formatge" },
      { emoji: "🍕", word: "Pizza", ca: "Pizza" },
      { emoji: "🥛", word: "Milk", ca: "Llet" },
      { emoji: "💧", word: "Water", ca: "Aigua" },
      { emoji: "🍞", word: "Bread", ca: "Pa" }
    ],

    eng_school: [
      { emoji: "✂️", word: "Scissors", ca: "Tisores" },
      { emoji: "📏", word: "Ruler", ca: "Regle" },
      { emoji: "🖍️", word: "Crayon", ca: "Cera de color" },
      { emoji: "🎒", word: "Backpack", ca: "Motxilla" },
      { emoji: "👩‍🏫", word: "Teacher", ca: "Mestra / Professor" },
      { emoji: "🖥️", word: "Computer", ca: "Ordinador" }
    ],

    eng_clothes: [
      { emoji: "🧢", word: "Cap", ca: "Gorra" },
      { emoji: "🧣", word: "Scarf", ca: "Bufanda" },
      { emoji: "🧤", word: "Gloves", ca: "Guants" },
      { emoji: "👗", word: "Dress", ca: "Vestit" },
      { emoji: "👟", word: "Trainers", ca: "Sabatilles esportives" },
      { emoji: "🧥", word: "Coat", ca: "Abric" }
    ],

    eng_sentences: [
      { emoji: "🌧️", speak: "It is raining today", q: "Què vol dir «It is raining today»?", opts: ["Hui està plovent", "Hui fa molt sol", "Hui neva", "Tinc son"], ans: "Hui està plovent", exp: "It is raining = Està plovent!" },
      { emoji: "🍓", speak: "I love strawberries", q: "Què vol dir «I love strawberries»?", opts: ["M'encanten les maduixes", "No m'agrada la llet", "Tinc un gat", "Anem al parc"], ans: "M'encanten les maduixes", exp: "I love strawberries = M'encanten les maduixes!" },
      { emoji: "🏫", speak: "I go to school by bus", q: "Com va al cole qui diu «I go to school by bus»?", opts: ["En autobús 🚌", "En bici 🚲", "Caminant 🚶", "En tren 🚂"], ans: "En autobús 🚌", exp: "By bus = en autobús!" },
      { emoji: "🐦", speak: "Birds can fly", q: "Completa: «Birds can ___» (Els ocells saben volar)", opts: ["fly", "swim", "read", "cook"], ans: "fly", exp: "Birds can FLY!" },
      { emoji: "🐟", speak: "Fish can swim", q: "Completa: «Fish can ___» (Els peixos saben nadar)", opts: ["swim", "fly", "run", "sing"], ans: "swim", exp: "Fish can SWIM!" },
      { emoji: "☀️", speak: "Good morning everyone", q: "Quan diem «Good morning»?", opts: ["Pel matí (Bon dia)", "A la nit (Bona nit)", "Per a acomiadar-se", "Quan mengem"], ans: "Pel matí (Bon dia)", exp: "Good morning = Bon dia!" },
      { emoji: "🌙", speak: "Good night sleep well", q: "Quan diem «Good night»?", opts: ["Abans d'anar a dormir (Bona nit)", "En alçar-se", "A l'hora del pati", "Al migdia"], ans: "Abans d'anar a dormir (Bona nit)", exp: "Good night = Bona nit!" },
      { emoji: "🙏", speak: "Thank you very much", q: "Què significa «Thank you very much»?", opts: ["Moltes gràcies", "Perdó", "Hola", "Adéu"], ans: "Moltes gràcies", exp: "Thank you very much = Moltes gràcies!" }
    ],

    medi_animals: [
      { emoji: "🐧", q: "El pingüí té plomes i bec, però no vola (nada genial!). Quin grup d'animals és?", opts: ["Au (ocell)", "Peix", "Mamífer", "Rèptil"], ans: "Au (ocell)", exp: "Encara que no vole, el pingüí té plomes i pon ous: és una AU!" },
      { emoji: "🦇", q: "El ratpenat vola de nit, té pèl i mama llet de xicotet. Què és?", opts: ["Mamífer", "Au", "Insecte", "Rèptil"], ans: "Mamífer", exp: "És l'únic mamífer capaç de volar de veritat!" },
      { emoji: "🕷️", q: "Quantes potes té una aranya?", opts: ["8 potes", "6 potes", "4 potes", "10 potes"], ans: "8 potes", exp: "Les aranyes són aràcnids i tenen 8 potes!" },
      { emoji: "🐟", q: "Per on respiren els peixos davall de l'aigua?", opts: ["Per les brànquies", "Pels pulmons", "Per les aletes", "Per la cua"], ans: "Per les brànquies", exp: "Els peixos agafen l'oxigen de l'aigua per les BRÀNQUIES!" },
      { emoji: "🦋", q: "Abans de convertir-se en papallona, què era?", opts: ["Una eruga (cuc)", "Un peixet", "Un ocell", "Una formiga"], ans: "Una eruga (cuc)", exp: "Fa la metamorfosi: eruga → crisàlide → papallona!" },
      { emoji: "🐪", q: "Quin animal viu al desert i pot aguantar molts dies sense beure aigua?", opts: ["El camell / dromedari", "El pingüí", "La foca", "El dofí"], ans: "El camell / dromedari", exp: "Els camells estan perfectament adaptats al desert!" }
    ],

    medi_plants: [
      { emoji: "🌳", q: "Com s'anomenen els arbres als quals els cauen totes les fulles a la tardor?", opts: ["De fulla caduca", "De fulla perenne", "De fulla blava", "Sense tronc"], ans: "De fulla caduca", exp: "Fulla CADUCA = cau a la tardor!" },
      { emoji: "🌲", q: "El pi i el taronger tenen fulles verdes TOT l'any. Són arbres de fulla...", opts: ["Perenne", "Caduca", "Seca", "Màgica"], ans: "Perenne", exp: "Fulla PERENNE = sempre verda tot l'any!" },
      { emoji: "🐝", q: "Quin insecte ajuda moltíssim les flors portant el pol·len d'una flor a una altra?", opts: ["L'abella", "El mosquit", "La puça", "El tauró"], ans: "L'abella", exp: "Les abelles pol·linitzen les flors i fan possible fruites i verdures!" },
      { emoji: "🍎", q: "Dins de la fruita (com una poma o taronja), què trobem per a plantar un nou arbre?", opts: ["Les llavors", "Les arrels", "Les branques", "Les pedres"], ans: "Les llavors", exp: "De cada llavor pot nàixer una nova planta!" },
      { emoji: "💧", q: "L'aigua del mar és salada. Com és l'aigua dels rius i les fonts?", opts: ["Aigua dolça", "Aigua amb sucre", "Aigua salada", "Aigua verda"], ans: "Aigua dolça", exp: "Els rius, llacs i fonts porten AIGUA DOLÇA!" }
    ],

    medi_body: [
      { emoji: "🧠", q: "Quin òrgan dins del cap ens ajuda a pensar, recordar i controlar tot el cos?", opts: ["El cervell", "El cor", "El fetge", "Els pulmons"], ans: "El cervell", exp: "El CERVELL és l'ordinador increïble del nostre cos!" },
      { emoji: "👅", q: "Quin sentit fem servir amb la llengua per a notar si una cosa és dolça o salada?", opts: ["El gust", "La vista", "L'oïda", "El tacte"], ans: "El gust", exp: "Amb la llengua notem els sabors: el GUST!" },
      { emoji: "✋", q: "Quin sentit fem servir amb la pell i les mans per a notar si una cosa és suau o freda?", opts: ["El tacte", "L'olfacte", "El gust", "L'oïda"], ans: "El tacte", exp: "Tota la pell ens dona el sentit del TACTE!" },
      { emoji: "👂", q: "Quin òrgan ens permet escoltar música i la veu dels amics?", opts: ["L'orella (oïda)", "Els ulls", "El nas", "La boca"], ans: "L'orella (oïda)", exp: "Les orelles són l'òrgan de l'OÏDA!" },
      { emoji: "🥗", q: "Quants gots d'aigua o quina beguda és la millor i més sana per a cada dia?", opts: ["Aigua fresca", "Refrescs amb molt de sucre", "Café", "Llimona pura"], ans: "Aigua fresca", exp: "L'aigua és la beguda més sana per al nostre cos!" },
      { emoji: "😴", q: "Per què és tan important dormir 9–10 hores cada nit a 2n de Primària?", opts: ["Per a créixer, descansar i aprendre millor", "Per a no jugar mai", "No serveix de res", "Només dormen els gats"], ans: "Per a créixer, descansar i aprendre millor", exp: "Mentre dormim el cos creix i el cervell guarda tot el que hem après!" }
    ],

    medi_recycle: [
      { emoji: "🔋", q: "On hem de portar les piles gastades perquè no contaminen?", opts: ["A un contenidor especial de piles", "Al contenidor blau", "A terra al parc", "A l'orgànic"], ans: "A un contenidor especial de piles", exp: "Les piles porten metalls pesats i van al seu contenidor especial!" },
      { emoji: "💧", q: "Què hem de fer amb l'aixeta mentre ens raspallem les dents?", opts: ["Tancar-la per a estalviar aigua", "Deixar-la oberta a tope", "No importar-nos", "Tirar sabó al riu"], ans: "Tancar-la per a estalviar aigua", exp: "Tancant l'aixeta estalviem molts litres d'aigua cada dia!" },
      { emoji: "🏔️", q: "Un paisatge amb platges, penya-segats i mar és un paisatge de...", opts: ["Costa", "Muntanya", "Desert", "Selva"], ans: "Costa", exp: "Allò que toca la mar és un paisatge de COSTA!" },
      { emoji: "🚲", q: "Què ens hem de posar sempre al cap quan anem en bicicleta o patinet?", opts: ["El casc ben cordat", "Una gorra de tela", "Res", "Un paraigua"], ans: "El casc ben cordat", exp: "El CASC protegeix el nostre cap!" },
      { emoji: "🚗", q: "Quan pugem al cotxe, què és obligatori fer abans d'arrancar?", opts: ["Cordar-se el cinturó a la cadireta", "Posar la música forta", "Obrir la finestra", "Alçar-se"], ans: "Cordar-se el cinturó a la cadireta", exp: "El cinturó de seguretat ens protegeix sempre!" }
    ],

    medi_space: [
      { emoji: "☀️", q: "El Sol és un planeta o una estrela?", opts: ["Una estrela!", "Un planeta", "Un satèl·lit", "Un asteroide"], ans: "Una estrela!", exp: "El Sol és la nostra ESTRELA més pròxima!" },
      { emoji: "🌍", q: "Quin moviment fa la Terra per a produir el DIA i la NIT?", opts: ["Gira sobre si mateixa (rotació)", "Es para quieta", "Cau cap avall", "Canvia de color"], ans: "Gira sobre si mateixa (rotació)", exp: "La rotació dura 24 hores i fa el dia i la nit!" },
      { emoji: "🗓️", q: "Quant tarda la Terra a fer una volta sencera al voltant del Sol (translació)?", opts: ["1 any (365 dies)", "1 dia", "1 setmana", "1 mes"], ans: "1 any (365 dies)", exp: "Una volta al Sol dura 1 any i crea les 4 estacions!" },
      { emoji: "🌌", q: "Com s'anomena la nostra galàxia plena de milions d'estreles?", opts: ["La Via Làctia", "El Planeta Blau", "La Lluna Plena", "L'Arc de Sant Martí"], ans: "La Via Làctia", exp: "Vivim a la galàxia anomenada VIA LÀCTIA!" },
      { emoji: "🧭", q: "Si mires cap al NORD, quin punt cardinal queda just a la teua esquena?", opts: ["El SUD", "L'Est", "L'Oest", "El cel"], ans: "El SUD", exp: "Davant el Nord, darrere el SUD!" }
    ],

    medi_town: [
      { emoji: "🍞", q: "Qui fa el pa i les magdalenes ben de matí?", opts: ["El forner / la fornera", "El fuster", "El veterinari", "El pilot"], ans: "El forner / la fornera", exp: "Al forn el forner prepara el pa cada matinada!" },
      { emoji: "🐶", q: "A qui portem el nostre gos o gat quan es posa malalt?", opts: ["Al veterinari / a la veterinària", "Al dentista", "Al mecànic", "Al perruquer"], ans: "Al veterinari / a la veterinària", exp: "Els veterinaris són els metges dels animals!" },
      { emoji: "🚆", q: "Quin d'aquests és un transport COL·LECTIU (porta molta gent junta i contamina menys)?", opts: ["El tren o autobús", "Un patinet", "Una bicicleta", "Una moto"], ans: "El tren o autobús", exp: "El transport públic porta moltes persones alhora!" },
      { emoji: "📮", q: "Qui reparteix les cartes i paquets per les cases del poble?", opts: ["El carter / la cartera", "El metge", "El pescador", "El paleta"], ans: "El carter / la cartera", exp: "Els carters i repartidors porten el correu!" },
      { emoji: "🌊", q: "Quina mar banya les platges de la Comunitat Valenciana?", opts: ["La mar Mediterrània", "L'oceà Àrtic", "La mar Roja", "L'oceà Índic"], ans: "La mar Mediterrània", exp: "Les nostres costes estan banyades per la MAR MEDITERRÀNIA!" }
    ],

    music_instruments: [
      { emoji: "🪈", q: "La flauta dolça que toquem al cole és de la família de...", opts: ["Vent", "Corda", "Percussió"], ans: "Vent", exp: "Hi bufem aire: és de VENT!" },
      { emoji: "🎹", q: "Quina nota va just ABANS de MI?", opts: ["RE", "FA", "SOL", "LA"], ans: "RE", exp: "DO - RE - MI!" },
      { emoji: "🔔", q: "El triangle i les maraques són instruments de...", opts: ["Percussió", "Vent", "Corda"], ans: "Percussió", exp: "Es colpegen o es sacsegen: PERCUSSIÓ!" },
      { emoji: "🎷", q: "El saxòfon brilla molt i s'hi bufa per una canya. De quina família és?", opts: ["Vent", "Corda", "Percussió"], ans: "Vent", exp: "El saxòfon és un instrument de VENT!" },
      { emoji: "🎶", q: "Quina nota és la més AGUDA (alta) d'aquestes?", opts: ["SI", "DO greu", "RE", "MI"], ans: "SI", exp: "DO-RE-MI-FA-SOL-LA-SI: el SI és la més aguda!" },
      { emoji: "🤫", q: "En música, com s'anomena el moment en què NO sona cap instrument?", opts: ["Silenci", "Forte", "Ritme", "Piano"], ans: "Silenci", exp: "El SILENCI també forma part de la música!" }
    ],

    music_art: [
      { mix: ["#3b82f6", "#facc15"], q: "Si barregem pintura BLAVA + GROGA, quin color apareix?", opts: ["Verd 🟢", "Taronja 🟠", "Morat 🟣", "Rosa 🩷"], ans: "Verd 🟢", exp: "Blau + Groc = VERD!" },
      { mix: ["#ef4444", "#3b82f6"], q: "Si barregem pintura ROJA + BLAVA, quin color apareix?", opts: ["Morat / Violeta 🟣", "Verd 🟢", "Taronja 🟠", "Groc 🟡"], ans: "Morat / Violeta 🟣", exp: "Roig + Blau = MORAT!" },
      { mix: ["#ef4444", "#ffffff"], q: "Si barregem pintura ROJA + BLANCA, quin color suau ix?", opts: ["Rosa 🩷", "Negre ⚫", "Verd 🟢", "Blau 🔵"], ans: "Rosa 🩷", exp: "Roig + Blanc = ROSA!" },
      { mix: ["#111827", "#ffffff"], q: "Si barregem pintura NEGRA + BLANCA, quin color apareix?", opts: ["Gris 🩶", "Groc 🟡", "Taronja 🟠", "Verd 🟢"], ans: "Gris 🩶", exp: "Negre + Blanc = GRIS!" }
    ],

    scramble_words: [
      { emoji: "🍓", word: "MADUIXA", lang: "Valencià", hint: "Fruita roja molt dolça!" },
      { emoji: "🐢", word: "TORTUGA", lang: "Valencià", hint: "Porta la casa a l'esquena!" },
      { emoji: "🐬", word: "DOFI", lang: "Valencià", hint: "Animal marí molt llest!" },
      { emoji: "🌻", word: "GIRASOL", lang: "Valencià", hint: "Flor groga que mira el sol!" },
      { emoji: "🎈", word: "GLOBUS", lang: "Valencià", hint: "S'infla d'aire a les festes!" },
      { emoji: "⭐", word: "ESTRELA", lang: "Valencià", hint: "Brilla de nit al cel!" },
      { emoji: "🍕", word: "PIZZA", lang: "Valencià", hint: "Redona amb formatge i tomaca!" },
      { emoji: "🐶", word: "PUPPY", lang: "English", hint: "Gosset xicotet en anglés!" },
      { emoji: "🌈", word: "RAINBOW", lang: "English", hint: "Arc de Sant Martí en anglés!" },
      { emoji: "🍎", word: "GREEN", lang: "English", hint: "Color verd en anglés!" }
    ],

    logic_riddles: [
      { emoji: "❓", q: "Tinc 4 rodes, volant i portes, i et porte de viatge per la carretera.", opts: ["El cotxe 🚗", "La bicicleta 🚲", "El vaixell ⛵", "L'avió ✈️"], ans: "El cotxe 🚗", exp: "El cotxe té 4 rodes i volant!" },
      { emoji: "❓", q: "Vaig de flor en flor fent «bzzzz», sóc groga i negra i faig mel dolça!", opts: ["L'abella 🐝", "La formiga 🐜", "La marieta 🐞", "El cargol 🐌"], ans: "L'abella 🐝", exp: "L'abella fabrica mel!" },
      { emoji: "❓", q: "Quan m'obris fas llum dins de la nevera, i si em deixes oberta se n'ix el fred!", opts: ["La porta de la nevera ❄️", "El forn 🔥", "La motxilla 🎒", "El llibre 📖"], ans: "La porta de la nevera ❄️", exp: "És la porta de la nevera!" },
      { emoji: "❓", q: "Tinc dents blanques i negres, però no mossegue: faig música quan em toques!", opts: ["El piano 🎹", "El cocodril 🐊", "La pinta 🪮", "El tauró 🦈"], ans: "El piano 🎹", exp: "Les tecles del piano són blanques i negres!" },
      { emoji: "❓", q: "Caic del cel en gotetes, faig créixer les flors i omplic els rius!", opts: ["La pluja 🌧️", "El vent 💨", "L'arena 🏖️", "El foc 🔥"], ans: "La pluja 🌧️", exp: "La pluja rega els camps i els boscos!" },
      { emoji: "❓", q: "Em poses als peus abans de les sabates per a no tindre fred!", opts: ["Els calcetins 🧦", "Els guants 🧤", "La bufanda 🧣", "La gorra 🧢"], ans: "Els calcetins 🧦", exp: "Els calcetins escalfen els peus!" },
      { emoji: "❓", q: "Tinc una trompa llarguíssima i unes orelles enormes. Qui sóc?", opts: ["L'elefant 🐘", "La girafa 🦒", "El lleó 🦁", "El conill 🐇"], ans: "L'elefant 🐘", exp: "L'elefant té trompa i orelles grans!" },
      { emoji: "❓", q: "Si em tires a terra em trenque, però si em somrius, jo et torne el somriure!", opts: ["L'espill (mirall) 🪞", "Una pilota ⚽", "Un coixí 🛏️", "Una fulla 🍃"], ans: "L'espill (mirall) 🪞", exp: "L'espill reflecteix el teu somriure!" }
    ],

    logic_patterns: [
      { emoji: "🐶 🐱 🐰 🐶 🐱 ?", q: "Quin animal completa la sèrie?", opts: ["🐰", "🐶", "🐱", "🐸"], ans: "🐰", exp: "Gos, Gat, Conill → CONILL!" },
      { emoji: "2️⃣ 4️⃣ 6️⃣ 8️⃣ ?", q: "Quin nombre parell continua?", opts: ["10", "9", "7", "12"], ans: "10", exp: "Suma +2 cada vegada: 2, 4, 6, 8 → 10!" },
      { emoji: "5️⃣ 10 15 20 ?", q: "De 5 en 5! Quin nombre toca?", opts: ["25", "21", "30", "22"], ans: "25", exp: "20 + 5 = 25!" },
      { emoji: "🌞 🌙 🌞 🌙 🌞 ?", q: "Dia i nit! Què toca ara?", opts: ["🌙", "🌞", "⭐", "☁️"], ans: "🌙", exp: "Sol, Lluna, Sol, Lluna, Sol → LLUNA!" },
      { emoji: "🍓 🍓 🍌 🍓 🍓 ?", q: "Quina fruita falta?", opts: ["🍌", "🍓", "🍎", "🍐"], ans: "🍌", exp: "2 maduixes i 1 plàtan → PLÀTAN!" },
      { emoji: "🟥 🟨 🟦 🟥 🟨 ?", q: "Quin color primari falta?", opts: ["🟦", "🟥", "🟨", "🟩"], ans: "🟦", exp: "Roig, Groc, Blau → BLAU!" }
    ]
  };

  Object.entries(extra2).forEach(([key, items]) => {
    if (Array.isArray(D[key])) D[key].push(...items);
  });

  // Afegir també més mini-contes i dictats a JULIA_MEGA_DATA!
  if (M && Array.isArray(M.miniStories)) {
    M.miniStories.push(
      {
        emoji: "🦋",
        story: "Al jardí de l'escola vam posar un hotel d'insectes fet de fusta i canyes. Al cap d'una setmana ja hi vivien quatre marietes roges i un grapat d'abelles treballadores!",
        q: "Quantes marietes roges vivien ja a l'hotel d'insectes?",
        opts: ["Quatre marietes", "Una marieta", "Deu marietes", "Cap marieta"],
        ans: "Quatre marietes",
        exp: "El conte diu que ja hi vivien quatre marietes roges!"
      },
      {
        emoji: "🎺",
        story: "El diumenge de festa, la banda de música del poble va fer una cercavila molt alegre. Davant anaven les trompetes i els clarinets, i darrere els tambors marcant el ritme.",
        q: "Quins instruments anaven darrere marcant el ritme?",
        opts: ["Els tambors", "Les guitarres", "Els violins", "Els pianos"],
        ans: "Els tambors",
        exp: "Els tambors anaven darrere marcant el ritme!"
      },
      {
        emoji: "⛺",
        story: "Aquesta nit acampem a la muntanya! Abans que es faça fosc, muntem la tenda de campanya verda, preparem les llanternes i mirem les estreles fugaces amb mantes.",
        q: "De quin color era la tenda de campanya?",
        opts: ["Verda", "Blava", "Roja", "Groga"],
        ans: "Verda",
        exp: "Van muntar la tenda de campanya verda!"
      },
      {
        emoji: "🍉",
        story: "A l'estiu, l'avi sempre porta de l'hort un meló d'Alger gegant i fresquet. El parteix en huit trossos iguals per a repartir-lo entre tots els néts al pati.",
        q: "En quants trossos iguals va partir l'avi el meló d'Alger?",
        opts: ["En huit trossos", "En dos trossos", "En tres trossos", "En vint trossos"],
        ans: "En huit trossos",
        exp: "L'avi el va partir en huit trossos iguals!"
      }
    );
  }
})();
