(() => {
  const CARDS = [
  {
    "id": "demo_0",
    "displayName": "Relais fantôme",
    "set": "Demo",
    "number": "1"
  },
  {
    "id": "demo_1",
    "displayName": "Balise azur",
    "set": "Demo",
    "number": "2"
  },
  {
    "id": "demo_2",
    "displayName": "Courrier de minuit",
    "set": "Demo",
    "number": "3"
  },
  {
    "id": "demo_3",
    "displayName": "Marché flottant",
    "set": "Demo",
    "number": "4"
  },
  {
    "id": "demo_4",
    "displayName": "Ferrailleur orbital",
    "set": "Demo",
    "number": "5"
  },
  {
    "id": "demo_5",
    "displayName": "Sentinelle prismatique",
    "set": "Demo",
    "number": "6"
  },
  {
    "id": "demo_6",
    "displayName": "Antenne des brumes",
    "set": "Demo",
    "number": "7"
  },
  {
    "id": "demo_7",
    "displayName": "Jeton d’accès",
    "set": "Demo",
    "number": "8"
  },
  {
    "id": "demo_8",
    "displayName": "Éclaireuse des quais",
    "set": "Demo",
    "number": "9"
  },
  {
    "id": "demo_9",
    "displayName": "Batterie de secours",
    "set": "Demo",
    "number": "10"
  },
  {
    "id": "demo_10",
    "displayName": "Passerelle mobile",
    "set": "Demo",
    "number": "11"
  },
  {
    "id": "demo_11",
    "displayName": "Drone de veille",
    "set": "Demo",
    "number": "12"
  }
];
  const CARD_BY_ID = Object.fromEntries(CARDS.map(card => [card.id, card]));
  const printings_default = [
  {
    "id": "demo_0_0",
    "base": "demo_0",
    "code": "DEMO-01A",
    "edition": "Démo — Standard",
    "rarity": "Commune"
  },
  {
    "id": "demo_0_1",
    "base": "demo_0",
    "code": "DEMO-01B",
    "edition": "Démo — Variante",
    "rarity": "Commune"
  },
  {
    "id": "demo_1_0",
    "base": "demo_1",
    "code": "DEMO-02A",
    "edition": "Démo — Standard",
    "rarity": "Rare"
  },
  {
    "id": "demo_1_1",
    "base": "demo_1",
    "code": "DEMO-02B",
    "edition": "Démo — Variante",
    "rarity": "Rare"
  },
  {
    "id": "demo_2_0",
    "base": "demo_2",
    "code": "DEMO-03A",
    "edition": "Démo — Standard",
    "rarity": "Épique"
  },
  {
    "id": "demo_2_1",
    "base": "demo_2",
    "code": "DEMO-03B",
    "edition": "Démo — Variante",
    "rarity": "Épique"
  },
  {
    "id": "demo_3_0",
    "base": "demo_3",
    "code": "DEMO-04A",
    "edition": "Démo — Standard",
    "rarity": "Commune"
  },
  {
    "id": "demo_3_1",
    "base": "demo_3",
    "code": "DEMO-04B",
    "edition": "Démo — Variante",
    "rarity": "Commune"
  },
  {
    "id": "demo_4_0",
    "base": "demo_4",
    "code": "DEMO-05A",
    "edition": "Démo — Standard",
    "rarity": "Rare"
  },
  {
    "id": "demo_4_1",
    "base": "demo_4",
    "code": "DEMO-05B",
    "edition": "Démo — Variante",
    "rarity": "Rare"
  },
  {
    "id": "demo_5_0",
    "base": "demo_5",
    "code": "DEMO-06A",
    "edition": "Démo — Standard",
    "rarity": "Épique"
  },
  {
    "id": "demo_5_1",
    "base": "demo_5",
    "code": "DEMO-06B",
    "edition": "Démo — Variante",
    "rarity": "Épique"
  },
  {
    "id": "demo_6_0",
    "base": "demo_6",
    "code": "DEMO-07A",
    "edition": "Démo — Standard",
    "rarity": "Commune"
  },
  {
    "id": "demo_6_1",
    "base": "demo_6",
    "code": "DEMO-07B",
    "edition": "Démo — Variante",
    "rarity": "Commune"
  },
  {
    "id": "demo_7_0",
    "base": "demo_7",
    "code": "DEMO-08A",
    "edition": "Démo — Standard",
    "rarity": "Rare"
  },
  {
    "id": "demo_7_1",
    "base": "demo_7",
    "code": "DEMO-08B",
    "edition": "Démo — Variante",
    "rarity": "Rare"
  },
  {
    "id": "demo_8_0",
    "base": "demo_8",
    "code": "DEMO-09A",
    "edition": "Démo — Standard",
    "rarity": "Épique"
  },
  {
    "id": "demo_8_1",
    "base": "demo_8",
    "code": "DEMO-09B",
    "edition": "Démo — Variante",
    "rarity": "Épique"
  },
  {
    "id": "demo_9_0",
    "base": "demo_9",
    "code": "DEMO-10A",
    "edition": "Démo — Standard",
    "rarity": "Commune"
  },
  {
    "id": "demo_9_1",
    "base": "demo_9",
    "code": "DEMO-10B",
    "edition": "Démo — Variante",
    "rarity": "Commune"
  },
  {
    "id": "demo_10_0",
    "base": "demo_10",
    "code": "DEMO-11A",
    "edition": "Démo — Standard",
    "rarity": "Rare"
  },
  {
    "id": "demo_10_1",
    "base": "demo_10",
    "code": "DEMO-11B",
    "edition": "Démo — Variante",
    "rarity": "Rare"
  },
  {
    "id": "demo_11_0",
    "base": "demo_11",
    "code": "DEMO-12A",
    "edition": "Démo — Standard",
    "rarity": "Épique"
  },
  {
    "id": "demo_11_1",
    "base": "demo_11",
    "code": "DEMO-12B",
    "edition": "Démo — Variante",
    "rarity": "Épique"
  }
];
  // work/collection.ts
  const english = {
  "Couverture": "Cover",
  "Afficher": "Show",
  "Toutes": "All",
  "Possédées": "Owned",
  "Manquantes": "Missing",
  "Violet": "Purple",
  "Rose": "Pink",
  "Jaune": "Yellow",
  "Noir": "Black",
  "Rechercher une carte": "Search cards",
  "Nom, rareté, édition ou référence": "Name, rarity, set or card number",
  "Classeur de cartes": "Card binder",
  "Sauvegarde du classeur": "Binder backup",
  "Transfère tes quantités et ta couleur de couverture entre les deux applications.": "Export or restore your card quantities and binder cover.",
  "Exporter ma collection": "Export collection",
  "Importer une sauvegarde": "Import backup",
  "Collection importée.": "Collection imported.",
  "Importation impossible. Vérifie le fichier de sauvegarde et le stockage du navigateur.": "Import failed. Check the backup file and browser storage.",
  "Aucune carte trouvée.": "No cards found.",
  "versions possédées": "printings owned",
  "Page précédente": "Previous page",
  "Page suivante": "Next page",
  "0 résultat": "0 results",
  "Retirer un exemplaire": "Remove one copy",
  "Ajouter un exemplaire": "Add one copy",
  "Fermer": "Close",
  "Remplacer les quantités et la couverture de ce classeur par la sauvegarde (": "Replace your quantities and binder cover with this backup (",
  "versions possédées) ?": "printings owned)?",
  "Rareté non renseignée": "Unknown rarity"
};
  const savedLanguage = read("nc-language", null);
  let lang = ["fr","en"].includes(savedLanguage) ? savedLanguage : (navigator.language.startsWith("fr") ? "fr" : "en");
  function tr(text) { return lang === "en" ? english[text] ?? text : text; }
  function copyCount(n) {
    if (lang === "en") return n + (n === 1 ? " copy" : " copies");
    return n + (n > 1 ? " exemplaires" : " exemplaire");
  }
  function updateLanguage() {
    document.documentElement.lang = lang;
    for (const button of document.querySelectorAll("[data-language]")) {
      button.setAttribute("aria-pressed", String(button.dataset.language === lang));
    }
    const footer = document.querySelector("footer");
    footer.firstChild.textContent = "Night City Collector · " + (lang === "en" ? "Demo with fictional cards" : "Démo avec cartes fictives") + " · ";
    footer.querySelector("a").textContent = lang === "en" ? "Credits" : "Crédits";
  }
  function setLanguage(value) {
    if (!["en","fr"].includes(value) || value === lang) return;
    lang = value;
    localStorage.setItem("nc-language", JSON.stringify(lang));
    updateLanguage();
    render();
  }
  var $ = (id) => document.getElementById(id);
  var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const cardName = id => CARD_BY_ID[id].displayName;
  function read(k, f) {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? f;
    } catch {
      return f;
    }
  }
  var owned = read("ncc-demo-binder-owned-1", {});
  var page = 2;
  var filter = "";
  var button = (name, fn, cls = "") => '<button class="' + cls + '" onclick="' + fn + '">' + esc(name) + "</button>";
  var pocketsPerPage = 9;
  var spreadSize = pocketsPerPage * 2;
  var byPrinting = new Map(printings_default.map((p) => [p.id, p]));
  var catalogue = [...CARDS].sort((a, b) => a.set.localeCompare(b.set) || a.number.localeCompare(b.number, "fr", { numeric: true }) || a.id.localeCompare(b.id)).flatMap((card) => printings_default.filter((p) => p.base === card.id));
  function edition(p) {
    if (lang === "en") return p.edition;
    return p.edition.replace(/Retail/g, "édition standard").replace(/Beta/g, "bêta");
  }
  function printingLabel(p) {
    return [cardName(p.base), p.code, tr(p.rarity), edition(p)].join(" · ");
  }
  function printingImage(p) {
    return '<div class="demo-card-art" aria-hidden="true"><span>' +
      esc(p.code) + '</span><strong>' + esc(cardName(p.base)) + '</strong></div>';
  }
  var sheet = 0;
  var visibleCards = catalogue;
  var openedPocket = null;
  var pageMotion = null;
  var quantity = (id) => owned[id] || 0;
  var normalize = (value) => value.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var covers = {
    violet: ["Violet", "#B026FF"],
    rose: ["Rose", "#FF2DAA"],
    turquoise: ["Turquoise", "#00FFD5"],
    jaune: ["Jaune", "#FFF200"],
    noir: ["Noir", "#111111"]
  };
  var legacyCovers = { petrole: "turquoise", bordeaux: "rose", cobalt: "violet", ambre: "jaune", prune: "violet", graphite: "noir" };
  function resolveCover(key) {
    if (typeof key !== "string") return;
    if (Object.hasOwn(covers, key)) return key;
    if (Object.hasOwn(legacyCovers, key)) return legacyCovers[key];
  }
  var cover = resolveCover(read("ncc-demo-binder-cover-1", "violet")) ?? "violet";
  function coverPicker() {
    const options = Object.entries(covers).map(([key, [name]]) =>
      '<option value="' + key + '"' + (key === cover ? ' selected' : '') + '>' + tr(name) + '</option>'
    ).join("");
    return '<label class="cover-picker">' + tr("Couverture") + ' <select onchange="nc.setCover(this.value)">' + options + '</select></label>';
  }
  function setCover(key) {
    if (!Object.hasOwn(covers, key)) return;
    cover = key;
    localStorage.setItem("ncc-demo-binder-cover-1", JSON.stringify(key));
    $("binder").style.setProperty("--cover", covers[key][1]);
    $("cover-options").querySelector("select").value = key;
  }
  function exportBinder() {
    const payload = { format: "ncc-demo-collection", version: 1, cover, owned: Object.fromEntries(catalogue.filter((p) => quantity(p.id) > 0).map((p) => [p.id, quantity(p.id)])) };
    const json = JSON.stringify(payload, null, 2);
    if (window.AndroidCollection) {
      window.AndroidCollection.save(json);
      return;
    }
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "collection-night-city.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 3e4);
  }
  async function importBinder(input) {
    const file = input.files?.[0];
    if (!file) return;
    try {
      if (file.size > 2e6) throw Error();
      const data = JSON.parse(await file.text());
      const importedCover = resolveCover(data.cover);
      if (data.format !== "ncc-demo-collection" || data.version !== 1 || !importedCover || !data.owned || typeof data.owned !== "object" || Array.isArray(data.owned)) throw Error();
      const entries = Object.entries(data.owned);
      if (entries.some(([key, n]) => !byPrinting.has(key) || !Number.isSafeInteger(n) || n < 0)) throw Error();
      if (!window.confirm(tr("Remplacer les quantités et la couverture de ce classeur par la sauvegarde (") + entries.filter(([, n]) => n > 0).length + " " + tr("versions possédées) ?") + "")) return;
      const quantities = Object.fromEntries(entries);
      localStorage.setItem("ncc-demo-binder-owned-1", JSON.stringify(quantities));
      owned = quantities;
      cover = importedCover;
      localStorage.setItem("ncc-demo-binder-cover-1", JSON.stringify(cover));
      render();
      $("transfer-status").textContent = tr("Collection importée.");
    } catch {
      $("transfer-status").textContent = tr("Importation impossible. Vérifie le fichier de sauvegarde et le stockage du navigateur.");
    } finally {
      input.value = "";
    }
  }
  let ownership = "all";
  function ownershipPicker() {
    const choices = { all: "Toutes", owned: "Possédées", missing: "Manquantes" };
    const options = Object.entries(choices).map(([key, label]) =>
      '<option value="' + key + '"' + (key === ownership ? ' selected' : '') + '>' + tr(label) + '</option>'
    ).join("");
    return '<label class="cover-picker">' + tr("Afficher") + ' <select onchange="nc.setOwnership(this.value)">' + options + '</select></label>';
  }
  function setOwnership(value) {
    ownership = value;
    sheet = 0;
    search(filter);
  }
  function collection() {
    return '<div class="folio-heading"><h1>Collection</h1><small id="owned-count"></small></div><div class="folio-tools"><label>' + tr("Rechercher une carte") + ' <input type="search" id="search" placeholder="' + tr("Nom, rareté, édition ou référence") + '" value="' + esc(filter) + '" oninput="nc.search(this.value)"></label>' + ownershipPicker() + '<div id="cover-options">' + coverPicker() + '</div><div id="folio-nav"></div></div><div class="binder" style="--cover:' + covers[cover][1] + '" id="binder" tabindex="0" aria-label="' + tr("Classeur de cartes") + '"><div class="spread" id="list"></div></div><div class="binder-actions"><button onclick="nc.exportBinder()">' + tr("Exporter ma collection") + '</button> <button onclick="document.getElementById(&#39;binder-import&#39;).click()">' + tr("Importer une sauvegarde") + '</button><input id="binder-import" type="file" accept=".json,application/json" hidden onchange="nc.importBinder(this)"><span id="transfer-status" role="status"></span></div>';
  }
  function pocket(c) {
    const n = quantity(c.id);
    return '<button class="pocket ' + (n ? "" : "missing") + '" data-id="' + c.id + '" aria-label="' + esc(printingLabel(c) + ", " + copyCount(n)) + `" onclick="nc.openPocket('` + c.id + `')">` + printingImage(c) + '<small class="print-code">' + esc(c.code) + '</small><span aria-hidden="true">×' + n + "</span></button>";
  }
  function leafContent(pageIndex) {
    const start = pageIndex * pocketsPerPage;
    const slice = visibleCards.slice(start, start + pocketsPerPage);
    return '<section class="folio-page" aria-label="Page ' + (pageIndex + 1) + '"><div class="sleeve">' + slice.map(pocket).join("") + '<i class="empty-pocket" aria-hidden="true"></i>'.repeat(pocketsPerPage - slice.length) + '</div><small class="folio-number">' + (pageIndex + 1) + "</small></section>";
  }
  function sheetContent() {
    if (!visibleCards.length) return "<p>" + tr("Aucune carte trouvée.") + "</p>";
    return leafContent(sheet * 2) + leafContent(sheet * 2 + 1);
  }
  function refreshFolio() {
    const pages = Math.ceil(visibleCards.length / spreadSize);
    $("list").innerHTML = sheetContent();
    $("owned-count").textContent = catalogue.filter((c) => quantity(c.id) > 0).length + " / " + catalogue.length + " " + tr("versions possédées") + "";
    $("folio-nav").innerHTML = '<button aria-label="' + tr("Page précédente") + '" onclick="nc.turn(-1)" ' + (sheet === 0 ? "disabled" : "") + '>\u2039</button><span role="status">' + (pages ? "Pages " + (sheet * 2 + 1) + "\u2013" + (sheet * 2 + 2) + " / " + pages * 2 : tr("0 résultat")) + '</span><button aria-label="' + tr("Page suivante") + '" onclick="nc.turn(1)" ' + (sheet + 1 >= pages ? "disabled" : "") + ">\u203A</button>";
  }
  function search(value) {
    if (value !== filter) sheet = 0;
    filter = value;
    const words = normalize(value.trim()).split(/\s+/).filter(Boolean);
    visibleCards = catalogue.filter((p) => {
      if (ownership === "owned" && !quantity(p.id)) return false;
      if (ownership === "missing" && quantity(p.id)) return false;
      const text = normalize(printingLabel(p) + " " + CARD_BY_ID[p.base].displayName + " " + p.edition);
      return words.every((word) => text.includes(word));
    });
    sheet = Math.min(sheet, Math.max(0, Math.ceil(visibleCards.length / spreadSize) - 1));
    pageMotion?.cancel();
    refreshFolio();
  }
  function turn(step) {
    const next = sheet + step;
    if (page !== 2 || pageMotion || next < 0 || next * spreadSize >= visibleCards.length) return;
    const previous = sheet;
    sheet = next;
    refreshFolio();
    const binder = $("binder");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !binder.animate) return;
    const leaf = document.createElement("div");
    leaf.className = "page-turn " + (step > 0 ? "forward" : "backward");
    leaf.inert = true;
    leaf.setAttribute("aria-hidden", "true");
    const rightward = step < 0;
    const front = leafContent(previous * 2 + (rightward ? 0 : 1));
    const back = leafContent(sheet * 2 + (rightward ? 1 : 0));
    leaf.innerHTML = '<div class="paper-face">' + front + '</div><div class="paper-face reverse">' + back + "</div>";
    $("list").innerHTML = rightward ? leafContent(sheet * 2) + leafContent(previous * 2 + 1) : leafContent(previous * 2) + leafContent(sheet * 2 + 1);
    binder.append(leaf);
    const animation = leaf.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(" + (rightward ? 180 : -180) + "deg)" }], { duration: 440, easing: "ease-in-out", fill: "both" });
    pageMotion = animation;
    animation.finished.catch(() => {
    }).finally(() => {
      leaf.remove();
      pageMotion = null;
      if (page === 2 && binder === $("binder")) $("list").innerHTML = sheetContent();
    });
  }
  function openPocket(id) {
    const printing = byPrinting.get(id);
    if (!printing) return;
    openedPocket = id;
    const modal = $("modal");
    modal.innerHTML = '<div class="pocket-detail">' + printingImage(printing) + "</div><h2>" + esc(cardName(printing.base)) + "</h2><p>" + esc(edition(printing) + " · " + tr(printing.rarity) + " · " + printing.code) + "</p>" + '<div class="quantity-controls"><button id="remove-copy" aria-label="' + tr("Retirer un exemplaire") + '" onclick="nc.qty(-1)">\u22121</button><span id="copy-count" aria-live="polite"></span><button aria-label="' + tr("Ajouter un exemplaire") + '" onclick="nc.qty(1)">+1</button></div>' + button(tr("Fermer"), "nc.close()");
    updatePocket();
    modal.showModal();
  }
  function updatePocket() {
    const n = quantity(openedPocket);
    $("copy-count").textContent = copyCount(n);
    $("remove-copy").disabled = n === 0;
    $("modal").querySelector(".pocket-detail").classList.toggle("missing", n === 0);
  }
  function qty(delta) {
    if (!openedPocket || !$("modal").open || page !== 2 || Math.abs(delta) !== 1) return;
    owned[openedPocket] = Math.max(0, quantity(openedPocket) + delta);
    localStorage.setItem("ncc-demo-binder-owned-1", JSON.stringify(owned));
    updatePocket();
    search(filter);
  }
  var swipe = null;
  var swallowSwipeClick = false;
  document.addEventListener("pointerdown", (e) => {
    if (e.isPrimary && e.button === 0 && e.target.closest("#binder")) swipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  document.addEventListener("pointercancel", () => {
    swipe = null;
  });
  document.addEventListener("pointerup", (e) => {
    if (!swipe || swipe.id !== e.pointerId) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    swallowSwipeClick = true;
    setTimeout(() => swallowSwipeClick = false, 0);
    turn(dx < 0 ? 1 : -1);
  });
  document.addEventListener("click", (e) => {
    if (swallowSwipeClick && e.target.closest("#binder")) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (!e.target.closest("#binder") || !["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    turn(e.key === "ArrowRight" ? 1 : -1);
  });
  function render() {
    $("app").innerHTML = collection();
    search(filter);
  }
  const cardDialog = $("modal");
  function isBackdrop(event) {
    if (event.target !== cardDialog) return false;
    const rect = cardDialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX >= rect.right ||
      event.clientY < rect.top || event.clientY >= rect.bottom;
  }
  let pressedBackdrop = false;
  cardDialog.addEventListener("pointerdown", event => {
    pressedBackdrop = event.isPrimary && event.button === 0 && isBackdrop(event);
  });
  cardDialog.addEventListener("click", event => {
    if (pressedBackdrop && isBackdrop(event)) cardDialog.close();
    pressedBackdrop = false;
  });
  window.nc = { setLanguage, search, setOwnership, turn, qty, openPocket, setCover, exportBinder, importBinder, close: () => $("modal").close() };
  updateLanguage();
  render();
})();
