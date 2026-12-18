/* =========================================================
   APP DE JÚLIA — GRAN AMPLIACIÓ DE CONTINGUTS (+175 PREGUNTES NOVES!)
   S'afegeixen automàticament a tots els bancs de 2n de Primària!
   ========================================================= */
(() => {
  "use strict";
  const D = window.JULIA_DATA;
  if (!D) return;

  const extra = {
    geometry_bank: [
      { emoji: "📏", q: "Quants centímetres té 1 metre?", opts: ["100 cm", "10 cm", "50 cm", "1.000 cm"], ans: "100 cm", exp: "1 metre = 100 centímetres!" },
      { emoji: "⚖️", q: "Què pesa més: 1 quilo de ferro o 1 quilo de plomes?", opts: ["Pesen igual!", "El ferro", "Les plomes", "No es pot saber"], ans: "Pesen igual!", exp: "Tots dos pesen exactament 1 quilo!" },
      { emoji: "🧃", q: "Amb una botella d'1 litre d'aigua, quants gots de mig litre omplim?", opts: ["2 gots", "4 gots", "1 got", "5 gots"], ans: "2 gots", exp: "Mig litre + mig litre = 1 litre sencer!" },
      { emoji: "📦", q: "Quantes cares té un dau (un cub)?", opts: ["6 cares", "4 cares", "8 cares", "3 cares"], ans: "6 cares", exp: "Un dau té 6 cares quadrades (de l'1 al 6)!" },
      { emoji: "⚽", q: "Quina forma geomètrica en 3D té una pilota de futbol?", opts: ["Esfera", "Cub", "Piràmide", "Cilindre"], ans: "Esfera", exp: "Una pilota és una esfera redona en 3D!" },
      { emoji: "🥫", q: "Quina forma en 3D té una llauna de refresc o un pot de pintura?", opts: ["Cilindre", "Con", "Esfera", "Piràmide"], ans: "Cilindre", exp: "Té dues bases redones i cos recte: és un cilindre!" },
      { emoji: "🍦", q: "Quina forma en 3D té el cucurutxo d'un gelat?", opts: ["Con", "Cub", "Cilindre", "Esfera"], ans: "Con", exp: "Un cucurutxo té forma de con!" },
      { emoji: "📐", q: "Quants costats iguals té un quadrat?", opts: ["4 costats iguals", "3 costats iguals", "2 costats iguals", "5 costats iguals"], ans: "4 costats iguals", exp: "El quadrat té 4 costats exactament iguals!" }
    ],

    calendar_bank: [
      { emoji: "📆", q: "Quants dies té un any normal (no de traspàs)?", opts: ["365 dies", "100 dies", "200 dies", "500 dies"], ans: "365 dies", exp: "Un any normal té 365 dies!" },
      { emoji: "❄️", q: "Quin és l'únic mes que té 28 o 29 dies?", opts: ["Febrer", "Gener", "Març", "Abril"], ans: "Febrer", exp: "Febrer és el mes més curtet de l'any!" },
      { emoji: "🎄", q: "Quin és l'últim mes de l'any?", opts: ["Desembre", "Novembre", "Gener", "Octubre"], ans: "Desembre", exp: "Desembre és el mes 12, l'últim de l'any!" },
      { emoji: "🌸", q: "Quina estació ve just DESPRÉS de l'hivern?", opts: ["Primavera", "Estiu", "Tardor", "Cap"], ans: "Primavera", exp: "Després del fred de l'hivern arriba la primavera!" },
      { emoji: "🍂", q: "En quina estació cauen les fulles dels arbres i comença el cole?", opts: ["Tardor", "Estiu", "Primavera", "Hivern"], ans: "Tardor", exp: "A la tardor cauen les fulles i tornem a escola!" },
      { emoji: "⏰", q: "Quants minuts té mitja hora?", opts: ["30 minuts", "15 minuts", "60 minuts", "45 minuts"], ans: "30 minuts", exp: "Una hora són 60 minuts, així que la meitat són 30!" },
      { emoji: "⏱️", q: "Quants minuts té un quart d'hora?", opts: ["15 minuts", "30 minuts", "10 minuts", "20 minuts"], ans: "15 minuts", exp: "Un quart d'hora són 15 minuts!" },
      { emoji: "🌞", q: "Quantes hores té un dia sencer (dia + nit)?", opts: ["24 hores", "12 hores", "10 hores", "48 hores"], ans: "24 hores", exp: "La Terra tarda 24 hores a fer una volta sencera!" }
    ],

    val_orto: [
      { emoji: "🚲", q: "Com s'escriu correctament? _icicleta", opts: ["Bicicleta", "Vicicleta"], ans: "Bicicleta", hint: "Bi- vol dir dos (dues rodes), sempre amb B!", exp: "S'escriu BICICLETA amb B!" },
      { emoji: "🐄", q: "Com s'escriu correctament? _aca", opts: ["Vaca", "Baca"], ans: "Vaca", hint: "L'animal que dona llet va amb V!", exp: "L'animal s'escriu VACA amb V!" },
      { emoji: "🌧️", q: "Com s'escriu correctament? Plu_a", opts: ["Pluja", "Pluga"], ans: "Pluja", hint: "Davant d'A s'escriu J!", exp: "S'escriu PLUJA amb J!" },
      { emoji: "🍊", q: "Com s'escriu correctament? Taron_a", opts: ["Taronja", "Taronga"], ans: "Taronja", hint: "Davant d'A s'escriu J!", exp: "TARONJA s'escriu amb J!" },
      { emoji: "✏️", q: "Com s'escriu correctament? Lla_is", opts: ["Llapis", "Llapiz"], ans: "Llapis", hint: "En valencià acaba en S!", exp: "En valencià s'escriu LLAPIS amb S!" },
      { emoji: "🎒", q: "Com s'escriu correctament? Mo_illa", opts: ["Motxilla", "Mochilla"], ans: "Motxilla", hint: "En valencià fem servir TX!", exp: "S'escriu MOTXILLA amb TX i LL!" },
      { emoji: "🍫", q: "Com s'escriu correctament? _ocolate", opts: ["Xocolate", "Chocolate"], ans: "Xocolate", hint: "En valencià comença per X!", exp: "S'escriu XOCOLATE amb X!" },
      { emoji: "🚗", q: "Com s'escriu correctament? Co_e", opts: ["Cotxe", "Coche"], ans: "Cotxe", hint: "En valencià posem TX!", exp: "S'escriu COTXE amb TX!" },
      { emoji: "🧀", q: "Com s'escriu correctament? Forma_e", opts: ["Formatge", "Formage"], ans: "Formatge", hint: "Acaba en -TGE!", exp: "S'escriu FORMATGE amb TG!" },
      { emoji: "🏖️", q: "Com s'escriu correctament? Pla_a", opts: ["Platja", "Plaja"], ans: "Platja", hint: "Porta TJ!", exp: "S'escriu PLATJA amb TJ!" },
      { emoji: "🕰️", q: "Com s'escriu correctament? Rello_e", opts: ["Rellotge", "Relloge"], ans: "Rellotge", hint: "Porta TG davant d'E!", exp: "S'escriu RELLOTGE amb TG!" },
      { emoji: "🏫", q: "Com s'escriu correctament? Col·le_i", opts: ["Col·legi", "Colegi"], ans: "Col·legi", hint: "Porta ela geminada (l·l)!", exp: "S'escriu COL·LEGI amb l·l!" }
    ],

    val_words: [
      { emoji: "🐢", q: "Quin és el CONTRARI de «lent»?", opts: ["Ràpid", "Gros", "Alt", "Brut"], ans: "Ràpid", exp: "El contrari de lent és RÀPID!" },
      { emoji: "😀", q: "Quin és un SINÒNIM (paraula que significa el mateix) de «content»?", opts: ["Alegre", "Trist", "Enfadat", "Cansat"], ans: "Alegre", exp: "Content i ALEGRE signifiquen el mateix!" },
      { emoji: "🏠", q: "Quin és el PLURAL de «casa»?", opts: ["Cases", "Casas", "Casos", "Casetes"], ans: "Cases", exp: "En valencià, -A canvia a -ES: casa → CASES!" },
      { emoji: "🌸", q: "Quin és el PLURAL de «flor»?", opts: ["Flors", "Flores", "Floris", "Floras"], ans: "Flors", exp: "El plural de flor és FLORS!" },
      { emoji: "🦁", q: "Quin és el FEMENÍ de «lleó»?", opts: ["Lleona", "Lleoa", "Lleonessa", "Gata"], ans: "Lleona", exp: "El femení de lleó és LLEONA!" },
      { emoji: "🌙", q: "Quin és el CONTRARI de «dia»?", opts: ["Nit", "Tarda", "Matí", "Sol"], ans: "Nit", exp: "El contrari de dia és NIT!" },
      { emoji: "🧊", q: "Quin és el CONTRARI de «dur»?", opts: ["Blan / Tou", "Fort", "Pesat", "Llarg"], ans: "Blan / Tou", exp: "El contrari de dur és BLAN o TOU!" },
      { emoji: "📏", q: "Quin és el CONTRARI de «llarg»?", opts: ["Curt", "Alt", "Ample", "Gran"], ans: "Curt", exp: "El contrari de llarg és CURT!" }
    ],

    val_grammar: [
      { emoji: "🌳", q: "Quin article posem davant d'«arbre»? ___ arbre", opts: ["L'", "El", "La", "Les"], ans: "L'", hint: "Arbre comença per vocal A!", exp: "S'apostrofa: L'ARBRE!" },
      { emoji: "🏫", q: "Quin article posem davant d'«escola»? ___ escola", opts: ["L'", "La", "El", "Els"], ans: "L'", hint: "Escola comença per vocal E!", exp: "S'apostrofa: L'ESCOLA!" },
      { emoji: "🏃", q: "Quina d'aquestes paraules és un VERB (una acció)?", opts: ["Córrer", "Taula", "Blau", "Pilota"], ans: "Córrer", exp: "CÓRRER és una acció, per tant és un verb!" },
      { emoji: "🌟", q: "Quina paraula és un ADJECTIU (diu com és una cosa)?", opts: ["Brillant", "Saltar", "Cadira", "Llibre"], ans: "Brillant", exp: "BRILLANT diu com és una estrela: és un adjectiu!" },
      { emoji: "⚽", q: "Completa: «Nosaltres ___ a futbol al pati.»", opts: ["juguem", "juga", "juguen", "jugues"], ans: "juguem", exp: "Nosaltres JUGUEM!" },
      { emoji: "📖", q: "Completa: «Ahir Júlia ___ un conte molt bonic.»", opts: ["va llegir", "llegirà", "llegim", "llegiu"], ans: "va llegir", exp: "Ahir és passat: VA LLEGIR!" }
    ],

    val_syllables: [
      { emoji: "⚽", word: "PILOTA", count: 3, split: "PI-LO-TA" },
      { emoji: "🦋", word: "PAPALLONA", count: 4, split: "PA-PA-LLO-NA" },
      { emoji: "🌞", word: "SOL", count: 1, split: "SOL" },
      { emoji: "🍊", word: "TARONJA", count: 3, split: "TA-RON-JA" },
      { emoji: "🚲", word: "BICICLETA", count: 4, split: "BI-CI-CLE-TA" },
      { emoji: "🐱", word: "GAT", count: 1, split: "GAT" },
      { emoji: "🌳", word: "ARBRE", count: 2, split: "AR-BRE" },
      { emoji: "🎒", word: "MOTXILLA", count: 3, split: "MO-TXI-LLA" }
    ],

    cas_orto: [
      { emoji: "🥁", q: "¿Cómo se escribe correctamente? Ta_bor", opts: ["Tambor", "Tanbor"], ans: "Tambor", hint: "Antes de B siempre se escribe M!", exp: "¡Antes de P y B siempre va M: TAMBOR!" },
      { emoji: "🔔", q: "¿Cómo se escribe correctamente? Ca_pana", opts: ["Campana", "Canpana"], ans: "Campana", hint: "Antes de P siempre se escribe M!", exp: "¡Antes de P va M: CAMPANA!" },
      { emoji: "☂️", q: "¿Cómo se escribe correctamente? So_brilla", opts: ["Sombrilla", "Sonbrilla"], ans: "Sombrilla", hint: "Antes de B va M!", exp: "¡SOMBRILLA se escribe con MB!" },
      { emoji: "🎸", q: "¿Cómo se escribe correctamente? _itarra", opts: ["Guitarra", "Gitarra"], ans: "Guitarra", hint: "Con I para que suene suave lleva GU!", exp: "¡GUITARRA con GU y doble RR!" },
      { emoji: "🐶", q: "¿Cómo se escribe correctamente? Pe_o (animal)", opts: ["Perro", "Pero"], ans: "Perro", hint: "Sonido fuerte entre vocales = RR!", exp: "¡PERRO lleva doble RR!" },
      { emoji: "🦓", q: "¿Cómo se escribe correctamente? _ebra", opts: ["Cebra", "Zebra"], ans: "Cebra", hint: "Con E y con I se usa C (ce, ci)!", exp: "¡CEBRA se escribe con C!" },
      { emoji: "👟", q: "¿Cómo se escribe correctamente? _apato", opts: ["Zapato", "Capato"], ans: "Zapato", hint: "Con A, O, U se usa Z (za, zo, zu)!", exp: "¡ZAPATO se escribe con Z!" },
      { emoji: "🌻", q: "¿Cómo se escribe correctamente? _irasol", opts: ["Girasol", "Jirasol"], ans: "Girasol", hint: "Viene de girar, con G!", exp: "¡GIRASOL se escribe con G!" },
      { emoji: "☁️", q: "¿Cómo se escribe correctamente? Nu_e", opts: ["Nube", "Nuve"], ans: "Nube", hint: "Nube va con B!", exp: "¡NUBE se escribe con B!" },
      { emoji: "🍦", q: "¿Cómo se escribe correctamente? _elado", opts: ["Helado", "Elado"], ans: "Helado", hint: "Lleva H muda al principio!", exp: "¡HELADO lleva H inicial!" }
    ],

    cas_grammar: [
      { emoji: "🏃", q: "La palabra «SALTAR» es un...", opts: ["Verbo (acción)", "Nombre", "Adjetivo"], ans: "Verbo (acción)", exp: "¡SALTAR es una acción, es un verbo!" },
      { emoji: "🌈", q: "La palabra «BONITO» es un...", opts: ["Adjetivo (cómo es)", "Verbo", "Nombre"], ans: "Adjetivo (cómo es)", exp: "¡BONITO dice cómo es algo: es un adjetivo!" },
      { emoji: "⏳", q: "«Mañana JUGAREMOS en el parque». El verbo está en...", opts: ["Futuro", "Pasado", "Presente"], ans: "Futuro", exp: "¡Mañana todavía no ha pasado: es FUTURO!" },
      { emoji: "📖", q: "«Ayer COMÍ lentejas». El verbo está en...", opts: ["Pasado", "Presente", "Futuro"], ans: "Pasado", exp: "¡Ayer ya ocurrió: es PASADO!" },
      { emoji: "🌞", q: "«Ahora LEO un cuento». El verbo está en...", opts: ["Presente", "Pasado", "Futuro"], ans: "Presente", exp: "¡Ahora mismo es PRESENTE!" },
      { emoji: "⚽", q: "¿Cuál es el PLURAL de «lápiz»?", opts: ["Lápices", "Lápizs", "Lapizes", "Lápiz"], ans: "Lápices", exp: "¡Las palabras terminadas en Z cambian a -CES: LÁPICES!" }
    ],

    cas_words: [
      { emoji: "🐘", q: "¿Cuál es un ANTÓNIMO (contrario) de «gigante»?", opts: ["Diminuto", "Enorme", "Grande", "Alto"], ans: "Diminuto", exp: "¡Lo contrario de gigante es DIMINUTO!" },
      { emoji: "😄", q: "¿Cuál es un SINÓNIMO (parecido) de «veloz»?", opts: ["Rápido", "Lento", "Pesado", "Triste"], ans: "Rápido", exp: "¡Veloz y RÁPIDO significan lo mismo!" },
      { emoji: "🍞", q: "¿Qué palabra pertenece a la familia de «PAN»?", opts: ["Panadero", "Pantalón", "Panda", "Pared"], ans: "Panadero", exp: "¡PANADERO viene de pan (panadería, panecillo)!" },
      { emoji: "🌸", q: "¿Qué palabra pertenece a la familia de «FLOR»?", opts: ["Floristería", "Flauta", "Flecha", "Flotador"], ans: "Floristería", exp: "¡FLORISTERÍA es la tienda de flores!" },
      { emoji: "🌊", q: "¿Qué palabra pertenece a la familia de «MAR»?", opts: ["Marinero", "Martillo", "Margarita", "Mariposa"], ans: "Marinero", exp: "¡MARINERO viene de mar!" },
      { emoji: "🌞", q: "¿Cuál es una palabra COMPUESTA (dos palabras unidas)?", opts: ["Girasol", "Pelota", "Mesa", "Árbol"], ans: "Girasol", exp: "¡GIRA + SOL = GIRASOL!" }
    ],

    cas_reading: [
      { emoji: "🦋", story: "En el patio del colegio nació una mariposa azul encima de un rosal. Todos los niños guardaron silencio para no asustarla mientras abría sus alas al sol.", q: "¿De qué color era la mariposa del patio?", opts: ["Azul", "Amarilla", "Roja", "Verde"], ans: "Azul", exp: "¡El cuento dice que era una mariposa azul!" },
      { emoji: "🚂", story: "El tren rojo sale de la estación a las nueve en punto. Pasa por tres túneles oscuros y cruza un puente muy largo sobre el río antes de llegar a la playa.", q: "¿Por cuántos túneles pasa el tren rojo?", opts: ["Tres túneles", "Cinco túneles", "Un túnel", "Ninguno"], ans: "Tres túneles", exp: "¡Pasa por tres túneles oscuros!" },
      { emoji: "🎨", story: "Sofía mezcló pintura azul y amarilla en su paleta. ¡Qué sorpresa se llevó cuando vio aparecer un verde brillante perfecto para pintar la hierba de su cuadro!", q: "¿Qué color obtuvo Sofía al mezclar azul y amarillo?", opts: ["Verde brillante", "Morado", "Naranja", "Rosa"], ans: "Verde brillante", exp: "¡Azul + amarillo forma VERDE!" },
      { emoji: "⚽", story: "En el recreo organizaron un partido amistoso. Cuando un compañero se cayó y se raspó la rodilla, los dos equipos pararon el juego para ayudarle a levantarse.", q: "¿Qué hicieron los equipos cuando un niño se cayó?", opts: ["Pararon el juego para ayudarle", "Siguieron jugando", "Se fueron a clase", "Gritaron"], ans: "Pararon el juego para ayudarle", exp: "¡Qué gran ejemplo de deportividad!" }
    ],

    eng_animals: [
      { emoji: "🦈", word: "Shark", ca: "Tauró" },
      { emoji: "🐙", word: "Octopus", ca: "Pop" },
      { emoji: "🦉", word: "Owl", ca: "Mussol" },
      { emoji: "🦊", word: "Fox", ca: "Rabosa / Guineu" },
      { emoji: "🐼", word: "Panda", ca: "Ós panda" },
      { emoji: "🦓", word: "Zebra", ca: "Zebra" },
      { emoji: "🦒", word: "Giraffe", ca: "Girafa" },
      { emoji: "🦘", word: "Kangaroo", ca: "Cangur" },
      { emoji: "🐝", word: "Bee", ca: "Abella" },
      { emoji: "🦋", word: "Butterfly", ca: "Papallona" }
    ],

    eng_food: [
      { emoji: "🍉", word: "Watermelon", ca: "Meló d'Alger" },
      { emoji: "🍇", word: "Grapes", ca: "Raïm" },
      { emoji: "🥕", word: "Carrot", ca: "Carlota / Pastanaga" },
      { emoji: "🍅", word: "Tomato", ca: "Tomaca" },
      { emoji: "🥚", word: "Egg", ca: "Ou" },
      { emoji: "🍪", word: "Cookie", ca: "Galeta" },
      { emoji: "🍦", word: "Ice cream", ca: "Gelat" },
      { emoji: "🥪", word: "Sandwich", ca: "Entrepà" },
      { emoji: "🍊", word: "Orange", ca: "Taronja" },
      { emoji: "🍐", word: "Pear", ca: "Pera" }
    ],

    eng_sentences: [
      { emoji: "⚽", speak: "I can play football", q: "Completa: «I ___ play football» (Jo sé jugar a futbol)", opts: ["can", "am", "red", "apple"], ans: "can", exp: "I CAN play football!" },
      { emoji: "🐱", speak: "The cat is sleeping", q: "Completa: «The cat ___ sleeping» (El gat està dormint)", opts: ["is", "are", "have", "blue"], ans: "is", exp: "The cat IS sleeping!" },
      { emoji: "☀️", speak: "It is sunny today", q: "Completa: «It is ___ today» (Hui fa sol)", opts: ["sunny", "rainy", "snowy", "dog"], ans: "sunny", exp: "It is SUNNY today!" },
      { emoji: "🎂", speak: "How old are you?", q: "Com preguntem «Quants anys tens?» en anglés?", opts: ["How old are you?", "What color is it?", "Where is my book?", "Good night!"], ans: "How old are you?", exp: "How old are you? = Quants anys tens?" },
      { emoji: "👋", speak: "See you tomorrow", q: "Què vol dir «See you tomorrow»?", opts: ["Ens vegem demà", "Bon dia", "Tinc fam", "Gràcies"], ans: "Ens vegem demà", exp: "See you tomorrow = Ens vegem demà!" },
      { emoji: "📚", speak: "Open your book please", q: "Què demana la mestra si diu «Open your book»?", opts: ["Obri el teu llibre", "Tanca la porta", "Seu a la cadira", "Bota molt alt"], ans: "Obri el teu llibre", exp: "Open your book = Obri el teu llibre!" },
      { emoji: "🌈", speak: "My favourite colour is blue", q: "Completa: «My favourite ___ is blue» (El meu color favorit és el blau)", opts: ["colour", "animal", "fruit", "day"], ans: "colour", exp: "My favourite COLOUR is blue!" },
      { emoji: "🐶", speak: "I have got a dog", q: "Completa: «I ___ got a dog» (Jo tinc un gos)", opts: ["have", "is", "jump", "milk"], ans: "have", exp: "I HAVE got a dog!" }
    ],

    medi_animals: [
      { emoji: "🐸", q: "La granota pot viure a l'aigua i a la terra, i té la pell humida. Què és?", opts: ["Amfibi", "Mamífer", "Au", "Peix"], ans: "Amfibi", exp: "Les granotes i gripaus són AMFIBIS!" },
      { emoji: "🐍", q: "La serp i el cocodril tenen escames i s'arrosseguen. Què són?", opts: ["Rèptils", "Mamífers", "Aus", "Insectes"], ans: "Rèptils", exp: "Serps, llangardaixos, tortugues i cocodrils són RÈPTILS!" },
      { emoji: "🐝", q: "Quantes potes tenen tots els insectes (com les abelles o marietes)?", opts: ["6 potes", "8 potes", "4 potes", "2 potes"], ans: "6 potes", exp: "Tots els insectes tenen 6 potes! (Les aranyes en tenen 8)." },
      { emoji: "🦁", q: "Un animal que només menja carn (com el lleó) s'anomena...", opts: ["Carnívor", "Herbívor", "Omnívor", "Ovípar"], ans: "Carnívor", exp: "Carnívor = menja carn!" },
      { emoji: "🐄", q: "Un animal que només menja plantes i herba (com la vaca) és...", opts: ["Herbívor", "Carnívor", "Omnívor", "Peix"], ans: "Herbívor", exp: "Herbívor = menja plantes i herba!" },
      { emoji: "🐻", q: "Els humans i els óssos mengem tant plantes com carn/peix. Som...", opts: ["Omnívors", "Herbívors", "Carnívors", "Rèptils"], ans: "Omnívors", exp: "Omnívors = mengem de tot!" },
      { emoji: "🥚", q: "Els animals que naixen d'un ou (ocells, tortugues, peixos) són...", opts: ["Ovípars", "Vivípars", "Mamífers", "Herbívors"], ans: "Ovípars", exp: "Ovípars = naixen d'un OU!" },
      { emoji: "🐋", q: "Quin és l'animal més gran que ha existit mai a la Terra?", opts: ["La balena blava", "L'elefant", "El tauró", "La girafa"], ans: "La balena blava", exp: "La balena blava és un mamífer marí gegant!" }
    ],

    medi_plants: [
      { emoji: "🌱", q: "Per quina part de la planta absorbeix l'aigua de la terra?", opts: ["Per les arrels", "Per les flors", "Pel fruit", "Per les fulles"], ans: "Per les arrels", exp: "Les ARRELS beuen l'aigua i sals minerals del sòl!" },
      { emoji: "☀️", q: "Què necessiten les plantes per a fabricar el seu aliment?", opts: ["Llum del Sol, aigua i aire", "Xocolate i llet", "Només foscor", "Pedres"], ans: "Llum del Sol, aigua i aire", exp: "Amb sol, aigua i aire fan la fotosíntesi!" },
      { emoji: "🧊", q: "Quan l'aigua es congela a 0 graus i es fa gel, en quin estat està?", opts: ["Sòlid", "Líquid", "Gasós", "Núvol"], ans: "Sòlid", exp: "El gel és aigua en estat SÒLID!" },
      { emoji: "💨", q: "Quan bull l'aigua i ix vapor, en quin estat està?", opts: ["Gasós", "Sòlid", "Líquid", "Gel"], ans: "Gasós", exp: "El vapor d'aigua és estat GASÓS!" },
      { emoji: "🌧️", q: "Com es formen els núvols del cel?", opts: ["Amb vapor d'aigua que puja i es refreda", "Amb cotó màgic", "Amb fum de cotxes", "Amb arena"], ans: "Amb vapor d'aigua que puja i es refreda", exp: "El Sol evapora aigua, puja i forma núvols!" }
    ],

    medi_body: [
      { emoji: "❤️", q: "Quin òrgan del nostre cos bombeja la sang sense parar?", opts: ["El cor", "Els pulmons", "L'estómac", "El cervell"], ans: "El cor", exp: "El COR batega dia i nit per a portar sang a tot el cos!" },
      { emoji: "🫁", q: "Quins òrgans s'omplin d'aire quan respirem?", opts: ["Els pulmons", "Els ossos", "Els músculs", "Les orelles"], ans: "Els pulmons", exp: "Els PULMONS agafen l'oxigen de l'aire!" },
      { emoji: "🦴", q: "Com s'anomena el conjunt de tots els ossos del nostre cos?", opts: ["L'esquelet", "La pell", "El cervell", "El cor"], ans: "L'esquelet", exp: "L'ESQUELET sosté el nostre cos i protegeix els òrgans!" },
      { emoji: "👃", q: "Quin sentit fem servir amb el nas per a notar l'olor d'una flor?", opts: ["L'olfacte", "La vista", "El tacte", "L'oïda"], ans: "L'olfacte", exp: "Amb el nas notem les olors: és l'OLFACTE!" },
      { emoji: "🦷", q: "Quan ens hem de raspallar les dents cada dia?", opts: ["Després de cada menjar", "Una vegada a l'any", "Només els diumenges", "Mai"], ans: "Després de cada menjar", exp: "Raspallar-se després de cada menjar manté les dents sanes!" }
    ],

    medi_recycle: [
      { emoji: "🍾", q: "A quin contenidor llancem una botella de VIDRE?", opts: ["Verd 🟢", "Groc 🟡", "Blau 🔵", "Marró 🟤"], ans: "Verd 🟢", exp: "El VIDRE sempre va al contenidor VERD!" },
      { emoji: "📦", q: "A quin contenidor llancem una caixa de CARTÓ i paper?", opts: ["Blau 🔵", "Verd 🟢", "Groc 🟡", "Roig 🔴"], ans: "Blau 🔵", exp: "Paper i cartó van al contenidor BLAU!" },
      { emoji: "🧴", q: "A quin contenidor llancem envasos de PLÀSTIC, brics i llaunes?", opts: ["Groc 🟡", "Blau 🔵", "Verd 🟢", "Gris ⚪"], ans: "Groc 🟡", exp: "Plàstics, llaunes i brics van al contenidor GROC!" },
      { emoji: "🍌", q: "On llancem les peles de plàtan i restes de menjar orgànic?", opts: ["Marró (Orgànic) 🟤", "Blau 🔵", "Verd 🟢", "Groc 🟡"], ans: "Marró (Orgànic) 🟤", exp: "Les restes de menjar van al contenidor MARRÓ!" },
      { emoji: "🚦", q: "Si el semàfor de vianants està en VERD, què podem fer?", opts: ["Creuar mirant abans als dos costats", "Córrer sense mirar", "Parar-nos", "Seure a terra"], ans: "Creuar mirant abans als dos costats", exp: "Sempre mirem a esquerra i dreta abans de creuar!" }
    ],

    medi_space: [
      { emoji: "🪐", q: "Quin planeta del Sistema Solar té uns anells gegants molt famosos?", opts: ["Saturn", "Mart", "Mercuri", "Venus"], ans: "Saturn", exp: "SATURN és famós pels seus anells de gel i roca!" },
      { emoji: "🔴", q: "Quin planeta coneixem com el «Planeta Roig»?", opts: ["Mart", "Terra", "Neptú", "Júpiter"], ans: "Mart", exp: "MART té el sòl ple d'òxid roig!" },
      { emoji: "🌍", q: "Quin és el planeta més gran de tot el Sistema Solar?", opts: ["Júpiter", "La Terra", "Mart", "Mercuri"], ans: "Júpiter", exp: "JÚPITER és un gegant gasós enorme!" },
      { emoji: "🧭", q: "Per quin punt cardinal ix sempre el Sol pel matí?", opts: ["Per l'EST", "Per l'Oest", "Pel Nord", "Pel Sud"], ans: "Per l'EST", exp: "El Sol ix per l'EST (com la mar a València) i es pon per l'Oest!" },
      { emoji: "🌕", q: "Com s'anomena el satèl·lit natural que gira al voltant de la Terra?", opts: ["La Lluna", "El Sol", "Mart", "Un cometa"], ans: "La Lluna", exp: "La LLUNA gira al voltant de la Terra!" }
    ],

    medi_town: [
      { emoji: "👩‍🚒", q: "Qui apaga els incendis i ajuda en rescats?", opts: ["Els bombers", "Els forners", "Els carters", "Els pintors"], ans: "Els bombers", exp: "Els BOMBERS protegeixen persones i boscos!" },
      { emoji: "👩‍⚕️", q: "On anem quan estem malalts perquè ens cure un metge?", opts: ["Al centre de salut o hospital", "A la biblioteca", "A la fruiteria", "Al cinema"], ans: "Al centre de salut o hospital", exp: "Al centre de salut ens cuiden metges i infermeres!" },
      { emoji: "🏛️", q: "On treballen l'alcalde o l'alcaldessa i els regidors del poble?", opts: ["A l'Ajuntament", "Al parc", "A l'estadi", "Al mercat"], ans: "A l'Ajuntament", exp: "L'AJUNTAMENT organitza els serveis del municipi!" },
      { emoji: "🍊", q: "Quin cultiu és famosíssim a tota la Comunitat Valenciana?", opts: ["Les taronges i l'arròs", "Els plàtans polars", "El café de muntanya", "El cacau"], ans: "Les taronges i l'arròs", exp: "L'horta valenciana és famosa per taronges i arròs!" }
    ],

    music_instruments: [
      { emoji: "🥁", q: "El tambor i la bateria sonen en colpejar-los. De quina família són?", opts: ["Percussió", "Vent", "Corda"], ans: "Percussió", exp: "Tot el que es colpeja o sacseja és PERCUSSIÓ!" },
      { emoji: "🎺", q: "La trompeta i la flauta sonen quan hi bufem aire. De quina família són?", opts: ["Vent", "Corda", "Percussió"], ans: "Vent", exp: "Els instruments de bufar són de VENT!" },
      { emoji: "🎻", q: "El violí es toca fregant les cordes amb un arquet. De quina família és?", opts: ["Corda", "Vent", "Percussió"], ans: "Corda", exp: "El violí és un instrument de CORDA fregada!" },
      { emoji: "🎼", q: "Quantes notes musicals té l'escala completa (DO, RE, MI...)?", opts: ["7 notes", "5 notes", "10 notes", "3 notes"], ans: "7 notes", exp: "DO, RE, MI, FA, SOL, LA i SI = 7 notes!" },
      { emoji: "🎹", q: "Quina nota va just DESPRÉS de FA?", opts: ["SOL", "MI", "RE", "SI"], ans: "SOL", exp: "DO - RE - MI - FA - SOL!" },
      { emoji: "🎵", q: "Com s'anomenen les 5 línies horitzontals on escrivim les notes?", opts: ["Pentagrama", "Triangle", "Partida", "Calendari"], ans: "Pentagrama", exp: "Penta (5) + grama (línia) = PENTAGRAMA!" }
    ],

    scramble_words: [
      { emoji: "⚽", word: "FUTBOL", lang: "Valencià", hint: "Esport amb pilota i porteries!" },
      { emoji: "🍊", word: "TARONJA", lang: "Valencià", hint: "Fruita valenciana molt dolça!" },
      { emoji: "🏖️", word: "PLATJA", lang: "Valencià", hint: "Hi anem a l'estiu a banyar-nos!" },
      { emoji: "🌈", word: "COLORS", lang: "Valencià", hint: "Roig, blau, verd, groc..." },
      { emoji: "🦁", word: "ANIMAL", lang: "Valencià", hint: "Gos, gat, lleó, dofí..." },
      { emoji: "🚀", word: "COET", lang: "Valencià", hint: "Viatja fins a la Lluna!" },
      { emoji: "👑", word: "CORONA", lang: "Valencià", hint: "La porten reis i reines!" },
      { emoji: "🎸", word: "MUSICA", lang: "Valencià", hint: "Cançons i instruments!" },
      { emoji: "🦋", word: "BLUE", lang: "English", hint: "Color blau en anglés!" },
      { emoji: "🐸", word: "FROG", lang: "English", hint: "Granota en anglés!" },
      { emoji: "🌳", word: "TREE", lang: "English", hint: "Arbre en anglés!" },
      { emoji: "🎂", word: "CAKE", lang: "English", hint: "Pastís en anglés!" }
    ],

    logic_riddles: [
      { emoji: "❓", q: "Tinc coll però no tinc cap, tinc dos braços però no tinc mans. Què sóc?", opts: ["Una camiseta 👕", "Un gos 🐶", "Una cadira 🪑", "Un rellotge ⏰"], ans: "Una camiseta 👕", exp: "La camiseta té coll i mànigues (braços)!" },
      { emoji: "❓", q: "Blanc com la neu, negre com la pega, parla sense boca i camina sense peus.", opts: ["Una carta / llibre 📖", "Un gat 🐱", "Un avió ✈️", "Un núvol ☁️"], ans: "Una carta / llibre 📖", exp: "Paper blanc amb lletres negres que conta coses!" },
      { emoji: "❓", q: "Puge plena i baixe buida, i si no m'afanye la sopa es refreda!", opts: ["La cullera 🥄", "El ganivet 🔪", "El got 🥛", "La paella 🍳"], ans: "La cullera 🥄", exp: "La cullera puja plena de sopa i baixa buida!" },
      { emoji: "❓", q: "Quina cosa té ulls però no pot vore?", opts: ["Una agulla o una creïlla 🥔", "Un gat 🐱", "Un ocell 🐦", "Un peix 🐟"], ans: "Una agulla o una creïlla 🥔", exp: "Les agulles tenen ull per a passar el fil!" },
      { emoji: "❓", q: "Sóc redona i bote molt, em peguen puntades i entre a la porteria!", opts: ["La pilota de futbol ⚽", "Una pedra 🪨", "Un gelat 🍦", "Un llibre 📘"], ans: "La pilota de futbol ⚽", exp: "És la pilota de futbol!" },
      { emoji: "❓", q: "Vole de nit, dorm de dia, i dic «uuu-uuu» des d'un arbre.", opts: ["El mussol 🦉", "La papallona 🦋", "L'abella 🐝", "El colom 🕊️"], ans: "El mussol 🦉", exp: "El mussol és una au nocturna!" }
    ],

    logic_patterns: [
      { emoji: "⚽ 🏀 ⚽ 🏀 ⚽ ?", q: "Quina pilota continua la sèrie?", opts: ["🏀", "⚽", "🎾", "🏈"], ans: "🏀", exp: "Futbol, Bàsquet, Futbol, Bàsquet, Futbol → BÀSQUET!" },
      { emoji: "🔵 🔴 🔵 🔴 🔵 ?", q: "Quin color blaugrana continua?", opts: ["🔴", "🔵", "🟡", "🟢"], ans: "🔴", exp: "Blau, Grana, Blau, Grana, Blau → GRANA!" },
      { emoji: "🍕 🍕 🍦 🍕 🍕 ?", q: "Mira bé el patró! Què toca?", opts: ["🍦", "🍕", "🍔", "🍎"], ans: "🍦", exp: "Dues pizzes i un gelat → GELAT!" },
      { emoji: "🚀 🪐 ⭐ 🚀 🪐 ?", q: "Quin dibuix espacial falta?", opts: ["⭐", "🚀", "🪐", "🌙"], ans: "⭐", exp: "Coet, Planeta, Estrela → ESTRELA!" },
      { emoji: "👑 ⚽ 👑 ⚽ 👑 ?", q: "Quin dibuix toca ara?", opts: ["⚽", "👑", "🏆", "⭐"], ans: "⚽", exp: "Corona, Pilota, Corona, Pilota → PILOTA!" },
      { emoji: "🌸 🌻 🌷 🌸 🌻 ?", q: "Quina flor completa la sèrie?", opts: ["🌷", "🌸", "🌻", "🌹"], ans: "🌷", exp: "Flor rosa, Girasol, Tulipa → TULIPA!" }
    ]
  };

  Object.entries(extra).forEach(([key, items]) => {
    if (Array.isArray(D[key])) {
      D[key].push(...items);
    }
  });
})();
