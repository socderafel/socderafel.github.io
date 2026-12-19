/* =========================================================
   APP DE JÚLIA — MOTOR MEGA (100% EXCLUSIU PER A JÚLIA!)
   Avatar SVG personalitzat (ulls blaus, monyo llarg i rull),
   Vestidor de vestits i complements, Cromos (1 per sobre!),
   Ruleta Màgica, Boss Battles, Pixel Art, Pizzes, Dictat i Diploma!
   ========================================================= */
(() => {
  "use strict";

  const JULIA_STATE_KEY = "julia_only_state_v1";
  const OLD_PROFILES_KEY = "julia_profiles_store_v1";
  const LEGACY_KEY = "julia_app_progress_v1";

  const MEGA_DEFAULTS = {
    packs: 3,         // 3 sobres normals de benvinguda (1 cromo cadascun!)
    legendPacks: 1,   // 1 sobre daurat de llegenda de benvinguda!
    spins: 1,         // 1 tirada gratis a la Ruleta Màgica!
    cards: {},        // { cardId: count }
    theme: "default",
    ownedThemes: ["default"],
    hairColor: "bright_blonde",
    outfit: "pink_tee",
    ownedOutfits: ["pink_tee"],
    headwear: "none",
    ownedHeadwear: ["none"],
    glasses: "none",
    ownedGlasses: ["none"],
    prop: "none",
    ownedProps: ["none"],
    title: "explorer",
    ownedTitles: ["explorer"],
    confettiStyle: "classic",
    ownedConfetti: ["classic"]
  };

  let appHooks = null;
  let currentAlbumFilter = "all";
  let activeBoss = null;
  let openingLegendMode = false;
  let wheelAngle = 0;
  let wheelSpinning = false;

  // ---------------- HELPERS ----------------
  function clone(obj) {
    return typeof structuredClone === "function" ? structuredClone(obj) : JSON.parse(JSON.stringify(obj));
  }

  function mergeMegaState(baseDefaults, rawState) {
    const merged = {
      ...clone(baseDefaults),
      ...clone(MEGA_DEFAULTS),
      ...(rawState || {})
    };
    merged.adventureStars = { ...((rawState && rawState.adventureStars) || {}) };
    merged.perSubject = { ...baseDefaults.perSubject, ...((rawState && rawState.perSubject) || {}) };
    merged.unlockedBadges = Array.isArray(rawState?.unlockedBadges) ? [...rawState.unlockedBadges] : [];
    merged.cards = { ...((rawState && rawState.cards) || {}) };
    const validCardIds = new Set((window.JULIA_MEGA_DATA.footballCards || []).map((c) => c.id));
    Object.keys(merged.cards).forEach((cid) => { if (!validCardIds.has(cid)) delete merged.cards[cid]; });

    const ensureArr = (val, def) => Array.isArray(val) && val.length ? [...new Set([def, ...val])] : [def];
    merged.ownedThemes = ensureArr(rawState?.ownedThemes, "default");
    merged.ownedOutfits = ensureArr(rawState?.ownedOutfits, "pink_tee");
    merged.ownedHeadwear = ensureArr(rawState?.ownedHeadwear, "none");
    merged.ownedGlasses = ensureArr(rawState?.ownedGlasses, "none");
    merged.ownedProps = ensureArr(rawState?.ownedProps, "none");
    merged.ownedTitles = ensureArr(rawState?.ownedTitles, "explorer");
    merged.ownedConfetti = ensureArr(rawState?.ownedConfetti, "classic");

    if (typeof merged.packs !== "number" || Number.isNaN(merged.packs)) merged.packs = 3;
    if (typeof merged.legendPacks !== "number" || Number.isNaN(merged.legendPacks)) merged.legendPacks = 1;
    if (typeof merged.spins !== "number" || Number.isNaN(merged.spins)) merged.spins = 1;
    const validHair = new Set((window.JULIA_MEGA_DATA.hairColors || []).map((h) => h.id));
    if (!merged.hairColor || !validHair.has(merged.hairColor)) merged.hairColor = "bright_blonde";
    if (!merged.outfit) merged.outfit = "pink_tee";
    if (!merged.headwear) merged.headwear = "none";
    if (!merged.glasses) merged.glasses = "none";
    if (!merged.prop) merged.prop = "none";
    return merged;
  }

  // ---------------- PERSISTÈNCIA ÚNICA DE JÚLIA (AMB MIGRACIÓ AUTOMÀTICA) ----------------
  function loadActiveState(baseDefaults) {
    let raw = null;
    try {
      const direct = localStorage.getItem(JULIA_STATE_KEY);
      if (direct) {
        raw = JSON.parse(direct);
      } else {
        // Migrar el perfil "julia" si existia del sistema anterior
        const oldStoreStr = localStorage.getItem(OLD_PROFILES_KEY);
        if (oldStoreStr) {
          const oldStore = JSON.parse(oldStoreStr);
          if (oldStore && Array.isArray(oldStore.profiles) && oldStore.profiles.length) {
            const juliaProf = oldStore.profiles.find((p) => p.id === "julia" || /j[uú]lia/i.test(p.name)) || oldStore.profiles[0];
            raw = juliaProf.state || null;
          }
        }
        if (!raw) {
          const leg = localStorage.getItem(LEGACY_KEY);
          if (leg) raw = JSON.parse(leg);
        }
      }
    } catch { /* ignore */ }
    const merged = mergeMegaState(baseDefaults, raw);
    saveActiveState(merged);
    return merged;
  }

  function saveActiveState(state) {
    try { localStorage.setItem(JULIA_STATE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }

  function resetActiveState(baseDefaults) {
    const fresh = mergeMegaState(baseDefaults, null);
    saveActiveState(fresh);
    return fresh;
  }

  // ---------------- AVATAR IL·LUSTRAT DE JÚLIA (ULLS BLAUS · MONYO LLARG I RULL · VESTITS!) ----------------
  function renderJuliaAvatarSVG(state, cls = "julia-svg-avatar") {
    const M = window.JULIA_MEGA_DATA;
    const hc = (M.hairColors || []).find((h) => h.id === state.hairColor) || M.hairColors[0];
    const outfit = state.outfit || "pink_tee";
    const head = state.headwear || "none";
    const glass = state.glasses || "none";
    const prop = state.prop || "none";

    // Capa 1: Cabell llarg i rull per darrere dels muscles!
    const backHair = `
      <g fill="${hc.dark}">
        <circle cx="48" cy="116" r="19"/><circle cx="152" cy="116" r="19"/>
        <circle cx="42" cy="144" r="20"/><circle cx="158" cy="144" r="20"/>
        <circle cx="46" cy="170" r="18"/><circle cx="154" cy="170" r="18"/>
        <circle cx="62" cy="180" r="15"/><circle cx="138" cy="180" r="15"/>
      </g>
      <g fill="${hc.main}">
        <circle cx="54" cy="92" r="22"/><circle cx="146" cy="92" r="22"/>
        <circle cx="46" cy="122" r="20"/><circle cx="154" cy="122" r="20"/>
        <circle cx="44" cy="150" r="19"/><circle cx="156" cy="150" r="19"/>
        <circle cx="52" cy="174" r="16"/><circle cx="148" cy="174" r="16"/>
        <ellipse cx="100" cy="72" rx="54" ry="44"/>
      </g>
      <g fill="none" stroke="${hc.hi}" stroke-width="3.5" stroke-linecap="round" opacity="0.65">
        <path d="M 38 124 Q 32 134 40 144"/><path d="M 162 124 Q 168 134 160 144"/>
        <path d="M 40 156 Q 36 168 48 174"/><path d="M 160 156 Q 164 168 152 174"/>
      </g>
    `;

    // Capa 2: Vestit / Equipació
    let outfitSvg = "";
    if (outfit === "barca_kit") {
      outfitSvg = `
        <path d="M 58 192 C 58 156, 74 146, 100 146 C 126 146, 142 156, 142 192 Z" fill="#004d98"/>
        <rect x="74" y="148" width="14" height="44" fill="#a50044"/>
        <rect x="112" y="148" width="14" height="44" fill="#a50044"/>
        <path d="M 84 146 Q 100 158 116 146" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
        <text x="100" y="182" text-anchor="middle" fill="#fde047" font-family="Fredoka,sans-serif" font-size="18" font-weight="800">10</text>
      `;
    } else if (outfit === "spain_kit") {
      outfitSvg = `
        <path d="M 58 192 C 58 156, 74 146, 100 146 C 126 146, 142 156, 142 192 Z" fill="#c60b1e"/>
        <path d="M 84 146 Q 100 159 116 146" fill="none" stroke="#facc15" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="115" cy="166" r="7" fill="#facc15" stroke="#991b1b" stroke-width="1.5"/>
        <text x="84" y="182" text-anchor="middle" fill="#fde047" font-family="Fredoka,sans-serif" font-size="16" font-weight="800">10</text>
      `;
    } else if (outfit === "princess_dress") {
      outfitSvg = `
        <circle cx="62" cy="166" r="14" fill="#f472b6"/><circle cx="138" cy="166" r="14" fill="#f472b6"/>
        <path d="M 54 194 C 58 156, 74 146, 100 146 C 126 146, 142 156, 146 194 Z" fill="#ec4899"/>
        <path d="M 80 148 Q 100 162 120 148 L 114 194 L 86 194 Z" fill="#fbcfe8"/>
        <text x="100" y="178" text-anchor="middle" font-size="16">💖</text>
      `;
    } else if (outfit === "unicorn_hoodie") {
      outfitSvg = `
        <path d="M 56 192 C 56 156, 74 146, 100 146 C 126 146, 144 156, 144 192 Z" fill="#c084fc"/>
        <path d="M 70 176 Q 100 156 130 176" fill="none" stroke="#f472b6" stroke-width="5"/>
        <path d="M 74 181 Q 100 163 126 181" fill="none" stroke="#fde047" stroke-width="5"/>
        <path d="M 78 186 Q 100 170 122 186" fill="none" stroke="#38bdf8" stroke-width="5"/>
      `;
    } else if (outfit === "explorer_overalls") {
      outfitSvg = `
        <path d="M 58 192 C 58 156, 74 146, 100 146 C 126 146, 142 156, 142 192 Z" fill="#4ade80"/>
        <rect x="74" y="150" width="10" height="42" fill="#2563eb"/>
        <rect x="116" y="150" width="10" height="42" fill="#2563eb"/>
        <rect x="72" y="166" width="56" height="28" rx="4" fill="#2563eb"/>
        <circle cx="79" cy="171" r="3" fill="#facc15"/><circle cx="121" cy="171" r="3" fill="#facc15"/>
      `;
    } else if (outfit === "space_suit") {
      outfitSvg = `
        <path d="M 56 192 C 56 155, 74 145, 100 145 C 126 145, 144 155, 144 192 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3"/>
        <rect x="82" y="162" width="36" height="18" rx="5" fill="#1e1b4b"/>
        <circle cx="92" cy="171" r="3.5" fill="#ef4444"/><circle cx="101" cy="171" r="3.5" fill="#facc15"/><circle cx="110" cy="171" r="3.5" fill="#38bdf8"/>
      `;
    } else if (outfit === "pop_star") {
      outfitSvg = `
        <path d="M 58 192 C 58 156, 74 146, 100 146 C 126 146, 142 156, 142 192 Z" fill="#06b6d4"/>
        <path d="M 62 162 L 138 182" stroke="#fde047" stroke-width="5" opacity="0.9"/>
        <text x="100" y="180" text-anchor="middle" font-size="18">⭐</text>
      `;
    } else {
      // Camiseta Rosa clàssica
      outfitSvg = `
        <path d="M 58 192 C 58 156, 74 146, 100 146 C 126 146, 142 156, 142 192 Z" fill="#fb7185"/>
        <path d="M 85 146 Q 100 158 115 146" fill="none" stroke="#fff1f2" stroke-width="4" stroke-linecap="round"/>
        <text x="100" y="181" text-anchor="middle" font-size="16">⭐</text>
      `;
    }

    // Capa 3: Cara tendra, ULLS BLAUS brillants i somriure!
    const faceSvg = `
      <rect x="88" y="132" width="24" height="22" rx="10" fill="#ffdfc4"/>
      <circle cx="56" cy="100" r="9" fill="#ffdfc4"/><circle cx="144" cy="100" r="9" fill="#ffdfc4"/>
      <ellipse cx="100" cy="98" rx="44" ry="44" fill="#ffe4cc"/>
      <!-- Galtetes roses -->
      <ellipse cx="73" cy="111" rx="8" ry="5" fill="#fda4af" opacity="0.65"/>
      <ellipse cx="127" cy="111" rx="8" ry="5" fill="#fda4af" opacity="0.65"/>
      <!-- Celles -->
      <path d="M 72 80 Q 82 75 91 80" fill="none" stroke="${hc.dark}" stroke-width="3" stroke-linecap="round"/>
      <path d="M 109 80 Q 118 75 128 80" fill="none" stroke="${hc.dark}" stroke-width="3" stroke-linecap="round"/>
      <!-- ULLS BLAUS GRANS I BRILLANTS! -->
      <g>
        <ellipse cx="82" cy="96" rx="10" ry="11" fill="#ffffff"/>
        <circle cx="83" cy="97" r="7.5" fill="#2563eb"/>
        <circle cx="83" cy="98" r="5" fill="#38bdf8"/>
        <circle cx="83" cy="97" r="3.4" fill="#0f172a"/>
        <circle cx="86" cy="93.5" r="2.3" fill="#ffffff"/>
        <circle cx="80" cy="100.5" r="1.1" fill="#ffffff"/>
        <path d="M 71 91 Q 82 82 93 91" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M 71 91 L 67 87 M 75 87 L 72 83" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g>
        <ellipse cx="118" cy="96" rx="10" ry="11" fill="#ffffff"/>
        <circle cx="117" cy="97" r="7.5" fill="#2563eb"/>
        <circle cx="117" cy="98" r="5" fill="#38bdf8"/>
        <circle cx="117" cy="97" r="3.4" fill="#0f172a"/>
        <circle cx="120" cy="93.5" r="2.3" fill="#ffffff"/>
        <circle cx="114" cy="100.5" r="1.1" fill="#ffffff"/>
        <path d="M 107 91 Q 118 82 129 91" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M 129 91 L 133 87 M 125 87 L 128 83" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      </g>
      <!-- Nassuet i somriure feliç -->
      <path d="M 98 106 Q 100 109 102 106" fill="none" stroke="#d99b78" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 88 117 Q 100 129 112 117" fill="none" stroke="#be185d" stroke-width="3.2" stroke-linecap="round"/>
    `;

    // Capa 4: Rulls frontals i serrell rull súper bufó!
    const frontCurls = `
      <g fill="${hc.main}">
        <circle cx="70" cy="60" r="17"/>
        <circle cx="92" cy="54" r="18"/>
        <circle cx="114" cy="55" r="18"/>
        <circle cx="134" cy="63" r="16"/>
        <circle cx="56" cy="76" r="14"/>
        <circle cx="144" cy="76" r="14"/>
      </g>
      <g fill="none" stroke="${hc.hi}" stroke-width="3" stroke-linecap="round" opacity="0.72">
        <path d="M 78 50 Q 92 42 106 50"/>
        <path d="M 116 50 Q 128 52 134 62"/>
        <path d="M 62 62 Q 54 70 58 80"/>
      </g>
    `;

    // Capa 5: Ulleres i detalls de cara
    let glassSvg = "";
    if (glass === "heart_glasses") {
      glassSvg = `
        <g stroke="#ec4899" stroke-width="3.2" fill="rgba(244,114,182,0.22)">
          <path d="M 82 106 C 68 96, 68 83, 76 83 C 80 83, 82 87, 82 87 C 82 87, 84 83, 88 83 C 96 83, 96 96, 82 106 Z"/>
          <path d="M 118 106 C 104 96, 104 83, 112 83 C 116 83, 118 87, 118 87 C 118 87, 120 83, 124 83 C 132 83, 132 96, 118 106 Z"/>
          <line x1="94" y1="92" x2="106" y2="92"/>
        </g>
      `;
    } else if (glass === "star_shades") {
      glassSvg = `
        <g stroke="#facc15" stroke-width="3" fill="rgba(15,23,42,0.8)">
          <rect x="67" y="85" width="29" height="20" rx="8"/>
          <rect x="104" y="85" width="29" height="20" rx="8"/>
          <line x1="96" y1="93" x2="104" y2="93"/>
        </g>
        <text x="81" y="99" text-anchor="middle" font-size="10">⭐</text>
        <text x="118" y="99" text-anchor="middle" font-size="10">⭐</text>
      `;
    } else if (glass === "smart_glasses") {
      glassSvg = `
        <g stroke="#7c3aed" stroke-width="3.2" fill="rgba(255,255,255,0.18)">
          <circle cx="82" cy="96" r="13"/><circle cx="118" cy="96" r="13"/>
          <line x1="95" y1="96" x2="105" y2="96"/>
        </g>
      `;
    } else if (glass === "cheek_stars") {
      glassSvg = `<text x="68" y="114" font-size="12">✨</text><text x="122" y="114" font-size="12">✨</text>`;
    } else if (glass === "hair_butterfly") {
      glassSvg = `<text x="135" y="78" font-size="24">🦋</text>`;
    }

    // Capa 6: Complements de cabell / barrets!
    let headSvg = "";
    if (head === "pink_bow") {
      headSvg = `
        <g transform="translate(100,42)">
          <path d="M 0 0 C -18 -18, -32 4, -8 10 Z" fill="#ec4899" stroke="#be185d" stroke-width="2"/>
          <path d="M 0 0 C 18 -18, 32 4, 8 10 Z" fill="#ec4899" stroke="#be185d" stroke-width="2"/>
          <circle cx="0" cy="4" r="7" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
        </g>
      `;
    } else if (head === "gold_crown") {
      headSvg = `
        <path d="M 70 46 L 75 20 L 90 34 L 100 14 L 110 34 L 125 20 L 130 46 Z" fill="#facc15" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="100" cy="36" r="4" fill="#ec4899"/>
        <circle cx="84" cy="39" r="3" fill="#38bdf8"/><circle cx="116" cy="39" r="3" fill="#38bdf8"/>
      `;
    } else if (head === "flower_crown") {
      headSvg = `<text x="64" y="54" font-size="18">🌸</text><text x="90" y="46" font-size="20">🌼</text><text x="116" y="54" font-size="18">🌺</text>`;
    } else if (head === "unicorn_band") {
      headSvg = `
        <path d="M 60 56 Q 100 32 140 56" fill="none" stroke="#f472b6" stroke-width="6" stroke-linecap="round"/>
        <polygon points="100,8 91,42 109,42" fill="#fde047" stroke="#eab308" stroke-width="2"/>
        <polygon points="72,48 64,26 84,38" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
        <polygon points="128,48 136,26 116,38" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
      `;
    } else if (head === "barca_cap") {
      headSvg = `
        <path d="M 58 58 C 60 28, 140 28, 142 58 Z" fill="#004d98" stroke="#a50044" stroke-width="3"/>
        <path d="M 88 34 L 112 34 L 115 58 L 85 58 Z" fill="#a50044"/>
        <path d="M 52 58 Q 102 48 152 60 Q 102 68 52 58 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      `;
    } else if (head === "headphones") {
      headSvg = `
        <path d="M 52 95 C 50 32, 150 32, 148 95" fill="none" stroke="#ec4899" stroke-width="8" stroke-linecap="round"/>
        <rect x="40" y="84" width="16" height="28" rx="8" fill="#6366f1" stroke="#fff" stroke-width="2"/>
        <rect x="144" y="84" width="16" height="28" rx="8" fill="#6366f1" stroke="#fff" stroke-width="2"/>
      `;
    } else if (head === "wizard_hat") {
      headSvg = `
        <ellipse cx="100" cy="48" rx="52" ry="12" fill="#4c1d95" stroke="#facc15" stroke-width="2.5"/>
        <path d="M 68 48 L 104 6 L 132 48 Z" fill="#6d28d9" stroke="#facc15" stroke-width="2.5" stroke-linejoin="round"/>
        <text x="98" y="38" text-anchor="middle" font-size="14">⭐</text>
      `;
    }

    // Capa 7: Objecte / Amic a la mà
    const propMap = { ball: "⚽", wand: "🪄", ladybug: "🐞", mini_unicorn: "🦄", guitar: "🎸", trophy: "🏆", book: "📚" };
    const propSvg = propMap[prop]
      ? `<circle cx="164" cy="158" r="22" fill="rgba(255,255,255,0.9)" stroke="#f472b6" stroke-width="2.5"/><text x="164" y="167" text-anchor="middle" font-size="26">${propMap[prop]}</text>`
      : "";

    return `
      <svg class="${cls}" viewBox="0 0 200 200" role="img" aria-label="Avatar de Júlia">
        <defs>
          <radialGradient id="juliaBg" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#fff5f7"/>
            <stop offset="100%" stop-color="#e0f2fe"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="96" fill="url(#juliaBg)" stroke="#f472b6" stroke-width="5"/>
        ${backHair}
        ${outfitSvg}
        ${faceSvg}
        ${frontCurls}
        ${glassSvg}
        ${headSvg}
        ${propSvg}
      </svg>
    `;
  }

  // ---------------- PERSONALITZACIÓ VISUAL ARREU DE L'APP ----------------
  function applyVisualPersonalization(state) {
    document.body.dataset.theme = state.theme && state.theme !== "default" ? state.theme : "";

    const titleObj = (window.JULIA_MEGA_DATA.titles || []).find((t) => t.id === state.title) || { icon: "🧭", label: "Exploradora de 2n" };
    const advTitle = document.getElementById("adv-title");
    if (advTitle) advTitle.innerHTML = `L'Aventura de Júlia! 🗺️ <span class="title-badge-chip">${titleObj.icon} ${titleObj.label}</span>`;

    // Renderitzar l'avatar personalitzat de Júlia en tots els punts clau!
    const svgSmall = renderJuliaAvatarSVG(state, "julia-svg-avatar julia-svg-sm");
    const svgBig = renderJuliaAvatarSVG(state, "julia-svg-avatar julia-svg-lg");
    const hdr = document.getElementById("header-mascot");
    if (hdr) hdr.innerHTML = svgSmall;
    ["hero-mascot", "adv-mascot", "wardrobe-avatar-preview"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = svgBig;
    });

    // Badge de sobres pendents
    const badge = document.getElementById("tab-packs-badge");
    if (badge) {
      const p = (state.packs || 0) + (state.legendPacks || 0);
      badge.textContent = `${p} 🎁`;
      badge.classList.toggle("hidden", p <= 0);
    }
    const spinsEl = document.getElementById("wheel-spins-count");
    if (spinsEl) spinsEl.textContent = String(state.spins || 0);
  }

  // ---------------- EXPORTAR / IMPORTAR CÒPIA DE SEGURETAT ----------------
  function exportBackup() {
    const json = JSON.stringify(appHooks.getState(), null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `app-julia-copia-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importBackup() {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = "application/json";
    inp.addEventListener("change", () => {
      const file = inp.files && inp.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          // Acceptar tant còpia única com còpia antiga amb profiles[]
          let raw = parsed;
          if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length) {
            const j = parsed.profiles.find((p) => p.id === "julia" || /j[uú]lia/i.test(p.name)) || parsed.profiles[0];
            raw = j.state;
          }
          const restored = mergeMegaState(appHooks.getDefaultState(), raw);
          saveActiveState(restored);
          if (appHooks.onStateRestored) appHooks.onStateRestored(restored);
          alert("✅ Còpia de Júlia restaurada correctament!");
          document.getElementById("dialog-parent").close();
        } catch {
          alert("Error llegint el fitxer de còpia.");
        }
      };
      reader.readAsText(file);
    });
    inp.click();
  }

  // ---------------- ÀLBUM DE CROMOS DE FUTBOL (100 CROMOS · 1 CROMO PER SOBRE!) ----------------
  function buildFootballCardHTML(card, count, locked = false, extraStatusHtml = "") {
    if (locked) {
      return `
        <div class="fcard locked-card">
          <div class="fcard-top">
            <span class="fcard-rating">??</span>
            <span class="fcard-rarity-tag">${card.rarity}</span>
          </div>
          <div class="fcard-locked-sil">
            <span class="fcard-emoji">🔒</span>
            <span class="fcard-dorsal">#${card.dorsal}</span>
          </div>
          <div class="fcard-name">???</div>
          <div class="fcard-team">${card.teamLabel}</div>
          <div class="fcard-stats"><span>VEL ??</span><span>XUT ??</span><span>PAS ??</span></div>
        </div>
      `;
    }
    const rarityLabel = card.rarity === "historic" ? "👑 Històric"
      : card.rarity === "llegenda" ? "⭐ Crack"
      : card.rarity === "brillant" ? "✨ Brillant"
      : card.rarity === "or" ? "🥇 Or" : "⚽ 26/27";
    const shortPos = card.pos.split(" ")[0];
    return `
      <div class="fcard rarity-${card.rarity}" style="--c1:${card.colors[0]};--c2:${card.colors[1]}">
        <div class="fcard-top">
          <span class="fcard-rating">${card.rating}</span>
          <span class="fcard-rarity-tag">${rarityLabel}</span>
        </div>
        <div class="fcard-photo-frame">
          <img class="fcard-photo" src="${card.img}" alt="${card.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
          <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;font-size:3rem">${card.emoji}</div>
          <span class="fcard-dorsal-tag">#${card.dorsal}</span>
          <span class="fcard-pos-tag">${shortPos}</span>
        </div>
        <div class="fcard-name">${card.name}</div>
        <div class="fcard-team">${card.teamLabel}</div>
        <div class="fcard-stats">
          <span>VEL ${card.stats.vel}</span>
          <span>XUT ${card.stats.xut}</span>
          <span>PAS ${card.stats.pas}</span>
        </div>
        ${count > 1 ? `<span class="fcard-count-badge">×${count}</span>` : ""}
        ${extraStatusHtml}
      </div>
    `;
  }

  function renderAlbumView(state) {
    const cards = window.JULIA_MEGA_DATA.footballCards;
    const ownedMap = state.cards || {};
    const ownedCount = cards.filter((c) => ownedMap[c.id] > 0).length;

    document.getElementById("album-progress-text").textContent =
      `${ownedCount} / ${cards.length} cromos amb foto real · Cada sobre revela 1 cromo sorpresa!`;
    document.getElementById("album-packs-count").textContent = String(state.packs || 0);
    document.getElementById("btn-open-pack").disabled = (state.packs || 0) <= 0;
    const legCnt = document.getElementById("album-legend-packs-count");
    if (legCnt) legCnt.textContent = String(state.legendPacks || 0);
    const legBtn = document.getElementById("btn-open-legend-pack");
    if (legBtn) legBtn.disabled = (state.legendPacks || 0) <= 0;

    document.querySelectorAll("#album-filters .diff-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === currentAlbumFilter);
    });

    const filtered = cards.filter((c) => {
      if (currentAlbumFilter === "barca") return c.team === "barca" || c.team === "doble";
      if (currentAlbumFilter === "madrid") return c.team === "madrid" || c.id === "trent";
      if (currentAlbumFilter === "espanya") return c.team === "espanya" || c.team === "doble" || c.id === "carvajal" || c.id === "sancet" || c.id === "baena";
      if (currentAlbumFilter === "laliga") return c.team === "laliga" || c.id === "nico" || c.id === "unai" || c.id === "oyarzabal";
      if (currentAlbumFilter === "world") return c.team === "world";
      if (currentAlbumFilter === "historic") return c.team === "historic";
      if (currentAlbumFilter === "llegenda") return c.rarity === "llegenda" || c.rarity === "historic";
      if (currentAlbumFilter === "owned") return (ownedMap[c.id] || 0) > 0;
      return true;
    });

    const grid = document.getElementById("album-grid");
    grid.innerHTML = "";
    filtered.forEach((c) => {
      const cnt = ownedMap[c.id] || 0;
      const wrapper = document.createElement("div");
      wrapper.innerHTML = buildFootballCardHTML(c, cnt, cnt === 0);
      const cardEl = wrapper.firstElementChild;
      if (cnt > 0) cardEl.addEventListener("click", () => openCardDetail(c, cnt));
      grid.appendChild(cardEl);
    });
  }

  function openCardDetail(card, count) {
    const body = document.getElementById("card-detail-body");
    body.innerHTML = `
      <div style="max-width:230px;margin:0 auto 14px">${buildFootballCardHTML(card, count, false)}</div>
      <div style="font-weight:900;color:#004d98;font-size:1.05rem;margin-bottom:4px">${card.pos} · Dorsal #${card.dorsal}</div>
      <p style="font-weight:700;color:#334155;background:#f8fafc;border-radius:14px;padding:12px;margin:8px 0">${card.fact}</p>
      <div style="font-size:0.86rem;font-weight:800;color:#64748b">Tens ${count} ${count === 1 ? "exemplar" : "exemplars"} a l'àlbum!</div>
    `;
    document.getElementById("dialog-card-detail").showModal();
  }

  function openPackDialog(state, isLegend = false) {
    if (isLegend && (state.legendPacks || 0) <= 0) return;
    if (!isLegend && (state.packs || 0) <= 0) return;
    openingLegendMode = isLegend;
    document.getElementById("pack-closed-stage").classList.remove("hidden");
    document.getElementById("pack-opened-stage").classList.add("hidden");
    const env = document.getElementById("btn-rip-pack");
    env.classList.remove("ripping");
    env.classList.toggle("legend-pack", isLegend);
    document.getElementById("pack-dialog-title").textContent = isLegend
      ? "👑 Sobre Daurat: Llegenda Garantida!"
      : "⚽ Sobre Sorpresa: 1 Cromo de Futbol!";
    env.innerHTML = isLegend
      ? `<span style="font-size:3.4rem">👑</span><span style="font-size:1.2rem;font-weight:700;color:#fef08a">SOBRE LLEGENDA</span><span style="font-size:0.82rem;background:rgba(0,0,0,0.45);padding:4px 10px;border-radius:999px">1 Històric o Crack!</span><span style="font-size:0.85rem;margin-top:8px">👆 TOCA PER A OBRIR!</span>`
      : `<span style="font-size:3.4rem">⚽</span><span style="font-size:1.25rem;font-weight:700">SOBRE MÀGIC</span><span style="font-size:0.85rem;background:rgba(0,0,0,0.28);padding:4px 10px;border-radius:999px">1 Cromo Sorpresa</span><span style="font-size:0.85rem;margin-top:8px">👆 TOCA PER A OBRIR!</span>`;
    document.getElementById("dialog-pack").showModal();
  }

  // CADA SOBRE REVELA EXACTAMENT 1 SOL CROMO GRAN I ESPECTACULAR!
  function ripOpenPack() {
    const state = appHooks.getState();
    const isLegend = openingLegendMode;
    if (isLegend && (state.legendPacks || 0) <= 0) return;
    if (!isLegend && (state.packs || 0) <= 0) return;
    const env = document.getElementById("btn-rip-pack");
    if (env.classList.contains("ripping")) return;
    env.classList.add("ripping");
    appHooks.sfxPop(4);

    setTimeout(() => {
      if (isLegend) state.legendPacks = Math.max(0, (state.legendPacks || 0) - 1);
      else state.packs = Math.max(0, (state.packs || 0) - 1);

      const allCards = window.JULIA_MEGA_DATA.footballCards;
      const legendPool = allCards.filter((c) => c.team === "historic" || c.rarity === "llegenda");
      const basePool = isLegend ? legendPool : allCards;
      const unowned = basePool.filter((c) => !(state.cards[c.id] > 0));
      const pool = unowned.length > 0 && Math.random() < 0.82 ? unowned : basePool;
      const chosen = pool[Math.floor(Math.random() * pool.length)];

      const isNew = !(state.cards[chosen.id] > 0);
      state.cards[chosen.id] = (state.cards[chosen.id] || 0) + 1;
      const dupStars = isNew ? 0 : (isLegend ? 5 : 3);
      if (dupStars > 0) state.stars += dupStars;

      appHooks.checkBadges();
      appHooks.saveAndRefresh();
      appHooks.sfxFanfare();
      appHooks.launchConfetti(isLegend ? 120 : 85);

      const grid = document.getElementById("pack-reveal-grid");
      const stHtml = isNew
        ? `<span class="pack-card-status is-new">✨ NOU CROMO!</span>`
        : `<span class="pack-card-status is-dup">Repetit (+${dupStars} ⭐)</span>`;
      grid.innerHTML = `<div class="single-card-reveal">${buildFootballCardHTML(chosen, state.cards[chosen.id], false, stHtml)}<p class="single-card-fact">${chosen.fact}</p></div>`;

      document.getElementById("pack-result-msg").textContent = isNew
        ? `🎉 T'ha tocat ${chosen.name} (#${chosen.dorsal})!`
        : `T'ha eixit repetit ${chosen.name}, però guanyes +${dupStars} ⭐!`;

      const rem = isLegend ? (state.legendPacks || 0) : (state.packs || 0);
      const anotherBtn = document.getElementById("btn-open-another-pack");
      anotherBtn.classList.toggle("hidden", rem <= 0);
      anotherBtn.textContent = isLegend ? `👑 Obrir un altre Sobre Llegenda (${rem})` : `🎁 Obrir un altre sobre (${rem})`;

      document.getElementById("pack-closed-stage").classList.add("hidden");
      document.getElementById("pack-opened-stage").classList.remove("hidden");
      renderAlbumView(state);
    }, 460);
  }

  function buyPackWithStars(isLegend = false) {
    const state = appHooks.getState();
    const cost = isLegend ? 20 : 10;
    if (state.stars < cost) {
      appHooks.sfxWrong();
      alert(`Necessites ${cost} ⭐ per a comprar aquest sobre! Juga a l'Aventura per guanyar-ne!`);
      return;
    }
    state.stars -= cost;
    if (isLegend) state.legendPacks = (state.legendPacks || 0) + 1;
    else state.packs = (state.packs || 0) + 1;
    appHooks.saveAndRefresh();
    appHooks.sfxCorrect();
    renderAlbumView(state);
    openPackDialog(state, isLegend);
  }

  // ---------------- VESTIDOR DE JÚLIA (VESTITS, COMPLEMENTS, ULLERES, OBJECTES, TEMES, CONFETI) ----------------
  function countWardrobeUnlocked(state) {
    const M = window.JULIA_MEGA_DATA;
    const total = M.outfits.length + M.headwear.length + M.glasses.length + M.props.length;
    const owned = (state.ownedOutfits?.length || 1) + (state.ownedHeadwear?.length || 1) + (state.ownedGlasses?.length || 1) + (state.ownedProps?.length || 1);
    return { owned, total };
  }

  function unlockRandomWardrobeGift(state) {
    const M = window.JULIA_MEGA_DATA;
    const locked = [];
    M.outfits.forEach((x) => { if (!state.ownedOutfits.includes(x.id)) locked.push({ cat: "outfit", arr: "ownedOutfits", item: x }); });
    M.headwear.forEach((x) => { if (!state.ownedHeadwear.includes(x.id)) locked.push({ cat: "headwear", arr: "ownedHeadwear", item: x }); });
    M.glasses.forEach((x) => { if (!state.ownedGlasses.includes(x.id)) locked.push({ cat: "glasses", arr: "ownedGlasses", item: x }); });
    M.props.forEach((x) => { if (!state.ownedProps.includes(x.id)) locked.push({ cat: "prop", arr: "ownedProps", item: x }); });
    if (locked.length === 0) {
      state.stars += 15;
      return "Ja tens tot el vestidor! +15 ⭐ extra!";
    }
    const pick = locked[Math.floor(Math.random() * locked.length)];
    state[pick.arr].push(pick.item.id);
    state[pick.cat] = pick.item.id;
    return `${pick.item.icon} Has guanyat i estrenat: «${pick.item.name}»!`;
  }

  function renderWardrobeGrid(containerId, items, ownedKey, activeKey, state) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = "";
    items.forEach((it) => {
      const owned = (state[ownedKey] || []).includes(it.id);
      const equipped = state[activeKey] === it.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shop-item-card" + (owned ? " owned" : "") + (equipped ? " equipped" : "");
      btn.innerHTML = `
        <div style="font-size:2.3rem">${it.icon}</div>
        <div style="font-family:'Fredoka',sans-serif;font-weight:700">${it.name}</div>
        ${it.desc ? `<div style="font-size:0.74rem;font-weight:700;color:#64748b;line-height:1.25">${it.desc}</div>` : ""}
        <span class="shop-price-pill">${equipped ? "✅ Posat!" : owned ? "Posar a Júlia" : `🔒 ${it.price} ⭐`}</span>
      `;
      btn.addEventListener("click", () => {
        if (owned) {
          state[activeKey] = it.id;
          appHooks.sfxCorrect();
          appHooks.saveAndRefresh();
          renderShopView(state);
        } else if (state.stars >= it.price) {
          state.stars -= it.price;
          state[ownedKey].push(it.id);
          state[activeKey] = it.id;
          appHooks.sfxFanfare();
          appHooks.launchConfetti(70);
          appHooks.saveAndRefresh();
          renderShopView(state);
        } else {
          appHooks.sfxWrong();
          alert(`Et falten ${it.price - state.stars} ⭐ per a aconseguir «${it.name}»! Guanya estreles a l'Aventura!`);
        }
      });
      grid.appendChild(btn);
    });
  }

  function renderShopView(state) {
    const M = window.JULIA_MEGA_DATA;
    applyVisualPersonalization(state);

    const { owned, total } = countWardrobeUnlocked(state);
    const cntEl = document.getElementById("wardrobe-count-label");
    if (cntEl) cntEl.textContent = `👗 ${owned} / ${total} vestits i complements al teu armari · ⭐ ${state.stars} estreles disponibles`;

    // Selector ràpid de to de cabell rull (gratis!)
    const hairRow = document.getElementById("hair-color-picker");
    if (hairRow) {
      hairRow.innerHTML = "";
      M.hairColors.forEach((hc) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "hair-swatch" + (state.hairColor === hc.id ? " active" : "");
        b.style.background = hc.main;
        b.title = `Monyo ${hc.name}`;
        b.setAttribute("aria-label", `To de cabell ${hc.name}`);
        b.addEventListener("click", () => {
          state.hairColor = hc.id;
          appHooks.sfxPop(3);
          appHooks.saveAndRefresh();
          renderShopView(state);
        });
        hairRow.appendChild(b);
      });
    }

    renderWardrobeGrid("shop-outfits-grid", M.outfits, "ownedOutfits", "outfit", state);
    renderWardrobeGrid("shop-headwear-grid", M.headwear, "ownedHeadwear", "headwear", state);
    renderWardrobeGrid("shop-glasses-grid", M.glasses, "ownedGlasses", "glasses", state);
    renderWardrobeGrid("shop-props-grid", M.props, "ownedProps", "prop", state);

    // Temes de color
    const themesGrid = document.getElementById("shop-themes-grid");
    if (themesGrid) {
      themesGrid.innerHTML = "";
      M.themes.forEach((th) => {
        const ownedTh = (state.ownedThemes || ["default"]).includes(th.id);
        const equipped = (state.theme || "default") === th.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "shop-item-card" + (ownedTh ? " owned" : "") + (equipped ? " equipped" : "");
        btn.innerHTML = `
          <div class="theme-swatch" style="background:${th.preview}">${th.icon}</div>
          <div style="font-family:'Fredoka',sans-serif;font-weight:700">${th.name}</div>
          <span class="shop-price-pill">${equipped ? "✅ Posat!" : ownedTh ? "Posar tema" : `🔒 ${th.price} ⭐`}</span>
        `;
        btn.addEventListener("click", () => {
          if (ownedTh) {
            state.theme = th.id; appHooks.sfxCorrect(); appHooks.saveAndRefresh(); renderShopView(state);
          } else if (state.stars >= th.price) {
            state.stars -= th.price; state.ownedThemes.push(th.id); state.theme = th.id;
            appHooks.sfxFanfare(); appHooks.launchConfetti(60); appHooks.saveAndRefresh(); renderShopView(state);
          } else { appHooks.sfxWrong(); alert(`Et falten ${th.price - state.stars} ⭐ per al tema «${th.name}»!`); }
        });
        themesGrid.appendChild(btn);
      });
    }

    // Títols d'Honor
    const titlesGrid = document.getElementById("shop-titles-grid");
    if (titlesGrid) {
      titlesGrid.innerHTML = "";
      M.titles.forEach((t) => {
        const ownedT = (state.ownedTitles || ["explorer"]).includes(t.id);
        const equipped = (state.title || "explorer") === t.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "shop-item-card" + (ownedT ? " owned" : "") + (equipped ? " equipped" : "");
        btn.innerHTML = `
          <div style="font-size:2.1rem">${t.icon}</div>
          <div style="font-family:'Fredoka',sans-serif;font-weight:700">${t.label}</div>
          <span class="shop-price-pill">${equipped ? "✅ Posat!" : ownedT ? "Posar títol" : `🔒 ${t.price} ⭐`}</span>
        `;
        btn.addEventListener("click", () => {
          if (ownedT) {
            state.title = t.id; appHooks.sfxCorrect(); appHooks.saveAndRefresh(); renderShopView(state);
          } else if (state.stars >= t.price) {
            state.stars -= t.price; state.ownedTitles.push(t.id); state.title = t.id;
            appHooks.sfxFanfare(); appHooks.launchConfetti(60); appHooks.saveAndRefresh(); renderShopView(state);
          } else { appHooks.sfxWrong(); alert(`Et falten ${t.price - state.stars} ⭐ per al títol «${t.label}»!`); }
        });
        titlesGrid.appendChild(btn);
      });
    }

    // Confeti especial
    const confGrid = document.getElementById("shop-confetti-grid");
    if (confGrid) {
      confGrid.innerHTML = "";
      M.confettiStyles.forEach((cf) => {
        const ownedC = (state.ownedConfetti || ["classic"]).includes(cf.id);
        const equipped = (state.confettiStyle || "classic") === cf.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "shop-item-card" + (ownedC ? " owned" : "") + (equipped ? " equipped" : "");
        btn.innerHTML = `
          <div style="font-size:2.2rem">${cf.icon}</div>
          <div style="font-family:'Fredoka',sans-serif;font-weight:700">${cf.name}</div>
          <span class="shop-price-pill">${equipped ? "✅ Actiu!" : ownedC ? "Activar" : `🔒 ${cf.price} ⭐`}</span>
        `;
        btn.addEventListener("click", () => {
          if (ownedC) {
            state.confettiStyle = cf.id; appHooks.sfxCorrect(); appHooks.saveAndRefresh(); renderShopView(state); appHooks.launchConfetti(50);
          } else if (state.stars >= cf.price) {
            state.stars -= cf.price; state.ownedConfetti.push(cf.id); state.confettiStyle = cf.id;
            appHooks.sfxFanfare(); appHooks.saveAndRefresh(); renderShopView(state); appHooks.launchConfetti(90);
          } else { appHooks.sfxWrong(); alert(`Et falten ${cf.price - state.stars} ⭐ per a «${cf.name}»!`); }
        });
        confGrid.appendChild(btn);
      });
    }
  }

  function getConfettiEmojis(state) {
    const cf = (window.JULIA_MEGA_DATA.confettiStyles || []).find((x) => x.id === state.confettiStyle);
    return cf ? cf.emojis : null;
  }

  // ---------------- RULETA MÀGICA DE PREMIS ----------------
  function drawWheelSVG() {
    const svg = document.getElementById("wheel-svg");
    const prizes = window.JULIA_MEGA_DATA.wheelPrizes;
    const n = prizes.length;
    const cx = 130, cy = 130, r = 122;
    let html = "";
    prizes.forEach((p, i) => {
      const a1 = (i * 2 * Math.PI) / n - Math.PI / 2;
      const a2 = ((i + 1) * 2 * Math.PI) / n - Math.PI / 2;
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      html += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${p.color}" stroke="#ffffff" stroke-width="3"/>`;
      const midDeg = ((i + 0.5) * 360) / n - 90;
      html += `<text x="${cx}" y="${cy}" transform="rotate(${midDeg} ${cx} ${cy}) translate(72 5)" text-anchor="middle" fill="#ffffff" font-family="Fredoka,sans-serif" font-size="13" font-weight="700">${p.short}</text>`;
    });
    html += `<circle cx="${cx}" cy="${cy}" r="24" fill="#ffffff" stroke="#fde047" stroke-width="5"/><text x="${cx}" y="${cy + 7}" text-anchor="middle" font-size="20">⭐</text>`;
    svg.innerHTML = html;
  }

  function openWheelDialog() {
    const state = appHooks.getState();
    drawWheelSVG();
    const spins = state.spins || 0;
    document.getElementById("wheel-intro-text").textContent = spins > 0
      ? `Tens ${spins} ${spins === 1 ? "tirada disponible" : "tirades disponibles"}! Guanya més tirades vencent Castells o completant la Missió del Dia!`
      : "No tens tirades ara mateix! Venç un Castell del Mapa o completa la Missió del Dia per a guanyar-ne!";
    document.getElementById("wheel-prize-msg").textContent = "";
    const btn = document.getElementById("btn-spin-wheel");
    btn.disabled = spins <= 0 || wheelSpinning;
    btn.textContent = spins > 0 ? `🎰 GIRAR LA RULETA! (${spins})` : "🔒 Sense tirades";
    document.getElementById("dialog-wheel").showModal();
  }

  function spinWheel() {
    const state = appHooks.getState();
    if (wheelSpinning || (state.spins || 0) <= 0) return;
    wheelSpinning = true;
    state.spins = Math.max(0, (state.spins || 0) - 1);
    appHooks.saveAndRefresh();

    const prizes = window.JULIA_MEGA_DATA.wheelPrizes;
    const winIdx = Math.floor(Math.random() * prizes.length);
    const sliceDeg = 360 / prizes.length;
    const targetSectorAngle = 360 - (winIdx * sliceDeg + sliceDeg / 2);
    const currentMod = wheelAngle % 360;
    const delta = 360 * 5 + ((targetSectorAngle - currentMod + 360) % 360);
    wheelAngle += delta;

    const svg = document.getElementById("wheel-svg");
    svg.style.transform = `rotate(${wheelAngle}deg)`;
    document.getElementById("btn-spin-wheel").disabled = true;
    document.getElementById("wheel-prize-msg").textContent = "Girant... 🥁🥁🥁";
    appHooks.sfxPop(2);

    setTimeout(() => {
      const prize = prizes[winIdx];
      let msg = `🎉 PREMI: ${prize.label}!`;
      if (prize.type === "stars") state.stars += prize.amount;
      else if (prize.type === "packs") state.packs = (state.packs || 0) + prize.amount;
      else if (prize.type === "legendPacks") state.legendPacks = (state.legendPacks || 0) + prize.amount;
      else if (prize.type === "wardrobe") msg = `🎉 ${unlockRandomWardrobeGift(state)}`;

      appHooks.checkBadges();
      appHooks.saveAndRefresh();
      appHooks.sfxFanfare();
      appHooks.launchConfetti(100);

      document.getElementById("wheel-prize-msg").textContent = msg;
      wheelSpinning = false;
      const left = state.spins || 0;
      const btn = document.getElementById("btn-spin-wheel");
      btn.disabled = left <= 0;
      btn.textContent = left > 0 ? `🎰 GIRAR UNA ALTRA! (${left})` : "🔒 Sense tirades";
      document.getElementById("wheel-intro-text").textContent = left > 0
        ? `Encara et queden ${left} tirades!`
        : "Genial! Guanya més tirades superant Castells o la Missió del Dia!";
    }, 3900);
  }

  // ---------------- BOSS BATTLES ALS CASTELLS ----------------
  function initBoss(levelObj) {
    const hud = document.getElementById("boss-hud");
    if (!levelObj || !levelObj.castle) { activeBoss = null; hud.classList.add("hidden"); return; }
    const def = window.JULIA_MEGA_DATA.bosses[levelObj.id];
    if (!def) { activeBoss = null; hud.classList.add("hidden"); return; }
    activeBoss = { ...def, maxHp: def.hp, currentHp: def.hp };
    hud.classList.remove("hidden");
    document.getElementById("boss-avatar").textContent = activeBoss.emoji;
    document.getElementById("boss-name").textContent = `👾 JEFE FINAL: ${activeBoss.name}`;
    document.getElementById("boss-hearts").textContent = "❤️".repeat(activeBoss.currentHp);
    document.getElementById("boss-speech").textContent = activeBoss.intro;
  }

  function onBossHit(isCorrect) {
    if (!activeBoss) return;
    const av = document.getElementById("boss-avatar");
    if (isCorrect) {
      activeBoss.currentHp = Math.max(0, activeBoss.currentHp - 1);
      av.classList.remove("hit"); void av.offsetWidth; av.classList.add("hit");
      document.getElementById("boss-hearts").textContent =
        "❤️".repeat(activeBoss.currentHp) + "🖤".repeat(activeBoss.maxHp - activeBoss.currentHp);
      document.getElementById("boss-speech").textContent =
        activeBoss.currentHp === 0 ? activeBoss.defeat : activeBoss.hit;
    } else {
      document.getElementById("boss-speech").textContent = "Hahaha! Quasi! Prova la següent i m'encertaràs!";
    }
  }

  function hideBoss() {
    activeBoss = null;
    const hud = document.getElementById("boss-hud");
    if (hud) hud.classList.add("hidden");
  }

  // ---------------- PIZZES FRACCIONS, DICTAT, CONTES I PIXEL ART ----------------
  function buildPizzaSVG(slices, eaten) {
    let paths = "";
    const cx = 100, cy = 100, r = 82;
    for (let i = 0; i < slices; i++) {
      const a1 = (i * 2 * Math.PI) / slices - Math.PI / 2;
      const a2 = ((i + 1) * 2 * Math.PI) / slices - Math.PI / 2;
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      const large = (a2 - a1) > Math.PI ? 1 : 0;
      const isEaten = i < eaten;
      paths += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${isEaten ? "#fbbf24" : "#f1f5f9"}" stroke="${isEaten ? "#d97706" : "#94a3b8"}" stroke-width="3.5" ${isEaten ? "" : 'stroke-dasharray="5 4"'}/>`;
      if (isEaten) {
        const am = (a1 + a2) / 2;
        paths += `<circle cx="${(cx + 48 * Math.cos(am)).toFixed(1)}" cy="${(cy + 48 * Math.sin(am)).toFixed(1)}" r="9" fill="#dc2626"/>`;
      }
    }
    return `<svg class="pizza-svg" viewBox="0 0 200 200" role="img" aria-label="Pizza dividida en ${slices} parts amb ${eaten} pintades"><circle cx="100" cy="100" r="92" fill="#f59e0b" stroke="#b45309" stroke-width="5"/>${paths}</svg>`;
  }

  function buildPizzaQuestions(count, shuffleFn) {
    return shuffleFn(window.JULIA_MEGA_DATA.pizzaFractions).slice(0, count).map((it) => ({
      kicker: "Pizzes i Fraccions 🍕",
      visualHtml: buildPizzaSVG(it.slices, it.eaten),
      prompt: "Quina part de la pizza té formatge i pepperoni?",
      inputMode: "options", opts: shuffleFn(it.opts), ans: it.label,
      hint: `Compta tots els trossos (${it.slices}) i quants estan pintats (${it.eaten})!`,
      exp: it.exp
    }));
  }

  function buildDictationQuestions(count, shuffleFn) {
    return shuffleFn(window.JULIA_MEGA_DATA.dictationBank).slice(0, count).map((it) => ({
      kicker: `Dictat Parlat · ${it.lang} 🗣️`,
      visualHtml: `<div class="big-emoji">${it.emoji}</div>`,
      prompt: `Escolta la paraula i escriu-la bé (${it.lang}):`,
      speakText: it.word, speakLang: it.speechLang, speakLabel: `Escolta (${it.lang}) 🔊`,
      allowSlowSpeech: true, inputMode: "text", ans: it.word, hint: it.hint,
      exp: `S'escriu «${it.word}»!`
    }));
  }

  function buildMiniStoriesQuestions(count, shuffleFn) {
    return shuffleFn(window.JULIA_MEGA_DATA.miniStories).slice(0, count).map((it) => ({
      kicker: "Contes Curts de Júlia 🌟",
      visualHtml: `<div class="big-emoji">${it.emoji}</div><div class="story-box">${it.story}</div>`,
      prompt: it.q, inputMode: "options", opts: shuffleFn(it.opts), ans: it.ans,
      hint: "Llig amb calma una altra vegada el conte!", exp: it.exp
    }));
  }

  function startPixelArtGame(callbacks) {
    const arts = window.JULIA_MEGA_DATA.pixelArts;
    let currentArt = arts[Math.floor(Math.random() * arts.length)];
    let revealed = new Set();
    const totalCells = 36;
    let currentCalc = null;

    function pickCalc() {
      const lvl = appHooks.getState().level;
      let a, b, op, ans;
      const r = Math.random();
      if (r < 0.45) {
        op = "+";
        a = lvl === "easy" ? 2 + Math.floor(Math.random() * 14) : 12 + Math.floor(Math.random() * 38);
        b = lvl === "easy" ? 2 + Math.floor(Math.random() * 12) : 6 + Math.floor(Math.random() * 28);
        ans = a + b;
      } else if (r < 0.8) {
        op = "−";
        a = lvl === "easy" ? 10 + Math.floor(Math.random() * 15) : 25 + Math.floor(Math.random() * 45);
        b = 2 + Math.floor(Math.random() * (a - 2));
        ans = a - b;
      } else {
        op = "×";
        const pool = lvl === "easy" ? [2, 3, 5] : [2, 3, 4, 5, 6, 10];
        a = pool[Math.floor(Math.random() * pool.length)];
        b = 2 + Math.floor(Math.random() * 8);
        ans = a * b;
      }
      const set = new Set([ans]);
      while (set.size < 4) {
        const cand = ans + [-4, -2, -1, 1, 2, 3, 5][Math.floor(Math.random() * 7)];
        if (cand >= 0) set.add(cand);
      }
      return { text: `${a} ${op} ${b} = ?`, ans, opts: [...set].sort(() => Math.random() - 0.5) };
    }

    function renderPixelStage() {
      callbacks.resetPlayStage();
      const pct = Math.round((revealed.size / totalCells) * 100);
      document.getElementById("round-counter").textContent = `${revealed.size} / ${totalCells} píxels`;
      document.getElementById("round-progress-fill").style.width = `${pct}%`;
      document.getElementById("question-kicker").textContent = "🎨 Pixel Art Màgic per Càlculs!";
      document.getElementById("question-prompt").textContent =
        revealed.size >= totalCells ? `🎉 Has descobert: ${currentArt.title}!` : "Resol l'operació per a pintar 6 píxels secrets!";

      const stage = document.getElementById("interactive-stage");
      stage.classList.remove("hidden");
      const pickerHtml = arts.map((a) =>
        `<button type="button" class="diff-pill ${a.id === currentArt.id ? "active" : ""}" data-art="${a.id}">${a.title.split(" ").pop()}</button>`
      ).join("");

      let cellsHtml = "";
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          const idx = r * 6 + c;
          const color = currentArt.palette[currentArt.grid[r][c]] || "#f8fafc";
          const isRev = revealed.has(idx);
          cellsHtml += `<div class="pixel-cell ${isRev ? "revealed" : ""}" style="${isRev ? `background:${color}` : ""}">${isRev ? "" : "?"}</div>`;
        }
      }
      stage.innerHTML = `<div class="pixel-art-wrap"><div class="pixel-picker-row">${pickerHtml}</div><div class="pixel-canvas">${cellsHtml}</div>${revealed.size < totalCells ? `<div class="math-equation" id="pixel-eq"></div>` : ""}</div>`;
      stage.querySelectorAll("[data-art]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentArt = arts.find((x) => x.id === btn.dataset.art) || arts[0];
          revealed = new Set();
          renderPixelStage();
        });
      });

      if (revealed.size >= totalCells) {
        appHooks.sfxFanfare(); appHooks.launchConfetti(80);
        callbacks.finishPixelArt(currentArt.title);
        return;
      }

      currentCalc = pickCalc();
      document.getElementById("pixel-eq").textContent = currentCalc.text;
      const optGrid = document.getElementById("options-grid");
      optGrid.classList.remove("hidden"); optGrid.innerHTML = "";
      currentCalc.opts.forEach((val) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "option-btn"; b.textContent = String(val);
        b.addEventListener("click", () => {
          if (val === currentCalc.ans) {
            callbacks.onPixelHit();
            const hidden = [];
            for (let i = 0; i < totalCells; i++) if (!revealed.has(i)) hidden.push(i);
            hidden.sort(() => Math.random() - 0.5).slice(0, 6).forEach((idx) => revealed.add(idx));
            renderPixelStage();
          } else { appHooks.sfxWrong(); b.classList.add("is-wrong"); b.disabled = true; }
        });
        optGrid.appendChild(b);
      });
    }
    renderPixelStage();
  }

  // ---------------- DIPLOMA OFICIAL IMPRIMIBLE DE JÚLIA ----------------
  function openDiplomaDialog(state) {
    const totalCards = window.JULIA_MEGA_DATA.footballCards.length;
    const validIds = new Set(window.JULIA_MEGA_DATA.footballCards.map((c) => c.id));
    const cardsCount = Object.keys(state.cards || {}).filter((id) => validIds.has(id)).length;
    const lvlsCount = Object.keys(state.adventureStars || {}).length;
    const { owned: wardOwned, total: wardTotal } = countWardrobeUnlocked(state);
    const badgesIcons = window.JULIA_DATA.badges
      .filter((b) => state.unlockedBadges.includes(b.id))
      .map((b) => b.icon).slice(0, 14).join(" ");
    const dateStr = new Date().toLocaleDateString("ca-ES", { day: "numeric", month: "long", year: "numeric" });

    const totalLevels = window.JULIA_DATA.adventureKingdoms.flatMap((k) => k.levels).length;
    document.getElementById("diploma-sheet").innerHTML = `
      <div class="diploma-crown">👑🏅</div>
      <div style="font-weight:900;letter-spacing:0.12em;color:#ca8a04;font-size:0.85rem">DIPLOMA OFICIAL · 2N DE PRIMÀRIA</div>
      <h2 class="diploma-title">Certificat de Super Campiona!</h2>
      <div style="width:110px;height:110px;margin:8px auto">${renderJuliaAvatarSVG(state, "julia-svg-avatar julia-svg-lg")}</div>
      <div class="diploma-recipient">Júlia</div>
      <p style="font-weight:700;color:#475569;max-width:460px;margin:0 auto">
        Pel seu esforç, alegria i superpoders en Matemàtiques, Rellotge, Valencià, Castellà, Anglés, Medi, Música i Lògica!
      </p>
      <div class="diploma-stats-grid">
        <div class="diploma-stat">⭐ ${state.stars} Estreles</div>
        <div class="diploma-stat">🗺️ ${lvlsCount} / ${totalLevels} Nivells</div>
        <div class="diploma-stat">⚽ ${cardsCount} / ${totalCards} Cromos</div>
      </div>
      <div style="font-weight:800;color:#be185d;font-size:0.88rem">👗 ${wardOwned} / ${wardTotal} vestits i complements</div>
      <div class="diploma-badges-row">${badgesIcons || "🌟"}</div>
      <div style="margin-top:14px;font-weight:800;font-size:0.85rem;color:#64748b">
        Signat amb molt d'orgull · ${dateStr}
      </div>
    `;
    document.getElementById("dialog-parent").close();
    document.getElementById("dialog-diploma").showModal();
  }

  // ---------------- EVENTS MEGA ----------------
  function bindEvents(hooks) {
    appHooks = hooks;

    document.getElementById("btn-open-pack").addEventListener("click", () => openPackDialog(appHooks.getState(), false));
    document.getElementById("btn-open-legend-pack").addEventListener("click", () => openPackDialog(appHooks.getState(), true));
    document.getElementById("btn-buy-pack").addEventListener("click", () => buyPackWithStars(false));
    document.getElementById("btn-buy-legend-pack").addEventListener("click", () => buyPackWithStars(true));
    document.getElementById("btn-rip-pack").addEventListener("click", ripOpenPack);
    document.getElementById("btn-open-another-pack").addEventListener("click", () => openPackDialog(appHooks.getState(), openingLegendMode));

    document.getElementById("btn-open-wheel").addEventListener("click", openWheelDialog);
    document.getElementById("btn-spin-wheel").addEventListener("click", spinWheel);

    document.querySelectorAll("#album-filters .diff-pill").forEach((b) => {
      b.addEventListener("click", () => {
        currentAlbumFilter = b.dataset.filter;
        renderAlbumView(appHooks.getState());
      });
    });

    document.getElementById("btn-open-diploma").addEventListener("click", () => openDiplomaDialog(appHooks.getState()));
    document.getElementById("btn-print-diploma").addEventListener("click", () => window.print());
    document.getElementById("btn-export-backup").addEventListener("click", exportBackup);
    document.getElementById("btn-import-backup").addEventListener("click", importBackup);

    document.getElementById("btn-summary-open-pack").addEventListener("click", () => {
      const st = appHooks.getState();
      appHooks.showView("album");
      openPackDialog(st, (st.legendPacks || 0) > 0 && (st.packs || 0) === 0);
    });
  }

  window.JULIA_MEGA = {
    loadActiveState,
    saveActiveState,
    resetActiveState,
    renderJuliaAvatarSVG,
    applyVisualPersonalization,
    getConfettiEmojis,
    unlockRandomWardrobeGift,
    countWardrobeUnlocked,
    renderAlbumView,
    renderShopView,
    openPackDialog,
    openWheelDialog,
    initBoss,
    onBossHit,
    hideBoss,
    buildPizzaQuestions,
    buildDictationQuestions,
    buildMiniStoriesQuestions,
    startPixelArtGame,
    bindEvents
  };
})();
