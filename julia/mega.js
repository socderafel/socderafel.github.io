/* =========================================================
   APP DE JÚLIA — MOTOR MEGA (Multiusuari, Cromos Barça & La Roja,
   Sobres Sorpresa, Botiga, Mascota, Boss Battles, Pixel Art,
   Pizzes Fraccions, Dictat Parlat i Diploma Imprimible!)
   ========================================================= */
(() => {
  "use strict";

  const PROFILES_KEY = "julia_profiles_store_v1";
  const LEGACY_KEY = "julia_app_progress_v1";

  const MEGA_DEFAULTS = {
    packs: 2, // 2 sobres normals de benvinguda!
    legendPacks: 1, // 1 sobre daurat de llegenda de benvinguda!
    spins: 1, // 1 tirada gratis a la Ruleta Màgica!
    cards: {}, // { cardId: count }
    theme: "default",
    ownedThemes: ["default"],
    hat: "none",
    ownedHats: ["none"],
    title: "explorer",
    ownedTitles: ["explorer"],
    confettiStyle: "classic",
    ownedConfetti: ["classic"],
    petXp: 0
  };

  let store = null;
  let appHooks = null;
  let currentAlbumFilter = "all";
  let activeBoss = null;
  let openingLegendMode = false;
  let wheelAngle = 0;
  let wheelSpinning = false;
  let currentLbSort = "points";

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
    // Netejar cromos antics fora de temporada 26/27 i compensar amb +1 sobre!
    const validCardIds = new Set((window.JULIA_MEGA_DATA.footballCards || []).map((c) => c.id));
    let cleanedOld = 0;
    Object.keys(merged.cards).forEach((cid) => {
      if (!validCardIds.has(cid)) { delete merged.cards[cid]; cleanedOld++; }
    });
    if (cleanedOld > 0) merged.packs = (merged.packs || 0) + 1;
    merged.ownedThemes = Array.isArray(rawState?.ownedThemes) && rawState.ownedThemes.length ? [...new Set(["default", ...rawState.ownedThemes])] : ["default"];
    merged.ownedHats = Array.isArray(rawState?.ownedHats) && rawState.ownedHats.length ? [...new Set(["none", ...rawState.ownedHats])] : ["none"];
    merged.ownedTitles = Array.isArray(rawState?.ownedTitles) && rawState.ownedTitles.length ? [...new Set(["explorer", ...rawState.ownedTitles])] : ["explorer"];
    merged.ownedConfetti = Array.isArray(rawState?.ownedConfetti) && rawState.ownedConfetti.length ? [...new Set(["classic", ...rawState.ownedConfetti])] : ["classic"];
    if (typeof merged.packs !== "number" || Number.isNaN(merged.packs)) merged.packs = 2;
    if (typeof merged.legendPacks !== "number" || Number.isNaN(merged.legendPacks)) merged.legendPacks = 1;
    if (typeof merged.spins !== "number" || Number.isNaN(merged.spins)) merged.spins = 1;
    if (typeof merged.petXp !== "number" || Number.isNaN(merged.petXp)) merged.petXp = 0;
    return merged;
  }

  // ---------------- GESTOR MULTIUSUARI ----------------
  function initStore(baseDefaults) {
    if (store) return store;
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          parsed.profiles.forEach((p) => { p.state = mergeMegaState(baseDefaults, p.state); });
          if (!parsed.profiles.some((p) => p.id === parsed.activeId)) {
            parsed.activeId = parsed.profiles[0].id;
          }
          store = parsed;
          persistStore();
          return store;
        }
      }
    } catch { /* fallback */ }

    // Migrar dades anteriors de Júlia si existeixen
    let legacyState = null;
    try {
      const oldRaw = localStorage.getItem(LEGACY_KEY);
      if (oldRaw) legacyState = JSON.parse(oldRaw);
    } catch { /* ignore */ }

    store = {
      activeId: "julia",
      profiles: [
        {
          id: "julia",
          name: "Júlia",
          avatar: "🐞",
          color: "#ec4899",
          createdAt: new Date().toISOString().slice(0, 10),
          state: mergeMegaState(baseDefaults, legacyState)
        }
      ]
    };
    persistStore();
    return store;
  }

  function persistStore() {
    try { localStorage.setItem(PROFILES_KEY, JSON.stringify(store)); } catch { /* ignore */ }
  }

  function getActiveProfile() {
    if (!store) return null;
    return store.profiles.find((p) => p.id === store.activeId) || store.profiles[0];
  }

  function loadActiveState(baseDefaults) {
    initStore(baseDefaults);
    const prof = getActiveProfile();
    prof.state = mergeMegaState(baseDefaults, prof.state);
    return prof.state;
  }

  function saveActiveState(state) {
    const prof = getActiveProfile();
    if (!prof) return;
    prof.state = state;
    prof.avatar = state.mascot || prof.avatar;
    persistStore();
  }

  function resetActiveState(baseDefaults) {
    const prof = getActiveProfile();
    if (!prof) return mergeMegaState(baseDefaults, null);
    prof.state = mergeMegaState(baseDefaults, null);
    prof.state.mascot = prof.avatar || "🐞";
    persistStore();
    return prof.state;
  }

  // ---------------- PERSONALITZACIÓ VISUAL (NOM, TEMA, BARRET) ----------------
  function applyVisualPersonalization(state) {
    const prof = getActiveProfile();
    const playerName = prof ? prof.name : "Júlia";

    // Tema visual de l'app
    document.body.dataset.theme = state.theme && state.theme !== "default" ? state.theme : "";

    // Nom del jugador arreu de la interfície
    const pillName = document.getElementById("profile-pill-name");
    const pillAv = document.getElementById("profile-pill-avatar");
    if (pillName) pillName.textContent = playerName;
    if (pillAv) pillAv.textContent = state.mascot || (prof && prof.avatar) || "🐞";

    const titleObj = (window.JULIA_MEGA_DATA.titles || []).find((t) => t.id === state.title) || { icon: "🧭", label: "Exploradora de 2n" };
    const advTitle = document.getElementById("adv-title");
    if (advTitle) advTitle.innerHTML = `L'Aventura de ${playerName}! 🗺️ <span class="title-badge-chip">${titleObj.icon} ${titleObj.label}</span>`;
    const homeGreet = document.getElementById("home-greeting");
    if (homeGreet) homeGreet.textContent = `Hola, ${playerName}! Què practiquem hui?`;
    const parentTitle = document.getElementById("parent-dialog-title");
    if (parentTitle) parentTitle.textContent = `⚙️ Racó del Papà · Progrés de ${playerName}`;

    // Barret damunt de la mascota
    const hatObj = (window.JULIA_MEGA_DATA.hats || []).find((h) => h.id === state.hat);
    const hatEmoji = hatObj ? hatObj.emoji : "";
    ["header-mascot", "hero-mascot", "adv-mascot", "pet-house-avatar"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = hatEmoji
        ? `<span class="mascot-wear">${state.mascot}<span class="mascot-hat-overlay">${hatEmoji}</span></span>`
        : state.mascot;
    });

    // Badge de sobres pendents (normals + llegenda) a la pestanya de Cromos
    const badge = document.getElementById("tab-packs-badge");
    if (badge) {
      const p = (state.packs || 0) + (state.legendPacks || 0);
      badge.textContent = `${p} 🎁`;
      badge.classList.toggle("hidden", p <= 0);
    }
    const spinsEl = document.getElementById("wheel-spins-count");
    if (spinsEl) spinsEl.textContent = String(state.spins || 0);
  }

  // ---------------- MODAL SELECTOR D'USUARIS + RÀNQUING FAMILIAR ----------------
  function openProfilesDialog() {
    renderProfilesDialog();
    document.getElementById("dialog-profiles").showModal();
  }

  function renderProfilesDialog() {
    const grid = document.getElementById("profiles-grid");
    grid.innerHTML = "";
    const active = getActiveProfile();

    store.profiles.forEach((p) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "profile-card" + (p.id === active.id ? " active-profile" : "");
      card.style.setProperty("--p-color", p.color || "#ec4899");
      const totalCards = window.JULIA_MEGA_DATA.footballCards.length;
      const validIds = new Set(window.JULIA_MEGA_DATA.footballCards.map((c) => c.id));
      const cardCount = Object.keys(p.state.cards || {}).filter((id) => validIds.has(id)).length;
      const lvlCount = Object.keys(p.state.adventureStars || {}).length;
      card.innerHTML = `
        <div class="profile-avatar-circle">${p.state.mascot || p.avatar || "🐞"}</div>
        <div class="profile-name">${p.name}</div>
        <div class="profile-meta">⭐ ${p.state.stars || 0} · ⚽ ${cardCount}/${totalCards}</div>
        <div class="profile-meta">🗺️ ${lvlCount}/24 nivells</div>
      `;
      card.addEventListener("click", () => {
        if (store.activeId !== p.id) {
          store.activeId = p.id;
          persistStore();
          if (appHooks && appHooks.onProfileSwitched) appHooks.onProfileSwitched(p.state);
        }
        document.getElementById("dialog-profiles").close();
      });
      grid.appendChild(card);
    });

    // Botó "+ Nou jugador"
    const addCard = document.createElement("button");
    addCard.type = "button";
    addCard.className = "profile-card profile-add-card";
    addCard.innerHTML = `<div style="font-size:2.4rem">➕</div><div class="profile-name">Nou jugador</div><div class="profile-meta">Progrés propi</div>`;
    addCard.addEventListener("click", openNewProfileForm);
    grid.appendChild(addCard);

    // Podi / Rànquing Familiar
    const rankList = document.getElementById("family-ranking-list");
    rankList.innerHTML = "";
    const sorted = [...store.profiles].sort((a, b) => (b.state.stars || 0) - (a.state.stars || 0));
    const medals = ["🥇", "🥈", "🥉"];
    sorted.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = "ranking-row";
      const totalCards = window.JULIA_MEGA_DATA.footballCards.length;
      const validIds = new Set(window.JULIA_MEGA_DATA.footballCards.map((c) => c.id));
      const cCount = Object.keys(p.state.cards || {}).filter((id) => validIds.has(id)).length;
      row.innerHTML = `
        <span>${medals[idx] || "🏅"} ${p.state.mascot || p.avatar} ${p.name}</span>
        <span>⭐ ${p.state.stars || 0} · ⚽ ${cCount}/${totalCards}</span>
      `;
      rankList.appendChild(row);
    });
  }

  let selectedNewAvatar = "⚽";
  let selectedNewColor = "#2563eb";

  function openNewProfileForm() {
    const form = document.getElementById("new-profile-form");
    form.classList.remove("hidden");
    document.getElementById("new-profile-name").value = "";
    const avRow = document.getElementById("new-profile-avatars");
    const colRow = document.getElementById("new-profile-colors");
    avRow.innerHTML = "";
    colRow.innerHTML = "";

    window.JULIA_MEGA_DATA.profileAvatars.forEach((em) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pick-chip" + (em === selectedNewAvatar ? " selected" : "");
      b.textContent = em;
      b.addEventListener("click", () => {
        selectedNewAvatar = em;
        avRow.querySelectorAll(".pick-chip").forEach((x) => x.classList.toggle("selected", x === b));
      });
      avRow.appendChild(b);
    });

    window.JULIA_MEGA_DATA.profileColors.forEach((col) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "color-chip" + (col === selectedNewColor ? " selected" : "");
      b.style.background = col;
      b.addEventListener("click", () => {
        selectedNewColor = col;
        colRow.querySelectorAll(".color-chip").forEach((x) => x.classList.toggle("selected", x === b));
      });
      colRow.appendChild(b);
    });
    document.getElementById("new-profile-name").focus();
  }

  function createNewProfile() {
    const nameInput = document.getElementById("new-profile-name");
    const name = nameInput.value.trim();
    if (!name) { nameInput.focus(); return; }
    const id = "u_" + Date.now().toString(36);
    const baseDefaults = appHooks.getDefaultState();
    const newState = mergeMegaState(baseDefaults, null);
    newState.mascot = selectedNewAvatar;
    const prof = {
      id,
      name,
      avatar: selectedNewAvatar,
      color: selectedNewColor,
      createdAt: new Date().toISOString().slice(0, 10),
      state: newState
    };
    store.profiles.push(prof);
    store.activeId = id;
    persistStore();
    document.getElementById("new-profile-form").classList.add("hidden");
    if (appHooks && appHooks.onProfileSwitched) appHooks.onProfileSwitched(prof.state);
    document.getElementById("dialog-profiles").close();
  }

  // ---------------- EXPORTAR / IMPORTAR CÒPIA DE SEGURETAT ----------------
  function exportBackup() {
    const json = JSON.stringify(store, null, 2);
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
          if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
            alert("El fitxer no sembla una còpia vàlida de l'App de Júlia.");
            return;
          }
          const baseDefaults = appHooks.getDefaultState();
          parsed.profiles.forEach((p) => { p.state = mergeMegaState(baseDefaults, p.state); });
          store = parsed;
          persistStore();
          const prof = getActiveProfile();
          if (appHooks && appHooks.onProfileSwitched) appHooks.onProfileSwitched(prof.state);
          alert(`✅ Còpia restaurada! (${store.profiles.length} perfils carregats)`);
          document.getElementById("dialog-parent").close();
        } catch {
          alert("Error llegint el fitxer de còpia.");
        }
      };
      reader.readAsText(file);
    });
    inp.click();
  }

  // ---------------- ÀLBUM DE CROMOS DE FUTBOL (ESTIL PANINI AMB FOTO REAL!) ----------------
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
      `${ownedCount} / ${cards.length} cromos amb foto real · Barça, Reial Madrid, LaLiga, La Roja, Top Pilota d'Or i Històrics!`;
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
      if (cnt > 0) {
        cardEl.addEventListener("click", () => openCardDetail(c, cnt));
      }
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
      ? "👑 Sobre Daurat: Llegendes Històriques Barça!"
      : "⚽ Sobre Sorpresa: Barça & La Roja!";
    env.innerHTML = isLegend
      ? `<span style="font-size:3.4rem">👑</span><span style="font-size:1.2rem;font-weight:700;color:#fef08a">SOBRE LLEGENDA</span><span style="font-size:0.82rem;background:rgba(0,0,0,0.45);padding:4px 10px;border-radius:999px">Històrics Garantits!</span><span style="font-size:0.85rem;margin-top:8px">👆 TOCA PER A OBRIR!</span>`
      : `<span style="font-size:3.4rem">⚽</span><span style="font-size:1.25rem;font-weight:700">SOBRE MÀGIC</span><span style="font-size:0.85rem;background:rgba(0,0,0,0.28);padding:4px 10px;border-radius:999px">Barça · La Roja</span><span style="font-size:0.85rem;margin-top:8px">👆 TOCA PER A OBRIR!</span>`;
    document.getElementById("dialog-pack").showModal();
  }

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
      const historicCards = allCards.filter((c) => c.team === "historic");
      const currentCards = allCards.filter((c) => c.team !== "historic");
      const picked = [];
      let dupStars = 0;
      let newCount = 0;

      for (let i = 0; i < 4; i++) {
        // Sobre Llegenda: 2 Històrics Barça + 2 Top Pilota d'Or/Cracks garantits!
        // Sobre Normal: 4 cromos (mix mundial + Barça/Madrid/LaLiga + 25% de sort Històric en el 4t!)
        let basePool = currentCards;
        if (isLegend && i < 2) basePool = historicCards;
        else if (isLegend && i >= 2) basePool = allCards.filter((c) => c.rarity === "llegenda" || c.rarity === "historic" || c.rarity === "brillant");
        else if (!isLegend && i === 3 && Math.random() < 0.25) basePool = historicCards;

        const avail = basePool.filter((c) => !picked.some((p) => p.card.id === c.id));
        const unowned = avail.filter((c) => !(state.cards[c.id] > 0));
        const pool = unowned.length > 0 && Math.random() < 0.8 ? unowned : (avail.length ? avail : allCards);
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        const isNew = !(state.cards[chosen.id] > 0);
        state.cards[chosen.id] = (state.cards[chosen.id] || 0) + 1;
        if (isNew) newCount++;
        else { dupStars += isLegend ? 4 : 2; state.stars += isLegend ? 4 : 2; }
        picked.push({ card: chosen, isNew });
      }

      appHooks.checkBadges();
      appHooks.saveAndRefresh();
      appHooks.sfxFanfare();
      appHooks.launchConfetti(isLegend ? 130 : 90);

      const grid = document.getElementById("pack-reveal-grid");
      grid.innerHTML = picked.map(({ card, isNew }) => {
        const stHtml = isNew
          ? `<span class="pack-card-status is-new">✨ NOU CROMO!</span>`
          : `<span class="pack-card-status is-dup">Repetit (+${isLegend ? 4 : 2} ⭐)</span>`;
        return buildFootballCardHTML(card, state.cards[card.id], false, stHtml);
      }).join("");

      document.getElementById("pack-result-msg").textContent =
        newCount > 0
          ? `🎉 Has aconseguit ${newCount} ${newCount === 1 ? "cromo nou" : "cromos nous"}!${dupStars ? ` (+${dupStars} ⭐ per repetits)` : ""}`
          : `Tots repetits, però guanyes +${dupStars} ⭐ extra!`;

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
    const cost = isLegend ? 30 : 15;
    if (state.stars < cost) {
      appHooks.sfxWrong();
      alert(`Necessites ${cost} ⭐ per a comprar aquest sobre! Juga una rondeta més i les tindràs!`);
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

  // ---------------- BOTIGA I CASETA DE LA MASCOTA ----------------
  function getPetTier(xp) {
    const tiers = window.JULIA_MEGA_DATA.petTiers;
    let cur = tiers[0];
    for (const t of tiers) {
      if (xp >= t.minXp) cur = t;
    }
    const next = tiers.find((t) => t.level === cur.level + 1) || null;
    return { cur, next };
  }

  function renderShopView(state) {
    applyVisualPersonalization(state);
    const { cur, next } = getPetTier(state.petXp || 0);
    document.getElementById("pet-tier-title").textContent = `${cur.aura} ${cur.title}`;
    document.getElementById("pet-tier-desc").textContent = cur.desc;
    document.getElementById("pet-xp-label").textContent = next
      ? `Experiència: ${state.petXp || 0} / ${next.minXp} 🍓 per a pujar a Nivell ${next.level}!`
      : `👑 Nivell màxim assolit! (${state.petXp || 0} 🍓)`;

    // Temes de color
    const themesGrid = document.getElementById("shop-themes-grid");
    themesGrid.innerHTML = "";
    window.JULIA_MEGA_DATA.themes.forEach((th) => {
      const owned = (state.ownedThemes || ["default"]).includes(th.id);
      const equipped = (state.theme || "default") === th.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shop-item-card" + (owned ? " owned" : "") + (equipped ? " equipped" : "");
      btn.innerHTML = `
        <div class="theme-swatch" style="background:${th.preview}">${th.icon}</div>
        <div style="font-family:'Fredoka',sans-serif;font-weight:700">${th.name}</div>
        <span class="shop-price-pill">${equipped ? "✅ Posat!" : owned ? "Posar tema" : `🔒 ${th.price} ⭐`}</span>
      `;
      btn.addEventListener("click", () => {
        if (owned) {
          state.theme = th.id;
          appHooks.sfxCorrect();
          appHooks.saveAndRefresh();
          renderShopView(state);
        } else if (state.stars >= th.price) {
          state.stars -= th.price;
          state.ownedThemes.push(th.id);
          state.theme = th.id;
          appHooks.sfxFanfare();
          appHooks.launchConfetti(60);
          appHooks.saveAndRefresh();
          renderShopView(state);
        } else {
          appHooks.sfxWrong();
          alert(`Et falten ${th.price - state.stars} ⭐ per a desbloquejar el tema «${th.name}»!`);
        }
      });
      themesGrid.appendChild(btn);
    });

    // Barrets i complements
    const hatsGrid = document.getElementById("shop-hats-grid");
    hatsGrid.innerHTML = "";
    window.JULIA_MEGA_DATA.hats.forEach((h) => {
      const owned = (state.ownedHats || ["none"]).includes(h.id);
      const equipped = (state.hat || "none") === h.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shop-item-card" + (owned ? " owned" : "") + (equipped ? " equipped" : "");
      btn.innerHTML = `
        <div style="font-size:2.4rem">${h.icon}</div>
        <div style="font-family:'Fredoka',sans-serif;font-weight:700">${h.name}</div>
        <span class="shop-price-pill">${equipped ? "✅ Posat!" : owned ? "Posar barret" : `🔒 ${h.price} ⭐`}</span>
      `;
      btn.addEventListener("click", () => {
        if (owned) {
          state.hat = h.id;
          appHooks.sfxCorrect();
          appHooks.saveAndRefresh();
          renderShopView(state);
        } else if (state.stars >= h.price) {
          state.stars -= h.price;
          state.ownedHats.push(h.id);
          state.hat = h.id;
          appHooks.sfxFanfare();
          appHooks.launchConfetti(60);
          appHooks.saveAndRefresh();
          renderShopView(state);
        } else {
          appHooks.sfxWrong();
          alert(`Et falten ${h.price - state.stars} ⭐ per a comprar «${h.name}»!`);
        }
      });
      hatsGrid.appendChild(btn);
    });

    // Títols d'Honor
    const titlesGrid = document.getElementById("shop-titles-grid");
    if (titlesGrid) {
      titlesGrid.innerHTML = "";
      window.JULIA_MEGA_DATA.titles.forEach((t) => {
        const owned = (state.ownedTitles || ["explorer"]).includes(t.id);
        const equipped = (state.title || "explorer") === t.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "shop-item-card" + (owned ? " owned" : "") + (equipped ? " equipped" : "");
        btn.innerHTML = `
          <div style="font-size:2.1rem">${t.icon}</div>
          <div style="font-family:'Fredoka',sans-serif;font-weight:700">${t.label}</div>
          <span class="shop-price-pill">${equipped ? "✅ Posat!" : owned ? "Posar títol" : `🔒 ${t.price} ⭐`}</span>
        `;
        btn.addEventListener("click", () => {
          if (owned) {
            state.title = t.id; appHooks.sfxCorrect(); appHooks.saveAndRefresh(); renderShopView(state);
          } else if (state.stars >= t.price) {
            state.stars -= t.price; state.ownedTitles.push(t.id); state.title = t.id;
            appHooks.sfxFanfare(); appHooks.launchConfetti(60); appHooks.saveAndRefresh(); renderShopView(state);
          } else { appHooks.sfxWrong(); alert(`Et falten ${t.price - state.stars} ⭐ per al títol «${t.label}»!`); }
        });
        titlesGrid.appendChild(btn);
      });
    }

    // Efectes de Confeti Especials
    const confGrid = document.getElementById("shop-confetti-grid");
    if (confGrid) {
      confGrid.innerHTML = "";
      window.JULIA_MEGA_DATA.confettiStyles.forEach((cf) => {
        const owned = (state.ownedConfetti || ["classic"]).includes(cf.id);
        const equipped = (state.confettiStyle || "classic") === cf.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "shop-item-card" + (owned ? " owned" : "") + (equipped ? " equipped" : "");
        btn.innerHTML = `
          <div style="font-size:2.2rem">${cf.icon}</div>
          <div style="font-family:'Fredoka',sans-serif;font-weight:700">${cf.name}</div>
          <span class="shop-price-pill">${equipped ? "✅ Actiu!" : owned ? "Activar" : `🔒 ${cf.price} ⭐`}</span>
        `;
        btn.addEventListener("click", () => {
          if (owned) {
            state.confettiStyle = cf.id; appHooks.sfxCorrect(); appHooks.saveAndRefresh(); renderShopView(state); appHooks.launchConfetti(50);
          } else if (state.stars >= cf.price) {
            state.stars -= cf.price; state.ownedConfetti.push(cf.id); state.confettiStyle = cf.id;
            appHooks.sfxFanfare(); appHooks.saveAndRefresh(); renderShopView(state); appHooks.launchConfetti(90);
          } else { appHooks.sfxWrong(); alert(`Et falten ${cf.price - state.stars} ⭐ per a desbloquejar «${cf.name}»!`); }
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
    // El punter està dalt (0° = -90° SVG), girar perquè el centre del sector winIdx quede dalt!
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
      if (prize.type === "stars") state.stars += prize.amount;
      else if (prize.type === "packs") state.packs = (state.packs || 0) + prize.amount;
      else if (prize.type === "legendPacks") state.legendPacks = (state.legendPacks || 0) + prize.amount;
      else if (prize.type === "petXp") state.petXp = (state.petXp || 0) + prize.amount;

      appHooks.checkBadges();
      appHooks.saveAndRefresh();
      appHooks.sfxFanfare();
      appHooks.launchConfetti(100);

      document.getElementById("wheel-prize-msg").textContent = `🎉 PREMI: ${prize.label}!`;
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

  function feedPet() {
    const state = appHooks.getState();
    if (state.stars < 5) {
      appHooks.sfxWrong();
      alert("Necessites 5 ⭐ per a donar-li una llaminadura a la mascota!");
      return;
    }
    const prevTier = getPetTier(state.petXp || 0).cur.level;
    state.stars -= 5;
    state.petXp = (state.petXp || 0) + 1;
    const newTier = getPetTier(state.petXp).cur.level;
    appHooks.saveAndRefresh();
    renderShopView(state);
    if (newTier > prevTier) {
      appHooks.sfxFanfare();
      appHooks.launchConfetti(100);
      alert(`🎉 WOW! La teua mascota ha evolucionat a Nivell ${newTier}!`);
    } else {
      appHooks.sfxCorrect();
      appHooks.launchConfetti(25);
    }
  }

  // ---------------- BOSS BATTLES ALS CASTELLS ----------------
  function initBoss(levelObj) {
    const hud = document.getElementById("boss-hud");
    if (!levelObj || !levelObj.castle) {
      activeBoss = null;
      hud.classList.add("hidden");
      return;
    }
    const def = window.JULIA_MEGA_DATA.bosses[levelObj.id];
    if (!def) {
      activeBoss = null;
      hud.classList.add("hidden");
      return;
    }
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
      av.classList.remove("hit");
      void av.offsetWidth;
      av.classList.add("hit");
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

  // ---------------- PIZZES FRACCIONS (SVG INTERACTIU) ----------------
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
      const fill = isEaten ? "#fbbf24" : "#f1f5f9";
      const stroke = isEaten ? "#d97706" : "#94a3b8";
      paths += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="${stroke}" stroke-width="3.5" ${isEaten ? "" : 'stroke-dasharray="5 4"'}/>`;
      if (isEaten) {
        const am = (a1 + a2) / 2;
        const px = cx + 48 * Math.cos(am), py = cy + 48 * Math.sin(am);
        paths += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="9" fill="#dc2626"/>`;
      }
    }
    return `
      <svg class="pizza-svg" viewBox="0 0 200 200" role="img" aria-label="Pizza dividida en ${slices} parts amb ${eaten} pintades">
        <circle cx="100" cy="100" r="92" fill="#f59e0b" stroke="#b45309" stroke-width="5"/>
        ${paths}
      </svg>
    `;
  }

  function buildPizzaQuestions(count, shuffleFn) {
    const items = shuffleFn(window.JULIA_MEGA_DATA.pizzaFractions).slice(0, count);
    return items.map((it) => ({
      kicker: "Pizzes i Fraccions 🍕",
      visualHtml: buildPizzaSVG(it.slices, it.eaten),
      prompt: `Quina part de la pizza té formatge i pepperoni?`,
      inputMode: "options",
      opts: shuffleFn(it.opts),
      ans: it.label,
      hint: `Compta tots els trossos (${it.slices}) i quants estan pintats (${it.eaten})!`,
      exp: it.exp
    }));
  }

  // ---------------- DICTAT PARLAT (3 IDIOMES + CÀMERA LENTA) ----------------
  function buildDictationQuestions(count, shuffleFn) {
    const items = shuffleFn(window.JULIA_MEGA_DATA.dictationBank).slice(0, count);
    return items.map((it) => ({
      kicker: `Dictat Parlat · ${it.lang} 🗣️`,
      visualHtml: `<div class="big-emoji">${it.emoji}</div>`,
      prompt: `Escolta la paraula i escriu-la bé (${it.lang}):`,
      speakText: it.word,
      speakLang: it.speechLang,
      speakLabel: `Escolta (${it.lang}) 🔊`,
      allowSlowSpeech: true,
      inputMode: "text",
      ans: it.word,
      hint: it.hint,
      exp: `S'escriu «${it.word}»!`
    }));
  }

  // ---------------- MINI-CONTES DE COMPRENSIÓ LECTORA ----------------
  function buildMiniStoriesQuestions(count, shuffleFn) {
    const items = shuffleFn(window.JULIA_MEGA_DATA.miniStories).slice(0, count);
    return items.map((it) => ({
      kicker: "Contes Curts de Júlia 🌟",
      visualHtml: `<div class="big-emoji">${it.emoji}</div><div class="story-box">${it.story}</div>`,
      prompt: it.q,
      inputMode: "options",
      opts: shuffleFn(it.opts),
      ans: it.ans,
      hint: "Llig amb calma una altra vegada el conte!",
      exp: it.exp
    }));
  }

  // ---------------- PIXEL ART PER OPERACIONS! ----------------
  function startPixelArtGame(callbacks) {
    const arts = window.JULIA_MEGA_DATA.pixelArts;
    let currentArt = arts[Math.floor(Math.random() * arts.length)];
    let revealed = new Set();
    let totalCells = 36;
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
        revealed.size >= totalCells
          ? `🎉 Has descobert: ${currentArt.title}!`
          : "Resol l'operació per a pintar 6 píxels secrets!";

      const stage = document.getElementById("interactive-stage");
      stage.classList.remove("hidden");

      const pickerHtml = arts.map((a) =>
        `<button type="button" class="diff-pill ${a.id === currentArt.id ? "active" : ""}" data-art="${a.id}">${a.title.split(" ").pop()}</button>`
      ).join("");

      let cellsHtml = "";
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          const idx = r * 6 + c;
          const code = currentArt.grid[r][c];
          const color = currentArt.palette[code] || "#f8fafc";
          const isRev = revealed.has(idx);
          cellsHtml += `<div class="pixel-cell ${isRev ? "revealed" : ""}" style="${isRev ? `background:${color}` : ""}">${isRev ? "" : "?"}</div>`;
        }
      }

      stage.innerHTML = `
        <div class="pixel-art-wrap">
          <div class="pixel-picker-row">${pickerHtml}</div>
          <div class="pixel-canvas">${cellsHtml}</div>
          ${revealed.size < totalCells ? `<div class="math-equation" id="pixel-eq"></div>` : ""}
        </div>
      `;

      stage.querySelectorAll("[data-art]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentArt = arts.find((x) => x.id === btn.dataset.art) || arts[0];
          revealed = new Set();
          renderPixelStage();
        });
      });

      if (revealed.size >= totalCells) {
        appHooks.sfxFanfare();
        appHooks.launchConfetti(100);
        callbacks.finishPixelArt(currentArt.title);
        return;
      }

      currentCalc = pickCalc();
      document.getElementById("pixel-eq").textContent = currentCalc.text;

      const optGrid = document.getElementById("options-grid");
      optGrid.classList.remove("hidden");
      optGrid.innerHTML = "";
      currentCalc.opts.forEach((val) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option-btn";
        b.textContent = String(val);
        b.addEventListener("click", () => {
          if (val === currentCalc.ans) {
            callbacks.onPixelHit();
            // Revelar 6 píxels aleatoris nous!
            const hidden = [];
            for (let i = 0; i < totalCells; i++) if (!revealed.has(i)) hidden.push(i);
            hidden.sort(() => Math.random() - 0.5).slice(0, 6).forEach((idx) => revealed.add(idx));
            renderPixelStage();
          } else {
            appHooks.sfxWrong();
            b.classList.add("is-wrong");
            b.disabled = true;
          }
        });
        optGrid.appendChild(b);
      });
    }

    renderPixelStage();
  }

  // ---------------- TAULA DE CLASSIFICACIÓ COMPLETA ----------------
  function computePlayerMetrics(p) {
    const st = p.state || {};
    const validIds = new Set((window.JULIA_MEGA_DATA.footballCards || []).map((c) => c.id));
    const cards = Object.keys(st.cards || {}).filter((id) => validIds.has(id)).length;
    const levels = Object.keys(st.adventureStars || {}).length;
    const stars = st.stars || 0;
    const badges = Array.isArray(st.unlockedBadges) ? st.unlockedBadges.length : 0;
    const streak = st.bestStreak || 0;
    const blitz = st.blitzBest || 0;
    const points = stars * 10 + levels * 25 + cards * 15 + badges * 30;
    const titleObj = (window.JULIA_MEGA_DATA.titles || []).find((t) => t.id === st.title) || { icon: "🧭", label: "Exploradora de 2n" };
    return { profile: p, stars, levels, cards, badges, streak, blitz, points, titleObj };
  }

  function renderLeaderboardView() {
    if (!store) return;
    const active = getActiveProfile();
    const totalCards = window.JULIA_MEGA_DATA.footballCards.length;
    const totalLevels = window.JULIA_DATA.adventureKingdoms.flatMap((k) => k.levels).length;

    document.querySelectorAll("#lb-sort-filters .diff-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.sort === currentLbSort);
    });

    const rows = store.profiles.map(computePlayerMetrics).sort((a, b) => {
      if (b[currentLbSort] !== a[currentLbSort]) return b[currentLbSort] - a[currentLbSort];
      return b.points - a.points;
    });

    const metricLabel = (m) => {
      if (currentLbSort === "stars") return `⭐ ${m.stars}`;
      if (currentLbSort === "levels") return `🗺️ ${m.levels}/${totalLevels}`;
      if (currentLbSort === "cards") return `⚽ ${m.cards}/${totalCards}`;
      if (currentLbSort === "streak") return `🔥 ${m.streak}`;
      if (currentLbSort === "blitz") return `⚡ ${m.blitz}`;
      return `🏆 ${m.points} pts`;
    };

    // Podi Top 3
    const podium = document.getElementById("lb-podium");
    podium.innerHTML = "";
    const topMedals = ["🥇", "🥈", "🥉"];
    rows.slice(0, 3).forEach((m, idx) => {
      const slot = document.createElement("div");
      slot.className = `podium-slot rank-${idx + 1}`;
      const hatObj = (window.JULIA_MEGA_DATA.hats || []).find((h) => h.id === m.profile.state.hat);
      const hatEmoji = hatObj ? hatObj.emoji : "";
      const avHtml = hatEmoji
        ? `<span class="mascot-wear">${m.profile.state.mascot || m.profile.avatar}<span class="mascot-hat-overlay">${hatEmoji}</span></span>`
        : (m.profile.state.mascot || m.profile.avatar);
      slot.innerHTML = `
        <div class="podium-medal">${topMedals[idx]}</div>
        <div class="podium-avatar">${avHtml}</div>
        <div class="podium-name">${m.profile.name}</div>
        <div style="font-size:0.75rem;font-weight:800;color:#64748b">${m.titleObj.icon} ${m.titleObj.label}</div>
        <div class="podium-pts">${metricLabel(m)}</div>
      `;
      podium.appendChild(slot);
    });

    // Taula completa de tots els jugadors
    const tbody = document.getElementById("lb-tbody");
    tbody.innerHTML = "";
    rows.forEach((m, idx) => {
      const isMe = active && m.profile.id === active.id;
      const tr = document.createElement("tr");
      if (isMe) tr.className = "lb-row-me";
      const posTxt = idx < 3 ? topMedals[idx] : `#${idx + 1}`;
      tr.innerHTML = `
        <td style="font-size:1.15rem">${posTxt}</td>
        <td>
          <div class="lb-player-cell">
            <div class="lb-avatar-dot" style="--p-color:${m.profile.color || "#ec4899"}">${m.profile.state.mascot || m.profile.avatar}</div>
            <div>
              <div>${m.profile.name}${isMe ? `<span class="lb-me-tag">JUGANT</span>` : ""}</div>
              <div style="font-size:0.74rem;color:#64748b;font-weight:700">${m.titleObj.icon} ${m.titleObj.label}</div>
            </div>
          </div>
        </td>
        <td><span class="lb-pts-pill">${m.points} pts</span></td>
        <td>⭐ ${m.stars}</td>
        <td>🗺️ ${m.levels}/${totalLevels}</td>
        <td>⚽ ${m.cards}/${totalCards}</td>
        <td>🏅 ${m.badges}</td>
        <td>🔥 ${m.streak}</td>
        <td>⚡ ${m.blitz}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // ---------------- DIPLOMA OFICIAL IMPRIMIBLE ----------------
  function openDiplomaDialog(state) {
    const prof = getActiveProfile();
    const name = prof ? prof.name : "Júlia";
    const totalCards = window.JULIA_MEGA_DATA.footballCards.length;
    const validIds = new Set(window.JULIA_MEGA_DATA.footballCards.map((c) => c.id));
    const cardsCount = Object.keys(state.cards || {}).filter((id) => validIds.has(id)).length;
    const lvlsCount = Object.keys(state.adventureStars || {}).length;
    const badgesIcons = window.JULIA_DATA.badges
      .filter((b) => state.unlockedBadges.includes(b.id))
      .map((b) => b.icon)
      .slice(0, 14)
      .join(" ");
    const dateStr = new Date().toLocaleDateString("ca-ES", { day: "numeric", month: "long", year: "numeric" });

    document.getElementById("diploma-sheet").innerHTML = `
      <div class="diploma-crown">👑🏅</div>
      <div style="font-weight:900;letter-spacing:0.12em;color:#ca8a04;font-size:0.85rem">DIPLOMA OFICIAL · 2N DE PRIMÀRIA</div>
      <h2 class="diploma-title">Certificat de Super Campiona!</h2>
      <p style="font-weight:700;margin:4px 0">S'atorga aquest diploma amb tots els honors a:</p>
      <div class="diploma-recipient">${state.mascot} ${name}</div>
      <p style="font-weight:700;color:#475569;max-width:460px;margin:0 auto">
        Pel seu esforç, alegria i superpoders en Matemàtiques, Rellotge, Valencià, Castellà, Anglés, Medi, Música i Lògica!
      </p>
      <div class="diploma-stats-grid">
        <div class="diploma-stat">⭐ ${state.stars} Estreles</div>
        <div class="diploma-stat">🗺️ ${lvlsCount} / 24 Nivells</div>
        <div class="diploma-stat">⚽ ${cardsCount} / ${totalCards} Cromos</div>
      </div>
      <div class="diploma-badges-row">${badgesIcons || "🌟"}</div>
      <div style="margin-top:14px;font-weight:800;font-size:0.85rem;color:#64748b">
        Signat amb molt d'orgull · ${dateStr}
      </div>
    `;
    document.getElementById("dialog-parent").close();
    document.getElementById("dialog-diploma").showModal();
  }

  // ---------------- INICIALITZACIÓ D'EVENTS MEGA ----------------
  function bindEvents(hooks) {
    appHooks = hooks;

    document.getElementById("btn-profile-switch").addEventListener("click", openProfilesDialog);
    document.getElementById("btn-cancel-profile").addEventListener("click", () => {
      document.getElementById("new-profile-form").classList.add("hidden");
    });
    document.getElementById("btn-save-profile").addEventListener("click", createNewProfile);

    document.getElementById("btn-open-pack").addEventListener("click", () => openPackDialog(appHooks.getState(), false));
    document.getElementById("btn-open-legend-pack").addEventListener("click", () => openPackDialog(appHooks.getState(), true));
    document.getElementById("btn-buy-pack").addEventListener("click", () => buyPackWithStars(false));
    document.getElementById("btn-buy-legend-pack").addEventListener("click", () => buyPackWithStars(true));
    document.getElementById("btn-rip-pack").addEventListener("click", ripOpenPack);
    document.getElementById("btn-open-another-pack").addEventListener("click", () => openPackDialog(appHooks.getState(), openingLegendMode));

    document.getElementById("btn-open-wheel").addEventListener("click", openWheelDialog);
    document.getElementById("btn-spin-wheel").addEventListener("click", spinWheel);

    document.getElementById("btn-lb-add-player").addEventListener("click", openProfilesDialog);
    document.querySelectorAll("#lb-sort-filters .diff-pill").forEach((b) => {
      b.addEventListener("click", () => {
        currentLbSort = b.dataset.sort;
        renderLeaderboardView();
      });
    });

    document.querySelectorAll("#album-filters .diff-pill").forEach((b) => {
      b.addEventListener("click", () => {
        currentAlbumFilter = b.dataset.filter;
        renderAlbumView(appHooks.getState());
      });
    });

    document.getElementById("btn-feed-pet").addEventListener("click", feedPet);
    document.getElementById("btn-shop-choose-mascot").addEventListener("click", () => appHooks.openMascotsDialog());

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
    getActiveProfile,
    applyVisualPersonalization,
    getConfettiEmojis,
    renderAlbumView,
    renderShopView,
    renderLeaderboardView,
    openProfilesDialog,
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
