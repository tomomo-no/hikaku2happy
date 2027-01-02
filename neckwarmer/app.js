(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // 楽天の画像は楽天のアフィリエイトリンクで囲む（楽天の画像を使うときのルール）
  const isRakutenImage = (src) => /(^|\/\/)[^/]*\.rakuten\.co\.jp\//.test(src) || /(^|\/\/)[^/]*\.r10s\.jp\//.test(src);
  function thumb(item, cls, icon) {
    const src = item.image || "img/" + item.id + ".webp";
    const inner = '<img src="' + esc(src) + '" alt="' + esc(item.brand + " " + item.name) + '" loading="lazy" width="400" height="400" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="ph" aria-hidden="true">' + icon + "</span>";
    if (item.image && isRakutenImage(item.image) && !item.noRakuten) {
      const url = rakutenAff(item.links.rakuten || "https://search.rakuten.co.jp/search/mall/" + encodeURIComponent(item.search) + "/");
      return '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="nofollow sponsored noopener">' + inner + "</a>";
    }
    return '<span class="' + cls + '">' + inner + "</span>";
  }

  const RAKUTEN_AFF_ID = "59502494.8a113493.59502495.49954f2c";
  function rakutenAff(url) {
    if (!RAKUTEN_AFF_ID || url.indexOf("hb.afl.rakuten.co.jp") !== -1) return url;
    return "https://hb.afl.rakuten.co.jp/ichiba/" + RAKUTEN_AFF_ID + "/?pc=" + encodeURIComponent(url) + "&link_type=hybrid_url";
  }
  // 楽天で取り扱いのない商品（noRakuten）は、楽天ボタンの代わりに公式サイトのボタンを出す
  function buyLinks(item) {
    const q = encodeURIComponent(item.search);
    const amazon = item.links.amazon; // Amazonのリンク（もしも等）がない商品はボタンを出さない
    let html = amazon ? '<a class="btn btn-amazon" href="' + esc(amazon) + '" target="_blank" rel="nofollow sponsored noopener">Amazon</a>' : "";
    if (!item.noRakuten) {
      const rakuten = rakutenAff(item.links.rakuten || "https://search.rakuten.co.jp/search/mall/" + q + "/");
      html += '<a class="btn btn-rakuten" href="' + esc(rakuten) + '" target="_blank" rel="nofollow sponsored noopener">楽天</a>';
    } else if (item.official) {
      html += '<a class="btn btn-shop" href="' + esc(item.official) + '" target="_blank" rel="nofollow noopener">公式サイト</a>';
    }
    return html;
  }
  const priceCell = (t) => priceHTML(t); // /price.js
  const srcLinks = (t) => t.src.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>").join("／");
  const tagList = (t) => t.tags.map((x) => '<span class="tag">' + esc(x) + "</span>").join("");
  const model = (t, icon) => '<div class="model">' + thumb(t, "thumb", icon) + '<span class="model-name"><span class="brand">' + esc(t.brand) + "</span><strong>" + esc(t.name) + "</strong></span></div>";
  const weightText = (t) => (t.weight == null ? "未確認" : t.weight + "g");
  const matCell = (t) => esc(t.material) + (t.materialNote ? '<small class="sub">' + esc(t.materialNote) + "</small>" : "");
  const weightCell = (t) => weightText(t) + (t.weightNote ? '<small class="sub">' + esc(t.weightNote) + "</small>" : "");
  const ICONS = { neck: "🧣", beanie: "🧶" };
  const KINDS = { neck: "ネックウォーマー", beanie: "ニット帽" };

  const state = { sort: "kind-asc", kind: "すべて" };
  const CHIPS = ["すべて", "neck", "beanie"];
  const chipLabel = (v) => (v === "すべて" ? v : KINDS[v]);
  const ORDER = { neck: 0, beanie: 1 };

  function render() {
    const sorters = {
      "kind-asc": (a, b) => ORDER[a.kind] - ORDER[b.kind] || (a.price ?? 1e12) - (b.price ?? 1e12),
      "price-asc": (a, b) => (a.price ?? 1e12) - (b.price ?? 1e12),
      "weight-asc": (a, b) => (a.weight ?? 1e12) - (b.weight ?? 1e12)
    };
    const list = ITEMS.filter((t) => state.kind === "すべて" || t.kind === state.kind).sort(sorters[state.sort]);
    document.getElementById("count").textContent = list.length + "モデル";
    document.getElementById("itemBody").innerHTML = list.map((p) =>
      "<tr><td>" + model(p, ICONS[p.kind]) + "</td>" +
      '<td><span class="lv lv-' + esc(p.kind) + '">' + esc(KINDS[p.kind]) + "</span></td>" +
      "<td>" + matCell(p) + "</td>" +
      '<td class="num">' + weightCell(p) + "</td>" +
      "<td>" + esc(p.feature) + "</td>" +
      '<td class="num price">' + priceCell(p) + "</td>" +
      '<td class="buy">' + buyLinks(p) + "</td></tr>"
    ).join("");
    document.getElementById("itemCards").innerHTML = list.map((p) =>
      '<article class="card">' + thumb(p, "card-img", ICONS[p.kind]) +
      '<div class="card-head"><span class="brand">' + esc(p.brand) + "</span><h3>" + esc(p.name) + '</h3><div class="tags">' + tagList(p) + "</div></div>" +
      '<p class="point">' + esc(p.point) + "</p>" +
      '<dl class="specs">' +
      "<div><dt>種類</dt><dd>" + esc(KINDS[p.kind]) + "</dd></div>" +
      "<div><dt>素材</dt><dd>" + matCell(p) + "</dd></div>" +
      "<div><dt>重さ</dt><dd>" + weightCell(p) + "</dd></div>" +
      "<div><dt>特徴</dt><dd>" + esc(p.feature) + "</dd></div>" +
      "</dl>" +
      '<p class="card-price">' + priceCell(p) + "</p>" +
      '<div class="buy">' + buyLinks(p) + "</div></article>"
    ).join("");
  }

  function chips() {
    const box = document.getElementById("kindChips");
    box.innerHTML = CHIPS.map((u) => '<button type="button" class="chip' + (u === state.kind ? " on" : "") + '" data-v="' + esc(u) + '">' + esc(chipLabel(u)) + "</button>").join("");
    box.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { state.kind = b.dataset.v; chips(); render(); }));
  }

  function itemHTML(p) {
    return '<article class="item" id="item-' + esc(p.id) + '">' +
      '<span class="brand">' + esc(p.brand) + "</span><h3>" + esc(p.name) + "</h3>" +
      "<p>" + esc(p.point) + "</p>" +
      '<div class="pros-cons">' +
      '<div class="pros"><strong>良い点</strong><ul>' + p.pros.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      '<div class="cons"><strong>気になる点</strong><ul>' + p.cons.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      "</div>" +
      '<p class="size-line"><strong>素材：</strong>' + esc(p.materialNote) + "<br><strong>重さ：</strong>" + weightCell(p) + "<br><strong>サイズ：</strong>" + esc(p.sizes) + "</p>" +
      '<p class="for-who"><strong>こんな人におすすめ：</strong>' + esc(p.forWho) + "</p>" +
      '<div class="buy"><span class="card-price" style="margin:0 8px 0 0">' + priceCell(p) + "</span>" + buyLinks(p) + "</div>" +
      "</article>";
  }

  function renderItems() {
    document.getElementById("neckList").innerHTML = ITEMS.filter((p) => p.kind === "neck").map(itemHTML).join("");
    document.getElementById("beanieList").innerHTML = ITEMS.filter((p) => p.kind === "beanie").map(itemHTML).join("");
  }

  function renderSources() {
    document.getElementById("sources").innerHTML = ITEMS.map((t) =>
      "<li><strong>" + esc(t.brand + " " + t.name) + "</strong>：" + srcLinks(t) + "</li>"
    ).join("");
  }

  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  chips();
  render();
  renderItems();
  renderSources();
  document.querySelectorAll(".checked-date").forEach((el) => (el.textContent = CHECKED));
})();
