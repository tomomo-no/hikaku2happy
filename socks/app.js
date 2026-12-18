(function () {
  const yen = (n) => (n == null ? "要確認" : "約" + n.toLocaleString("ja-JP") + "円");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // 楽天の画像は楽天のアフィリエイトリンクで囲む（楽天の画像を使うときのルール）
  const isRakutenImage = (src) => /(^|\/\/)[^/]*\.rakuten\.co\.jp\//.test(src) || /(^|\/\/)[^/]*\.r10s\.jp\//.test(src);
  function thumb(item, cls, icon) {
    const src = item.image || "img/" + item.id + ".webp";
    const inner = '<img src="' + esc(src) + '" alt="' + esc(item.brand + " " + item.name) + '" loading="lazy" width="400" height="400" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="ph" aria-hidden="true">' + icon + "</span>";
    if (item.image && isRakutenImage(item.image)) {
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
  function buyLinks(item) {
    const q = encodeURIComponent(item.search);
    const amazon = item.links.amazon; // Amazonのリンク（もしも等）がない商品はボタンを出さない
    const rakuten = rakutenAff(item.links.rakuten || "https://search.rakuten.co.jp/search/mall/" + q + "/");
    return (amazon ? '<a class="btn btn-amazon" href="' + esc(amazon) + '" target="_blank" rel="nofollow sponsored noopener">Amazon</a>' : "") +
      '<a class="btn btn-rakuten" href="' + esc(rakuten) + '" target="_blank" rel="nofollow sponsored noopener">楽天</a>';
  }
  const priceCell = (t) => yen(t.price) + (t.priceNote ? '<small class="sub">' + esc(t.priceNote) + "</small>" : "");
  const srcLinks = (t) => t.src.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>").join("／");
  const tagList = (t) => t.tags.map((x) => '<span class="tag">' + esc(x) + "</span>").join("");
  const model = (t, icon) => '<div class="model">' + thumb(t, "thumb", icon) + '<span class="model-name"><span class="brand">' + esc(t.brand) + "</span><strong>" + esc(t.name) + "</strong></span></div>";
  const weightText = (t) => (t.weight == null ? "未確認" : t.weight + "g");
  const heightText = (t) => (t.height == null ? "未確認" : "約" + t.height + "cm");
  const heightCell = (t) => heightText(t) + (t.heightNote ? '<small class="sub">' + esc(t.heightNote) + "</small>" : "");
  const woolCell = (t) => (t.wool == null ? "未確認" : t.wool + "%") + (t.woolNote ? '<small class="sub">' + esc(t.woolNote) + "</small>" : "");
  const weightCell = (t) => weightText(t) + (t.weightNote ? '<small class="sub">' + esc(t.weightNote) + "</small>" : "");
  const ICON = "🧦";
  const LEVELS = { camp: "雪遊び・冬キャンプ", low: "雪の低山ハイク", alpine: "冬山登山" };

  const state = { sort: "level-asc", level: "すべて" };
  const CHIPS = ["すべて", "camp", "low", "alpine"];
  const chipLabel = (v) => (v === "すべて" ? v : LEVELS[v]);
  const ORDER = { camp: 0, low: 1, alpine: 2 };

  function render() {
    const sorters = {
      "level-asc": (a, b) => ORDER[a.level] - ORDER[b.level] || (a.price ?? 1e12) - (b.price ?? 1e12),
      "price-asc": (a, b) => (a.price ?? 1e12) - (b.price ?? 1e12),
      "height-desc": (a, b) => (b.height ?? -1) - (a.height ?? -1)
    };
    const list = SOCKS.filter((t) => state.level === "すべて" || t.level === state.level).sort(sorters[state.sort]);
    document.getElementById("count").textContent = list.length + "モデル";
    document.getElementById("sockBody").innerHTML = list.map((p) =>
      "<tr><td>" + model(p, ICON) + "</td>" +
      '<td><span class="lv lv-' + esc(p.level) + '">' + esc(LEVELS[p.level]) + '</span><small class="sub">' + esc(p.use) + "</small></td>" +
      "<td>" + esc(p.thickness) + "</td>" +
      "<td>" + heightCell(p) + "</td>" +
      '<td class="num">' + woolCell(p) + "</td>" +
      '<td class="num price">' + priceCell(p) + "</td>" +
      '<td class="buy">' + buyLinks(p) + "</td></tr>"
    ).join("");
    document.getElementById("sockCards").innerHTML = list.map((p) =>
      '<article class="card">' + thumb(p, "card-img", ICON) +
      '<div class="card-head"><span class="brand">' + esc(p.brand) + "</span><h3>" + esc(p.name) + '</h3><div class="tags">' + tagList(p) + "</div></div>" +
      '<p class="point">' + esc(p.point) + "</p>" +
      '<dl class="specs">' +
      "<div><dt>向いている所</dt><dd>" + esc(LEVELS[p.level]) + '<small class="sub">' + esc(p.use) + "</small></dd></div>" +
      "<div><dt>厚さ</dt><dd>" + esc(p.thickness) + "</dd></div>" +
      "<div><dt>高さ</dt><dd>" + heightCell(p) + "</dd></div>" +
      "<div><dt>ウール</dt><dd>" + woolCell(p) + "</dd></div>" +
      "</dl>" +
      '<p class="card-price">' + priceCell(p) + "</p>" +
      '<div class="buy">' + buyLinks(p) + "</div></article>"
    ).join("");
  }

  function chips() {
    const box = document.getElementById("levelChips");
    box.innerHTML = CHIPS.map((u) => '<button type="button" class="chip' + (u === state.level ? " on" : "") + '" data-v="' + esc(u) + '">' + esc(chipLabel(u)) + "</button>").join("");
    box.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { state.level = b.dataset.v; chips(); render(); }));
  }

  function renderItems() {
    document.getElementById("itemList").innerHTML = SOCKS.map((p) =>
      '<article class="item" id="item-' + esc(p.id) + '">' +
      '<span class="brand">' + esc(p.brand) + "</span><h3>" + esc(p.name) + "</h3>" +
      "<p>" + esc(p.point) + "</p>" +
      '<div class="pros-cons">' +
      '<div class="pros"><strong>良い点</strong><ul>' + p.pros.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      '<div class="cons"><strong>気になる点</strong><ul>' + p.cons.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      "</div>" +
      '<p class="size-line"><strong>重さ：</strong>' + weightCell(p) + "<br><strong>サイズ：</strong>" + esc(p.sizes) + "</p>" +
      '<p class="for-who"><strong>こんな人におすすめ：</strong>' + esc(p.forWho) + "</p>" +
      '<div class="buy"><span class="card-price" style="margin:0 8px 0 0">' + priceCell(p) + "</span>" + buyLinks(p) + "</div>" +
      "</article>"
    ).join("");
  }

  function renderInner() {
    const p = INNER;
    document.getElementById("innerBuy").innerHTML = '<span class="card-price" style="margin:0 8px 0 0">' + priceCell(p) + "</span>" + buyLinks(p);
  }

  function renderSources() {
    document.getElementById("sources").innerHTML = SOCKS.concat([INNER]).map((t) =>
      "<li><strong>" + esc(t.brand + " " + t.name) + "</strong>：" + srcLinks(t) + "</li>"
    ).join("");
  }

  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  chips();
  render();
  renderItems();
  renderInner();
  renderSources();
  document.querySelectorAll(".checked-date").forEach((el) => (el.textContent = CHECKED));
})();
