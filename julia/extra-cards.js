/* =========================================================
   APP DE JÚLIA — +52 CROMOS MUNDIALS, REIAL MADRID, LALIGA I TOP PILOTA D'OR!
   Total Àlbum: 100 CROMOS AMB FOTO REAL!
   ========================================================= */
(() => {
  "use strict";
  const M = window.JULIA_MEGA_DATA;
  if (!M || !Array.isArray(M.footballCards)) return;

  const extraCards = [
    // ===== ⚪ REIAL MADRID (10 ESTRELLES!) =====
    {
      id: "mbappe", name: "Kylian Mbappé", dorsal: 10, team: "madrid",
      teamLabel: "Reial Madrid · França", pos: "Davanter", rarity: "llegenda",
      img: "./img/players/mbappe.jpg", emoji: "🐢", colors: ["#1e293b", "#6366f1"], rating: 96,
      stats: { vel: 99, xut: 95, pas: 88 },
      fact: "Campió del Món amb França i un dels jugadors més ràpids i golejadors del planeta!"
    },
    {
      id: "bellingham", name: "Jude Bellingham", dorsal: 5, team: "madrid",
      teamLabel: "Reial Madrid · Anglaterra", pos: "Migcampista", rarity: "llegenda",
      img: "./img/players/bellingham.jpg", emoji: "🙌", colors: ["#1e293b", "#6366f1"], rating: 95,
      stats: { vel: 88, xut: 92, pas: 92 },
      fact: "Top Pilota d'Or! Celebra els seus gols obrint els braços davant de tot l'estadi!"
    },
    {
      id: "vinicius", name: "Vinícius Jr", dorsal: 7, team: "madrid",
      teamLabel: "Reial Madrid · Brasil", pos: "Extrem Esquerre", rarity: "llegenda",
      img: "./img/players/vinicius.jpg", emoji: "⚡", colors: ["#1e293b", "#6366f1"], rating: 95,
      stats: { vel: 97, xut: 91, pas: 89 },
      fact: "Guanyador del The Best i Top 2 de la Pilota d'Or! Un malabarista del regat!"
    },
    {
      id: "valverde", name: "Fede Valverde", dorsal: 8, team: "madrid",
      teamLabel: "Reial Madrid · Uruguai", pos: "Migcampista", rarity: "brillant",
      img: "./img/players/valverde.jpg", emoji: "🦅", colors: ["#1e293b", "#6366f1"], rating: 93,
      stats: { vel: 92, xut: 91, pas: 90 },
      fact: "Li diuen «El Falcó»! Té un xut potentíssim des de lluny i no para de córrer mai!"
    },
    {
      id: "courtois", name: "Thibaut Courtois", dorsal: 1, team: "madrid",
      teamLabel: "Reial Madrid · Bèlgica", pos: "Porter", rarity: "brillant",
      img: "./img/players/courtois.jpg", emoji: "🧤", colors: ["#1e293b", "#6366f1"], rating: 93,
      stats: { vel: 80, xut: 82, pas: 84 },
      fact: "Mesura 2 metres d'alçada i ha guanyat el Trofeu Yashin al millor porter del món!"
    },
    {
      id: "carvajal", name: "Dani Carvajal", dorsal: 2, team: "madrid",
      teamLabel: "Reial Madrid · La Roja", pos: "Lateral Dret", rarity: "brillant",
      img: "./img/players/carvajal.jpg", emoji: "🛡️", colors: ["#1e293b", "#c60b1e"], rating: 92,
      stats: { vel: 87, xut: 80, pas: 88 },
      fact: "Top 4 de la Pilota d'Or! Ha guanyat 6 Champions League i l'Eurocopa amb Espanya!"
    },
    {
      id: "rudiger", name: "Antonio Rüdiger", dorsal: 22, team: "madrid",
      teamLabel: "Reial Madrid · Alemanya", pos: "Defensa Central", rarity: "or",
      img: "./img/players/rudiger.jpg", emoji: "🧱", colors: ["#1e293b", "#6366f1"], rating: 91,
      stats: { vel: 88, xut: 74, pas: 82 },
      fact: "Un mur gegant en defensa molt simpàtic i conegut per la seua manera divertida de córrer!"
    },
    {
      id: "camavinga", name: "Camavinga", dorsal: 6, team: "madrid",
      teamLabel: "Reial Madrid · França", pos: "Migcampista", rarity: "or",
      img: "./img/players/camavinga.jpg", emoji: "⚙️", colors: ["#1e293b", "#6366f1"], rating: 90,
      stats: { vel: 89, xut: 79, pas: 89 },
      fact: "Un totterreny jove capaç de recuperar pilotes i driblar rivals amb somriure!"
    },
    {
      id: "guler", name: "Arda Güler", dorsal: 15, team: "madrid",
      teamLabel: "Reial Madrid · Turquia", pos: "Mitjapunta", rarity: "or",
      img: "./img/players/guler.jpg", emoji: "🎯", colors: ["#1e293b", "#6366f1"], rating: 90,
      stats: { vel: 86, xut: 90, pas: 92 },
      fact: "Té una cama esquerra d'or per a xutar faltes i posar la pilota on vol!"
    },
    {
      id: "caicedo", name: "Linda Caicedo", dorsal: 18, team: "madrid",
      teamLabel: "Reial Madrid Fem. · Colòmbia", pos: "Davantera", rarity: "brillant",
      img: "./img/players/caicedo.jpg", emoji: "✨", colors: ["#1e293b", "#eab308"], rating: 92,
      stats: { vel: 95, xut: 89, pas: 88 },
      fact: "Guanyadora del Golden Girl! Una jove crack colombiana amb regats elèctrics!"
    },

    // ===== 🏆 LALIGA & GERMANS WILLIAMS (8 ESTRELLES!) =====
    {
      id: "inaki", name: "Iñaki Williams", dorsal: 9, team: "laliga",
      teamLabel: "Athletic Club · Germans Williams", pos: "Davanter", rarity: "brillant",
      img: "./img/players/inaki.jpg", emoji: "🦁", colors: ["#dc2626", "#1e293b"], rating: 91,
      stats: { vel: 96, xut: 88, pas: 85 },
      fact: "El germà major de Nico Williams! Rècord històric jugant més de 250 partits seguits!"
    },
    {
      id: "sancet", name: "Oihan Sancet", dorsal: 8, team: "laliga",
      teamLabel: "Athletic Club · La Roja", pos: "Mitjapunta", rarity: "or",
      img: "./img/players/sancet.jpg", emoji: "🎯", colors: ["#dc2626", "#1e293b"], rating: 90,
      stats: { vel: 85, xut: 90, pas: 89 },
      fact: "Estrela de l'Athletic Club amb molta elegància i gols decisius!"
    },
    {
      id: "julian", name: "Julián Álvarez", dorsal: 19, team: "laliga",
      teamLabel: "Atlético Madrid · Argentina", pos: "Davanter", rarity: "brillant",
      img: "./img/players/julian.jpg", emoji: "🕷️", colors: ["#dc2626", "#1d4ed8"], rating: 93,
      stats: { vel: 92, xut: 93, pas: 88 },
      fact: "Li diuen «L'Aranya»! Campió del Món amb Argentina i Top 10 de la Pilota d'Or!"
    },
    {
      id: "griezmann", name: "Griezmann", dorsal: 7, team: "laliga",
      teamLabel: "Atlético Madrid · França", pos: "Davanter", rarity: "brillant",
      img: "./img/players/griezmann.jpg", emoji: "🌟", colors: ["#dc2626", "#1d4ed8"], rating: 92,
      stats: { vel: 85, xut: 92, pas: 93 },
      fact: "Màxim golejador històric de l'Atlético i dues vegades al podi de la Pilota d'Or!"
    },
    {
      id: "oblak", name: "Jan Oblak", dorsal: 13, team: "laliga",
      teamLabel: "Atlético Madrid · Eslovènia", pos: "Porter", rarity: "or",
      img: "./img/players/oblak.jpg", emoji: "🧤", colors: ["#dc2626", "#1d4ed8"], rating: 92,
      stats: { vel: 79, xut: 80, pas: 83 },
      fact: "Ha guanyat 5 Trofeus Zamora com a porter menys golejat de LaLiga!"
    },
    {
      id: "baena", name: "Álex Baena", dorsal: 10, team: "laliga",
      teamLabel: "Atlético · La Roja", pos: "Migcampista", rarity: "or",
      img: "./img/players/baena.jpg", emoji: "🎨", colors: ["#c60b1e", "#facc15"], rating: 90,
      stats: { vel: 86, xut: 86, pas: 94 },
      fact: "Màxim assistent de LaLiga, campió d'Europa i Or Olímpic amb Espanya!"
    },
    {
      id: "kubo", name: "Takefusa Kubo", dorsal: 14, team: "laliga",
      teamLabel: "Real Sociedad · Japó", pos: "Extrem Dret", rarity: "or",
      img: "./img/players/kubo.jpg", emoji: "⚡", colors: ["#1d4ed8", "#38bdf8"], rating: 89,
      stats: { vel: 92, xut: 84, pas: 88 },
      fact: "Companya d'Oyarzabal a la Real Sociedad i gran estrella del Japó!"
    },
    {
      id: "zubimendi", name: "Zubimendi", dorsal: 18, team: "espanya",
      teamLabel: "Arsenal · La Roja", pos: "Pivot", rarity: "or",
      img: "./img/players/zubimendi.jpg", emoji: "🧭", colors: ["#c60b1e", "#ffc400"], rating: 91,
      stats: { vel: 83, xut: 81, pas: 93 },
      fact: "Peça clau en la final de l'Eurocopa amb La Roja: sempre ben col·locat!"
    },

    // ===== 🌍 ESTRELLES MUNDIALS & TOP PILOTA D'OR (24 CRACKS!) =====
    {
      id: "haaland", name: "Erling Haaland", dorsal: 9, team: "world",
      teamLabel: "Man. City · Noruega", pos: "Davanter Centre", rarity: "llegenda",
      img: "./img/players/haaland.jpg", emoji: "🤖", colors: ["#0284c7", "#38bdf8"], rating: 96,
      stats: { vel: 93, xut: 98, pas: 80 },
      fact: "El «cíborg» del gol! Bota d'Or i Top 2 de la Pilota d'Or, bat tots els rècords!"
    },
    {
      id: "salah", name: "Mohamed Salah", dorsal: 11, team: "world",
      teamLabel: "Liverpool · Egipte", pos: "Extrem Dret", rarity: "llegenda",
      img: "./img/players/salah.jpg", emoji: "👑", colors: ["#b91c1c", "#f59e0b"], rating: 95,
      stats: { vel: 93, xut: 94, pas: 91 },
      fact: "El «Rei Egipci» del Liverpool! Sempre entre els millors de la Pilota d'Or!"
    },
    {
      id: "dembele", name: "Ousmane Dembélé", dorsal: 10, team: "world",
      teamLabel: "PSG · França", pos: "Davanter", rarity: "llegenda",
      img: "./img/players/dembele.jpg", emoji: "🏆", colors: ["#1e3a8a", "#dc2626"], rating: 96,
      stats: { vel: 96, xut: 92, pas: 92 },
      fact: "Pilota d'Or 2025! Xuta igual de bé amb la cama dreta que amb l'esquerra!"
    },
    {
      id: "vitinha", name: "Vitinha", dorsal: 17, team: "world",
      teamLabel: "PSG · Portugal", pos: "Migcampista", rarity: "brillant",
      img: "./img/players/vitinha.jpg", emoji: "🎩", colors: ["#1e3a8a", "#dc2626"], rating: 94,
      stats: { vel: 86, xut: 86, pas: 96 },
      fact: "Podi de la Pilota d'Or! El director d'orquestra màgic del PSG i Portugal!"
    },
    {
      id: "hakimi", name: "Achraf Hakimi", dorsal: 2, team: "world",
      teamLabel: "PSG · Marroc", pos: "Lateral Dret", rarity: "brillant",
      img: "./img/players/hakimi.jpg", emoji: "🚀", colors: ["#1e3a8a", "#dc2626"], rating: 93,
      stats: { vel: 96, xut: 84, pas: 89 },
      fact: "Un dels laterals més ràpids del món i Top 10 de la Pilota d'Or!"
    },
    {
      id: "kvaratskhelia", name: "Kvaratskhelia", dorsal: 7, team: "world",
      teamLabel: "PSG · Geòrgia", pos: "Extrem Esquerre", rarity: "brillant",
      img: "./img/players/kvaratskhelia.jpg", emoji: "🎨", colors: ["#1e3a8a", "#dc2626"], rating: 93,
      stats: { vel: 92, xut: 89, pas: 90 },
      fact: "Li diuen «Kvaradona» pels seus regats màgics i gols increïbles!"
    },
    {
      id: "donnarumma", name: "Donnarumma", dorsal: 99, team: "world",
      teamLabel: "Itàlia · Trofeu Yashin", pos: "Porter", rarity: "brillant",
      img: "./img/players/donnarumma.jpg", emoji: "🧤", colors: ["#1e3a8a", "#2563eb"], rating: 93,
      stats: { vel: 81, xut: 80, pas: 82 },
      fact: "Guanyador del Trofeu Yashin al millor porter del món i campió d'Europa!"
    },
    {
      id: "kane", name: "Harry Kane", dorsal: 9, team: "world",
      teamLabel: "Bayern Munic · Anglaterra", pos: "Davanter Centre", rarity: "llegenda",
      img: "./img/players/kane.jpg", emoji: "🎯", colors: ["#dc2626", "#991b1b"], rating: 95,
      stats: { vel: 81, xut: 98, pas: 91 },
      fact: "Bota d'Or d'Europa i màxim golejador històric d'Anglaterra!"
    },
    {
      id: "musiala", name: "Jamal Musiala", dorsal: 42, team: "world",
      teamLabel: "Bayern Munic · Alemanya", pos: "Mitjapunta", rarity: "brillant",
      img: "./img/players/musiala.jpg", emoji: "🪄", colors: ["#dc2626", "#991b1b"], rating: 93,
      stats: { vel: 91, xut: 88, pas: 91 },
      fact: "Sembla que porta la pilota enganxada a la bota quan regateja!"
    },
    {
      id: "wirtz", name: "Florian Wirtz", dorsal: 10, team: "world",
      teamLabel: "Liverpool · Alemanya", pos: "Mitjapunta", rarity: "brillant",
      img: "./img/players/wirtz.jpg", emoji: "✨", colors: ["#b91c1c", "#18181b"], rating: 93,
      stats: { vel: 89, xut: 88, pas: 94 },
      fact: "Un geni creatiu alemany sempre nominat a la Pilota d'Or!"
    },
    {
      id: "saka", name: "Bukayo Saka", dorsal: 7, team: "world",
      teamLabel: "Arsenal · Anglaterra", pos: "Extrem Dret", rarity: "brillant",
      img: "./img/players/saka.jpg", emoji: "🌶️", colors: ["#dc2626", "#1e3a8a"], rating: 93,
      stats: { vel: 91, xut: 89, pas: 90 },
      fact: "Li diuen «Starboy»! Sempre juga amb un somriure i fa golassos amb l'esquerra!"
    },
    {
      id: "palmer", name: "Cole Palmer", dorsal: 20, team: "world",
      teamLabel: "Chelsea · Anglaterra", pos: "Mitjapunta", rarity: "brillant",
      img: "./img/players/palmer.jpg", emoji: "🥶", colors: ["#1d4ed8", "#1e40af"], rating: 92,
      stats: { vel: 87, xut: 92, pas: 92 },
      fact: "Li diuen «Cold Palmer» per la seua celebració gelada quan marca un gol!"
    },
    {
      id: "odegaard", name: "Martin Ødegaard", dorsal: 8, team: "world",
      teamLabel: "Arsenal · Noruega", pos: "Migcampista", rarity: "or",
      img: "./img/players/odegaard.jpg", emoji: "🧭", colors: ["#dc2626", "#1e3a8a"], rating: 92,
      stats: { vel: 84, xut: 86, pas: 95 },
      fact: "Capità de l'Arsenal i company de Haaland a Noruega! Passades de precisió!"
    },
    {
      id: "rice", name: "Declan Rice", dorsal: 41, team: "world",
      teamLabel: "Arsenal · Anglaterra", pos: "Migcampista", rarity: "or",
      img: "./img/players/rice.jpg", emoji: "🛡️", colors: ["#dc2626", "#1e3a8a"], rating: 91,
      stats: { vel: 85, xut: 85, pas: 90 },
      fact: "Un gegant al centre del camp capaç de robar pilotes i marcar faltes increïbles!"
    },
    {
      id: "saliba", name: "William Saliba", dorsal: 2, team: "world",
      teamLabel: "Arsenal · França", pos: "Defensa Central", rarity: "or",
      img: "./img/players/saliba.jpg", emoji: "🏰", colors: ["#dc2626", "#1e3a8a"], rating: 92,
      stats: { vel: 88, xut: 70, pas: 86 },
      fact: "Considerat un dels millors defenses centrals del món per la seua tranquil·litat!"
    },
    {
      id: "vandijk", name: "Virgil van Dijk", dorsal: 4, team: "world",
      teamLabel: "Liverpool · Països Baixos", pos: "Defensa Central", rarity: "brillant",
      img: "./img/players/vandijk.jpg", emoji: "🦁", colors: ["#b91c1c", "#991b1b"], rating: 93,
      stats: { vel: 84, xut: 78, pas: 88 },
      fact: "Capità del Liverpool i Top 2 històric de la Pilota d'Or! Imbatible per alt!"
    },
    {
      id: "foden", name: "Phil Foden", dorsal: 47, team: "world",
      teamLabel: "Man. City · Anglaterra", pos: "Mitjapunta", rarity: "or",
      img: "./img/players/foden.jpg", emoji: "✨", colors: ["#0284c7", "#38bdf8"], rating: 91,
      stats: { vel: 89, xut: 90, pas: 91 },
      fact: "Millor jugador de la Premier League 2024 amb una tècnica exquisida!"
    },
    {
      id: "debruyne", name: "Kevin De Bruyne", dorsal: 17, team: "world",
      teamLabel: "Bèlgica · Top Pilota d'Or", pos: "Migcampista", rarity: "brillant",
      img: "./img/players/debruyne.jpg", emoji: "🎯", colors: ["#0284c7", "#eab308"], rating: 93,
      stats: { vel: 81, xut: 91, pas: 98 },
      fact: "Podi de la Pilota d'Or i un dels millors passadors de tota la història!"
    },
    {
      id: "lautaro", name: "Lautaro Martínez", dorsal: 10, team: "world",
      teamLabel: "Inter de Milà · Argentina", pos: "Davanter", rarity: "brillant",
      img: "./img/players/lautaro.jpg", emoji: "🐂", colors: ["#1d4ed8", "#0f172a"], rating: 93,
      stats: { vel: 88, xut: 94, pas: 84 },
      fact: "«El Toro»! Campió del Món, màxim golejador d'Itàlia i Top 7 Pilota d'Or!"
    },
    {
      id: "gyokeres", name: "Viktor Gyökeres", dorsal: 9, team: "world",
      teamLabel: "Suècia · Top Golejador", pos: "Davanter", rarity: "or",
      img: "./img/players/gyokeres.jpg", emoji: "🎭", colors: ["#15803d", "#0f172a"], rating: 91,
      stats: { vel: 91, xut: 93, pas: 82 },
      fact: "Màquina de fer gols amb la seua famosa celebració de la màscara!"
    },
    {
      id: "leao", name: "Rafael Leão", dorsal: 10, team: "world",
      teamLabel: "AC Milan · Portugal", pos: "Extrem Esquerre", rarity: "or",
      img: "./img/players/leao.jpg", emoji: "🏄", colors: ["#b91c1c", "#18181b"], rating: 90,
      stats: { vel: 96, xut: 86, pas: 85 },
      fact: "Corre com el vent per la banda i celebra sempre amb un gran somriure!"
    },
    {
      id: "trent", name: "Alexander-Arnold", dorsal: 66, team: "world",
      teamLabel: "Reial Madrid · Anglaterra", pos: "Lateral Dret", rarity: "or",
      img: "./img/players/trent.jpg", emoji: "🎯", colors: ["#1e293b", "#6366f1"], rating: 91,
      stats: { vel: 84, xut: 85, pas: 96 },
      fact: "Fa centres i passades llargues de 50 metres directes al peu del company!"
    },
    {
      id: "emimartinez", name: "Dibu Martínez", dorsal: 23, team: "world",
      teamLabel: "Aston Villa · Argentina", pos: "Porter", rarity: "brillant",
      img: "./img/players/emimartinez.jpg", emoji: "🧤", colors: ["#7f1d1d", "#38bdf8"], rating: 92,
      stats: { vel: 80, xut: 82, pas: 85 },
      fact: "Guanyador de DOS Trofeus Yashin seguits al millor porter del món!"
    },
    {
      id: "grimaldo", name: "Álex Grimaldo", dorsal: 20, team: "espanya",
      teamLabel: "Leverkusen · La Roja", pos: "Lateral Esquerre", rarity: "or",
      img: "./img/players/grimaldo.jpg", emoji: "🍊", colors: ["#c60b1e", "#ffc400"], rating: 90,
      stats: { vel: 88, xut: 88, pas: 93 },
      fact: "És de València! Campió d'Europa amb La Roja i especialista en faltes!"
    },

    // ===== 🌟 FUTBOL FEMENÍ MUNDIAL & ICONES PILOTA D'OR (10 CRACKS!) =====
    {
      id: "mariona", name: "Mariona Caldentey", dorsal: 8, team: "espanya",
      teamLabel: "Arsenal · La Roja", pos: "Davantera", rarity: "brillant",
      img: "./img/players/mariona.jpg", emoji: "💎", colors: ["#c60b1e", "#ffc400"], rating: 94,
      stats: { vel: 88, xut: 91, pas: 94 },
      fact: "Top Pilota d'Or, campiona del Món amb Espanya i campiona de Champions!"
    },
    {
      id: "russo", name: "Alessia Russo", dorsal: 23, team: "world",
      teamLabel: "Arsenal · Anglaterra", pos: "Davantera", rarity: "brillant",
      img: "./img/players/russo.jpg", emoji: "⚽", colors: ["#dc2626", "#1e3a8a"], rating: 93,
      stats: { vel: 90, xut: 94, pas: 86 },
      fact: "Top Pilota d'Or i golejadora estrella d'Anglaterra i l'Arsenal!"
    },
    {
      id: "laurenjames", name: "Lauren James", dorsal: 10, team: "world",
      teamLabel: "Chelsea · Anglaterra", pos: "Davantera", rarity: "or",
      img: "./img/players/laurenjames.jpg", emoji: "✨", colors: ["#1d4ed8", "#1e40af"], rating: 91,
      stats: { vel: 92, xut: 90, pas: 89 },
      fact: "Té una força i una habilitat tècnica impressionants amb la pilota!"
    },
    {
      id: "rodman", name: "Trinity Rodman", dorsal: 2, team: "world",
      teamLabel: "EUA · Or Olímpic", pos: "Davantera", rarity: "or",
      img: "./img/players/rodman.jpg", emoji: "🥇", colors: ["#1e3a8a", "#dc2626"], rating: 91,
      stats: { vel: 96, xut: 88, pas: 86 },
      fact: "Medalla d'Or Olímpica a París i Top Pilota d'Or Femenina!"
    },
    {
      id: "samkerr", name: "Sam Kerr", dorsal: 20, team: "world",
      teamLabel: "Chelsea · Austràlia", pos: "Davantera", rarity: "brillant",
      img: "./img/players/samkerr.jpg", emoji: "🦘", colors: ["#1d4ed8", "#eab308"], rating: 92,
      stats: { vel: 91, xut: 94, pas: 84 },
      fact: "Famosa per celebrar els seus golassos fent una tombarella en l'aire!"
    },
    {
      id: "banda", name: "Barbra Banda", dorsal: 11, team: "world",
      teamLabel: "Zàmbia · Top Pilota d'Or", pos: "Davantera", rarity: "or",
      img: "./img/players/banda.jpg", emoji: "⚡", colors: ["#15803d", "#ea580c"], rating: 91,
      stats: { vel: 97, xut: 91, pas: 82 },
      fact: "Velocitat supersònica! Va ser la primera jugadora amb 2 hat-tricks olímpics!"
    },
    {
      id: "joaoneves", name: "João Neves", dorsal: 87, team: "world",
      teamLabel: "PSG · Portugal", pos: "Migcampista", rarity: "or",
      img: "./img/players/joaoneves.jpg", emoji: "🔥", colors: ["#1e3a8a", "#dc2626"], rating: 91,
      stats: { vel: 87, xut: 83, pas: 93 },
      fact: "Una de les grans revelacions joves nominades a la Pilota d'Or!"
    },
    {
      id: "cristiano", name: "Cristiano Ronaldo", dorsal: 7, team: "world",
      teamLabel: "Portugal · 5 Pilotes d'Or", pos: "Davanter", rarity: "llegenda",
      img: "./img/players/cristiano.jpg", emoji: "👑", colors: ["#991b1b", "#eab308"], rating: 97,
      stats: { vel: 90, xut: 98, pas: 86 },
      fact: "Màxim golejador oficial de la història del futbol i 5 vegades Pilota d'Or! SIUUU!"
    },
    {
      id: "modric", name: "Luka Modrić", dorsal: 10, team: "world",
      teamLabel: "Croàcia · Pilota d'Or", pos: "Migcampista", rarity: "llegenda",
      img: "./img/players/modric.jpg", emoji: "🎻", colors: ["#1e293b", "#dc2626"], rating: 95,
      stats: { vel: 82, xut: 87, pas: 98 },
      fact: "Guanyador de la Pilota d'Or 2018 i mestre absolut de la passada amb l'exterior!"
    },
    {
      id: "benzema", name: "Karim Benzema", dorsal: 9, team: "world",
      teamLabel: "França · Pilota d'Or", pos: "Davanter", rarity: "llegenda",
      img: "./img/players/benzema.jpg", emoji: "🏆", colors: ["#18181b", "#ca8a04"], rating: 94,
      stats: { vel: 86, xut: 95, pas: 90 },
      fact: "Guanyador de la Pilota d'Or 2022 i golejador d'enorme classe!"
    }
  ];

  M.footballCards.push(...extraCards);
})();
