/* =========================================================
   APP DE JÚLIA — ACTIVITATS D'ARROSSEGAR I CLASSIFICAR!
   26 taulers interactius (Drag & Drop + Tocar per a tablets)
   repartits per TOTES les 8 assignatures de 2n de Primària!
   ========================================================= */
(() => {
  "use strict";

  const PALETTE = [
    { bg: "#eff6ff", border: "#60a5fa" },
    { bg: "#fef2f2", border: "#f87171" },
    { bg: "#ecfdf5", border: "#34d399" }
  ];

  const SORT_BANKS = {
    sort_medi: [
      {
        prompt: "Arrossega cada animal a la seua classe (Mamífers, Aus o Peixos):",
        hint: "Els mamífers mamen llet (fins i tot la balena!), les aus tenen plomes i els peixos brànquies!",
        buckets: [
          { id: "mam", label: "🐶 Mamífers" },
          { id: "aus", label: "🦅 Aus" },
          { id: "peix", label: "🐟 Peixos" }
        ],
        items: [
          { text: "🐶 Gos", bucket: "mam" },
          { text: "🐋 Balena", bucket: "mam" },
          { text: "🦅 Àguila", bucket: "aus" },
          { text: "🐧 Pingüí", bucket: "aus" },
          { text: "🦈 Tauró", bucket: "peix" },
          { text: "🐠 Peix pallasso", bucket: "peix" }
        ]
      },
      {
        prompt: "Classifica aquests animals en Rèptils, Amfibis o Insectes:",
        hint: "Rèptils tenen escames, amfibis pell humida i els insectes 6 potes!",
        buckets: [
          { id: "rep", label: "🐊 Rèptils" },
          { id: "amf", label: "🐸 Amfibis" },
          { id: "ins", label: "🐝 Insectes" }
        ],
        items: [
          { text: "🐍 Serp", bucket: "rep" },
          { text: "🐢 Tortuga", bucket: "rep" },
          { text: "🐸 Granota", bucket: "amf" },
          { text: "🦎 Salamandra", bucket: "amf" },
          { text: "🐝 Abella", bucket: "ins" },
          { text: "🦋 Papallona", bucket: "ins" }
        ]
      },
      {
        prompt: "Què menja cadascú? Arrossega a Carnívors, Herbívors o Omnívors:",
        hint: "Carnívors = carn, Herbívors = plantes, Omnívors = de tot!",
        buckets: [
          { id: "car", label: "🦁 Carnívors" },
          { id: "her", label: "🐄 Herbívors" },
          { id: "omn", label: "🐻 Omnívors" }
        ],
        items: [
          { text: "🦁 Lleó", bucket: "car" },
          { text: "🦈 Tauró", bucket: "car" },
          { text: "🐄 Vaca", bucket: "her" },
          { text: "🦒 Girafa", bucket: "her" },
          { text: "🐻 Ós bru", bucket: "omn" },
          { text: "🐷 Porc", bucket: "omn" }
        ]
      },
      {
        prompt: "Com naixen? Classifica en Vivípars (panxa mare) o Ovípars (d'un ou):",
        hint: "Els mamífers són vivípars; ocells, peixos i tortugues posen ous!",
        buckets: [
          { id: "viv", label: "🐱 Vivípars" },
          { id: "ovi", label: "🥚 Ovípars" }
        ],
        items: [
          { text: "🐱 Gat", bucket: "viv" },
          { text: "🐬 Dofí", bucket: "viv" },
          { text: "🐴 Cavall", bucket: "viv" },
          { text: "🐔 Gallina", bucket: "ovi" },
          { text: "🐢 Tortuga", bucket: "ovi" },
          { text: "🐟 Peix", bucket: "ovi" }
        ]
      },
      {
        prompt: "Reciclem bé! Arrossega cada residu al seu contenidor:",
        hint: "Blau = paper/cartó · Groc = plàstic/llaunes · Verd = vidre!",
        buckets: [
          { id: "blau", label: "🔵 Paper/Cartó" },
          { id: "groc", label: "🟡 Envasos" },
          { id: "verd", label: "🟢 Vidre" }
        ],
        items: [
          { text: "📦 Caixa cartó", bucket: "blau" },
          { text: "📰 Periòdic", bucket: "blau" },
          { text: "🧴 Botella plàstic", bucket: "groc" },
          { text: "🥫 Llauna refresc", bucket: "groc" },
          { text: "🍾 Botella vidre", bucket: "verd" },
          { text: "🫙 Pot de vidre", bucket: "verd" }
        ]
      },
      {
        prompt: "Estats de l'aigua! Classifica en Sòlid, Líquid o Gasós:",
        hint: "Gel i neu són sòlids, aigua és líquida i el vapor és gasós!",
        buckets: [
          { id: "sol", label: "🧊 Sòlid" },
          { id: "liq", label: "💧 Líquid" },
          { id: "gas", label: "💨 Gasós" }
        ],
        items: [
          { text: "🧊 Glaçó de gel", bucket: "sol" },
          { text: "❄️ Neu", bucket: "sol" },
          { text: "🌧️ Pluja", bucket: "liq" },
          { text: "🏞️ Aigua del riu", bucket: "liq" },
          { text: "💨 Vapor calent", bucket: "gas" },
          { text: "☁️ Núvol de vapor", bucket: "gas" }
        ]
      }
    ],

    sort_math: [
      {
        prompt: "Classifica aquests nombres en PARELLS o IMPARELLS:",
        hint: "Els parells acaben en 0, 2, 4, 6 o 8!",
        buckets: [
          { id: "par", label: "2️⃣ Parells" },
          { id: "imp", label: "1️⃣ Imparells" }
        ],
        items: [
          { text: "14", bucket: "par" },
          { text: "28", bucket: "par" },
          { text: "60", bucket: "par" },
          { text: "17", bucket: "imp" },
          { text: "35", bucket: "imp" },
          { text: "89", bucket: "imp" }
        ]
      },
      {
        prompt: "Arrossega cada operació a la caixa del seu resultat (10 o 20):",
        hint: "Calcula cada suma o resta i col·loca-la al 10 o al 20!",
        buckets: [
          { id: "r10", label: "🔟 Dona 10" },
          { id: "r20", label: "2️⃣0️⃣ Dona 20" }
        ],
        items: [
          { text: "6 + 4", bucket: "r10" },
          { text: "15 − 5", bucket: "r10" },
          { text: "2 × 5", bucket: "r10" },
          { text: "12 + 8", bucket: "r20" },
          { text: "25 − 5", bucket: "r20" },
          { text: "4 × 5", bucket: "r20" }
        ]
      },
      {
        prompt: "Compara amb el 50! Arrossega a Menor (< 50) o Major (> 50):",
        hint: "Mira primer la xifra de les Desenes!",
        buckets: [
          { id: "lt", label: "⬇️ Menor que 50" },
          { id: "gt", label: "⬆️ Major que 50" }
        ],
        items: [
          { text: "19", bucket: "lt" },
          { text: "42", bucket: "lt" },
          { text: "37", bucket: "lt" },
          { text: "58", bucket: "gt" },
          { text: "74", bucket: "gt" },
          { text: "91", bucket: "gt" }
        ]
      },
      {
        prompt: "Què mesurem? Classifica en Llargària, Pes o Capacitat (líquids):",
        hint: "Metres/cm = llargària · Quilos = pes · Litres = líquids!",
        buckets: [
          { id: "llar", label: "📏 Llargària (cm/m)" },
          { id: "pes", label: "⚖️ Pes (kg)" },
          { id: "cap", label: "🥤 Capacitat (L)" }
        ],
        items: [
          { text: "✏️ Llarg d'un llapis", bucket: "llar" },
          { text: "🚪 Alçada d'una porta", bucket: "llar" },
          { text: "🍉 Pes d'una síndria", bucket: "pes" },
          { text: "🎒 Pes d'una motxilla", bucket: "pes" },
          { text: "🥛 Llet d'un bric", bucket: "cap" },
          { text: "💧 Aigua d'una botella", bucket: "cap" }
        ]
      },
      {
        prompt: "Figures planes (2D) o Cossos amb volum (3D)? Arrossega-les!",
        hint: "Les planes són dibuixos com el triangle; les 3D tenen volum com una pilota o dau!",
        buckets: [
          { id: "d2", label: "📐 Planes (2D)" },
          { id: "d3", label: "🧊 Cossos (3D)" }
        ],
        items: [
          { text: "🔺 Triangle", bucket: "d2" },
          { text: "⬛ Quadrat", bucket: "d2" },
          { text: "⭕ Cercle", bucket: "d2" },
          { text: "⚽ Esfera (pilota)", bucket: "d3" },
          { text: "🎲 Cub (dau)", bucket: "d3" },
          { text: "🍦 Con (cucurutxo)", bucket: "d3" }
        ]
      }
    ],

    sort_clock: [
      {
        prompt: "Classifica en Dies de la Setmana o Mesos de l'Any:",
        hint: "Dilluns, dimecres... són dies; gener, agost... són mesos!",
        buckets: [
          { id: "dies", label: "📅 Dies de la setmana" },
          { id: "mesos", label: "🗓️ Mesos de l'any" }
        ],
        items: [
          { text: "Dilluns", bucket: "dies" },
          { text: "Dijous", bucket: "dies" },
          { text: "Diumenge", bucket: "dies" },
          { text: "Febrer", bucket: "mesos" },
          { text: "Agost", bucket: "mesos" },
          { text: "Desembre", bucket: "mesos" }
        ]
      },
      {
        prompt: "Arrossega cada dibuix a la seua Estació de l'Any:",
        hint: "Estiu = platja i gelat · Hivern = neu i abric · Primavera = flors!",
        buckets: [
          { id: "est", label: "☀️ Estiu" },
          { id: "hiv", label: "❄️ Hivern" },
          { id: "pri", label: "🌸 Primavera" }
        ],
        items: [
          { text: "🏖️ Platja", bucket: "est" },
          { text: "🍦 Gelat fresquet", bucket: "est" },
          { text: "⛄ Ninot de neu", bucket: "hiv" },
          { text: "🧣 Bufanda i abric", bucket: "hiv" },
          { text: "🌼 Flors naixent", bucket: "pri" },
          { text: "🦋 Papallones", bucket: "pri" }
        ]
      },
      {
        prompt: "Separa els Bitllets de paper de les Monedes d'euro!",
        hint: "5 €, 10 € i 20 € són bitllets; 2 €, 1 € i 50 c són monedes!",
        buckets: [
          { id: "bit", label: "💵 Bitllets" },
          { id: "mon", label: "🪙 Monedes" }
        ],
        items: [
          { text: "💵 5 €", bucket: "bit" },
          { text: "💵 10 €", bucket: "bit" },
          { text: "💵 20 €", bucket: "bit" },
          { text: "🪙 2 €", bucket: "mon" },
          { text: "🪙 1 €", bucket: "mon" },
          { text: "🪙 50 cèntims", bucket: "mon" }
        ]
      }
    ],

    sort_valencia: [
      {
        prompt: "Fes palmes i arrossega cada paraula segons les seues SÍL·LABES!",
        hint: "SOL (1), CA-SA (2), PI-LO-TA (3)!",
        buckets: [
          { id: "s1", label: "👏 1 síl·laba" },
          { id: "s2", label: "👏👏 2 síl·labes" },
          { id: "s3", label: "👏👏👏 3 síl·labes" }
        ],
        items: [
          { text: "🌞 SOL", bucket: "s1" },
          { text: "🍞 PA", bucket: "s1" },
          { text: "🏠 CASA", bucket: "s2" },
          { text: "🍎 POMA", bucket: "s2" },
          { text: "⚽ PILOTA", bucket: "s3" },
          { text: "🍊 TARONJA", bucket: "s3" }
        ]
      },
      {
        prompt: "Classifica en NOMS (coses), VERBS (accions) o ADJECTIUS (com és):",
        hint: "Pilota és un nom, córrer és una acció (verb), ràpid diu com és (adjectiu)!",
        buckets: [
          { id: "nom", label: "🏷️ Noms" },
          { id: "verb", label: "🏃 Verbs" },
          { id: "adj", label: "✨ Adjectius" }
        ],
        items: [
          { text: "⚽ Pilota", bucket: "nom" },
          { text: "📘 Llibre", bucket: "nom" },
          { text: "🏃 Córrer", bucket: "verb" },
          { text: "🎵 Cantar", bucket: "verb" },
          { text: "🌟 Brillant", bucket: "adj" },
          { text: "😊 Alegre", bucket: "adj" }
        ]
      },
      {
        prompt: "Quin article porta davant? Classifica en EL, LA o L' (apòstrof):",
        hint: "Davant de vocal posem L' (l'aigua, l'arbre)!",
        buckets: [
          { id: "el", label: "EL" },
          { id: "la", label: "LA" },
          { id: "ap", label: "L'" }
        ],
        items: [
          { text: "🐶 gos", bucket: "el" },
          { text: "📘 llibre", bucket: "el" },
          { text: "🏠 casa", bucket: "la" },
          { text: "🌸 flor", bucket: "la" },
          { text: "💧 aigua", bucket: "ap" },
          { text: "🌳 arbre", bucket: "ap" }
        ]
      },
      {
        prompt: "Ortografia en valencià! S'escriuen amb B o amb V?",
        hint: "Recorda: en valencià VAIXELL, CAVALL i NÚVOL van amb V!",
        buckets: [
          { id: "b", label: "🅱️ Amb B" },
          { id: "v", label: "✌️ Amb V" }
        ],
        items: [
          { text: "🎈 Baló", bucket: "b" },
          { text: "🚲 Bicicleta", bucket: "b" },
          { text: "🐝 Abella", bucket: "b" },
          { text: "⛵ Vaixell", bucket: "v" },
          { text: "🐴 Cavall", bucket: "v" },
          { text: "☁️ Núvol", bucket: "v" }
        ]
      }
    ],

    sort_castella: [
      {
        prompt: "Arrastra cada palabra a Nombre, Verbo (acción) o Adjetivo (cómo es):",
        hint: "Mesa es nombre, saltar es verbo, bonito es adjetivo.",
        buckets: [
          { id: "nom", label: "🏷️ Nombres" },
          { id: "verb", label: "🏃 Verbos" },
          { id: "adj", label: "✨ Adjetivos" }
        ],
        items: [
          { text: "🪑 Mesa", bucket: "nom" },
          { text: "🐱 Gato", bucket: "nom" },
          { text: "🦘 Saltar", bucket: "verb" },
          { text: "📖 Leer", bucket: "verb" },
          { text: "🌈 Bonito", bucket: "adj" },
          { text: "🚀 Rápido", bucket: "adj" }
        ]
      },
      {
        prompt: "¡Ortografía! ¿Llevan MP o MB? Clasifícalas bien:",
        hint: "Antes de P y B siempre se escribe M!",
        buckets: [
          { id: "mp", label: "🔔 Con MP" },
          { id: "mb", label: "🥁 Con MB" }
        ],
        items: [
          { text: "🔔 Campana", bucket: "mp" },
          { text: "🌻 Campo", bucket: "mp" },
          { text: "🎺 Trompeta", bucket: "mp" },
          { text: "🥁 Tambor", bucket: "mb" },
          { text: "☂️ Sombrilla", bucket: "mb" },
          { text: "💡 Bombilla", bucket: "mb" }
        ]
      },
      {
        prompt: "¿Cuándo ocurre? Arrastra a Pasado (ayer), Presente (hoy) o Futuro (mañana):",
        hint: "Comí = ayer · Como = hoy · Comeré = mañana!",
        buckets: [
          { id: "pas", label: "⏪ Pasado (ayer)" },
          { id: "pre", label: "▶️ Presente (hoy)" },
          { id: "fut", label: "⏩ Futuro (mañana)" }
        ],
        items: [
          { text: "Jugué", bucket: "pas" },
          { text: "Comí", bucket: "pas" },
          { text: "Juego", bucket: "pre" },
          { text: "Leo", bucket: "pre" },
          { text: "Jugaré", bucket: "fut" },
          { text: "Viajaré", bucket: "fut" }
        ]
      }
    ],

    sort_english: [
      {
        prompt: "Drag each English word to Animals, Food or Colours!",
        hint: "Dog/Shark = Animals · Apple/Cake = Food · Blue/Yellow = Colours!",
        buckets: [
          { id: "ani", label: "🦁 Animals" },
          { id: "foo", label: "🍓 Food" },
          { id: "col", label: "🌈 Colours" }
        ],
        items: [
          { text: "🐶 Dog", bucket: "ani" },
          { text: "🦈 Shark", bucket: "ani" },
          { text: "🍎 Apple", bucket: "foo" },
          { text: "🎂 Cake", bucket: "foo" },
          { text: "🔵 Blue", bucket: "col" },
          { text: "🟡 Yellow", bucket: "col" }
        ]
      },
      {
        prompt: "Sort these English words into School, Clothes or Weather!",
        hint: "Pencil/Book = School · Dress/Shoes = Clothes · Sunny/Rainy = Weather!",
        buckets: [
          { id: "sch", label: "🎒 School" },
          { id: "clo", label: "👗 Clothes" },
          { id: "wea", label: "🌤️ Weather" }
        ],
        items: [
          { text: "✏️ Pencil", bucket: "sch" },
          { text: "📘 Book", bucket: "sch" },
          { text: "👗 Dress", bucket: "clo" },
          { text: "👟 Shoes", bucket: "clo" },
          { text: "☀️ Sunny", bucket: "wea" },
          { text: "🌧️ Rainy", bucket: "wea" }
        ]
      }
    ],

    sort_music: [
      {
        prompt: "Classifica cada instrument en la seua família (Corda, Vent o Percussió):",
        hint: "Corda = guitarra/violí · Vent = flauta/trompeta · Percussió = tambor/triangle!",
        buckets: [
          { id: "cor", label: "🎸 Corda" },
          { id: "ven", label: "🎺 Vent" },
          { id: "per", label: "🥁 Percussió" }
        ],
        items: [
          { text: "🎸 Guitarra", bucket: "cor" },
          { text: "🎻 Violí", bucket: "cor" },
          { text: "🪈 Flauta", bucket: "ven" },
          { text: "🎺 Trompeta", bucket: "ven" },
          { text: "🥁 Tambor", bucket: "per" },
          { text: "🔔 Triangle", bucket: "per" }
        ]
      },
      {
        prompt: "Separa els Colors Càlids (sol i foc) dels Colors Freds (mar i gel):",
        hint: "Roig, taronja i groc són càlids; blau, verd i violeta són freds!",
        buckets: [
          { id: "cal", label: "🔥 Colors Càlids" },
          { id: "fre", label: "❄️ Colors Freds" }
        ],
        items: [
          { text: "🔴 Roig", bucket: "cal" },
          { text: "🟠 Taronja", bucket: "cal" },
          { text: "🟡 Groc", bucket: "cal" },
          { text: "🔵 Blau", bucket: "fre" },
          { text: "🟢 Verd aigua", bucket: "fre" },
          { text: "🟣 Violeta", bucket: "fre" }
        ]
      }
    ],

    sort_logic: [
      {
        prompt: "Per on viatja cada transport? Classifica en Terra, Aigua o Aire!",
        hint: "Cotxe/tren per terra · Vaixell/submarí per aigua · Avió/helicòpter per aire!",
        buckets: [
          { id: "ter", label: "🛣️ Terra" },
          { id: "aig", label: "🌊 Aigua" },
          { id: "air", label: "☁️ Aire" }
        ],
        items: [
          { text: "🚗 Cotxe", bucket: "ter" },
          { text: "🚂 Tren", bucket: "ter" },
          { text: "⛵ Vaixell", bucket: "aig" },
          { text: "🚤 Llanxa", bucket: "aig" },
          { text: "✈️ Avió", bucket: "air" },
          { text: "🚁 Helicòpter", bucket: "air" }
        ]
      },
      {
        prompt: "Éssers VIUS (naixen, creixen) o Objectes INERTS (sense vida)?",
        hint: "Animals i plantes són éssers vius; pedres, pilotes i cadires són inerts!",
        buckets: [
          { id: "viu", label: "🌱 Éssers Vius" },
          { id: "ine", label: "🪨 Objectes Inerts" }
        ],
        items: [
          { text: "🐶 Gos", bucket: "viu" },
          { text: "🌳 Arbre", bucket: "viu" },
          { text: "🦋 Papallona", bucket: "viu" },
          { text: "🪨 Pedra", bucket: "ine" },
          { text: "⚽ Pilota", bucket: "ine" },
          { text: "🪑 Cadira", bucket: "ine" }
        ]
      }
    ]
  };

  function buildSortQuestions(modeId, count, shuffleFn) {
    const bank = SORT_BANKS[modeId] || Object.values(SORT_BANKS).flat();
    return shuffleFn(bank).slice(0, Math.min(count, bank.length)).map((board) => ({
      kicker: "Arrossega i Classifica 🧲",
      prompt: board.prompt,
      inputMode: "sort",
      buckets: board.buckets,
      items: shuffleFn(board.items).map((it, idx) => ({ ...it, uid: `si_${idx}` })),
      ans: "__SORT_OK__",
      hint: board.hint,
      exp: "Tots els elements estan classificats perfectament al seu grup!"
    }));
  }

  function renderSortBoard(q, hooks) {
    const stage = document.getElementById("interactive-stage");
    stage.classList.remove("hidden");

    const placements = {}; // { uid: bucketId | "bank" }
    q.items.forEach((it) => { placements[it.uid] = "bank"; });
    let selectedUid = null;
    let draggedUid = null;
    let checkedOnceWrong = false;
    let locked = false;

    const bucketsHtml = q.buckets.map((b, idx) => {
      const pal = PALETTE[idx % PALETTE.length];
      return `
        <div class="sort-bucket" data-bucket="${b.id}" style="--b-bg:${pal.bg};--b-border:${pal.border}">
          <div class="sort-bucket-title">${b.label}</div>
          <div class="sort-bucket-items" data-drop="${b.id}"></div>
        </div>
      `;
    }).join("");

    stage.innerHTML = `
      <div class="sort-stage">
        <div class="sort-help-tip">👆 Arrossega cada fitxa a la seua caixa (o toca una fitxa i després toca la caixa)!</div>
        <div class="sort-bank" id="sort-bank" data-bucket="bank"></div>
        <div class="sort-buckets" id="sort-buckets">${bucketsHtml}</div>
        <div id="sort-status-msg" style="font-weight:800;font-size:0.92rem;color:#be185d;min-height:22px"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
          <button type="button" class="diff-pill" id="btn-sort-reset">🔄 Tornar a posar dalt</button>
          <button type="button" class="submit-btn" id="btn-sort-check">Comprovar classificació ✓</button>
        </div>
      </div>
    `;

    function placeItem(uid, targetBucket) {
      if (locked || !uid) return;
      placements[uid] = targetBucket;
      selectedUid = null;
      hooks.sfxPop(targetBucket === "bank" ? 1 : 4);
      drawChips();
    }

    function drawChips(showValidation = false) {
      const bankEl = document.getElementById("sort-bank");
      bankEl.innerHTML = "";
      stage.querySelectorAll(".sort-bucket-items").forEach((el) => { el.innerHTML = ""; });

      q.items.forEach((it) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "sort-chip" + (selectedUid === it.uid ? " selected" : "");
        if (showValidation && placements[it.uid] !== "bank") {
          chip.classList.add(placements[it.uid] === it.bucket ? "is-right" : "is-wrong");
        }
        chip.textContent = it.text;
        chip.draggable = !locked;
        chip.dataset.uid = it.uid;

        chip.addEventListener("dragstart", (e) => {
          if (locked) return;
          draggedUid = it.uid;
          chip.classList.add("dragging");
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", it.uid);
          }
        });
        chip.addEventListener("dragend", () => {
          chip.classList.remove("dragging");
          draggedUid = null;
          stage.querySelectorAll(".sort-bucket").forEach((b) => b.classList.remove("drag-over"));
        });
        chip.addEventListener("click", (e) => {
          e.stopPropagation();
          if (locked) return;
          selectedUid = selectedUid === it.uid ? null : it.uid;
          hooks.sfxPop(2);
          drawChips();
        });

        const dest = placements[it.uid];
        if (dest === "bank") bankEl.appendChild(chip);
        else {
          const box = stage.querySelector(`.sort-bucket-items[data-drop="${dest}"]`);
          if (box) box.appendChild(chip);
        }
      });

      if (bankEl.children.length === 0) {
        bankEl.innerHTML = `<span style="color:#64748b;font-weight:800;font-size:0.86rem">✅ Totes les fitxes col·locades! Prem «Comprovar»!</span>`;
      }
    }

    // Dropzones (caixes + banc superior)
    const dropTargets = [document.getElementById("sort-bank"), ...stage.querySelectorAll(".sort-bucket")];
    dropTargets.forEach((zone) => {
      const targetId = zone.dataset.bucket;
      zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (!locked && zone.classList.contains("sort-bucket")) zone.classList.add("drag-over");
      });
      zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
      zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("drag-over");
        const uid = draggedUid || (e.dataTransfer && e.dataTransfer.getData("text/plain"));
        if (uid) placeItem(uid, targetId);
      });
      zone.addEventListener("click", () => {
        if (!locked && selectedUid) placeItem(selectedUid, targetId);
      });
    });

    document.getElementById("btn-sort-reset").addEventListener("click", () => {
      if (locked) return;
      q.items.forEach((it) => { placements[it.uid] = "bank"; });
      selectedUid = null;
      document.getElementById("sort-status-msg").textContent = "";
      drawChips();
    });

    document.getElementById("btn-sort-check").addEventListener("click", () => {
      if (locked) return;
      const unplaced = q.items.filter((it) => placements[it.uid] === "bank");
      if (unplaced.length > 0) {
        document.getElementById("sort-status-msg").textContent = `Encara falten ${unplaced.length} fitxes per col·locar!`;
        hooks.sfxWrong();
        return;
      }
      const wrong = q.items.filter((it) => placements[it.uid] !== it.bucket);
      drawChips(true);

      if (wrong.length === 0) {
        locked = true;
        document.getElementById("btn-sort-check").disabled = true;
        document.getElementById("sort-status-msg").textContent = "";
        hooks.onComplete(true);
      } else if (!checkedOnceWrong) {
        // 1 oportunitat suau per a corregir les fitxes roges!
        checkedOnceWrong = true;
        hooks.sfxWrong();
        document.getElementById("sort-status-msg").textContent =
          `Quasi! Tens ${wrong.length} en roig: mou-les a una altra caixa i torna a comprovar!`;
      } else {
        locked = true;
        document.getElementById("btn-sort-check").disabled = true;
        document.getElementById("sort-status-msg").textContent = "";
        // Mostrar la solució correcta perquè aprenga
        const summary = q.buckets.map((b) =>
          `${b.label}: ${q.items.filter((i) => i.bucket === b.id).map((i) => i.text).join(", ")}`
        ).join(" · ");
        q.exp = summary;
        hooks.onComplete(false);
      }
    });

    drawChips();
  }

  window.JULIA_SORT = {
    SORT_BANKS,
    buildSortQuestions,
    renderSortBoard
  };
})();
