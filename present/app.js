(function () {
  const yen = (n) => (n == null ? "要確認" : n.toLocaleString("ja-JP") + "円");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ICON = { "ボトル": "🫖", "ランタン": "🏮", "ヘッドランプ": "🔦", "ウェア小物": "🧣", "食器": "☕" };

  // 楽天アフィリエイトID（ほかのページと同じ）
  const RAKUTEN_AFF_ID = "59502494.8a113493.59502495.49954f2c";
  function rakutenAff(url) {
    if (!RAKUTEN_AFF_ID || url.indexOf("hb.afl.rakuten.co.jp") !== -1) return url;
    return "https://hb.afl.rakuten.co.jp/ichiba/" + RAKUTEN_AFF_ID + "/?pc=" + encodeURIComponent(url) + "&link_type=hybrid_url";
  }
  const rakutenUrl = (t) => rakutenAff(t.links.rakuten || "https://search.rakuten.co.jp/search/mall/" + encodeURIComponent(t.search) + "/");

  // 楽天の画像は楽天のアフィリエイトリンクで囲む（楽天の画像を使うときのルール）
  const isRakutenImage = (src) => /(^|\/\/)[^/]*\.rakuten\.co\.jp\//.test(src);
  function thumb(t, cls) {
    const src = t.image || "img/" + t.id + ".webp";
    const inner = '<img src="' + esc(src) + '" alt="' + esc(t.brand + " " + t.name) + '" loading="lazy" width="400" height="400" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="ph" aria-hidden="true">' + (ICON[t.genre] || "🎁") + "</span>";
    if (t.image && isRakutenImage(t.image)) {
      return '<a class="' + cls + '" href="' + esc(rakutenUrl(t)) + '" target="_blank" rel="nofollow sponsored noopener">' + inner + "</a>";
    }
    return '<span class="' + cls + '">' + inner + "</span>";
  }
  function buyLinks(t) {
    const amazon = t.links.amazon || "https://www.amazon.co.jp/s?k=" + encodeURIComponent(t.search);
    return '<a class="btn btn-amazon" href="' + esc(amazon) + '" target="_blank" rel="nofollow sponsored noopener">Amazon</a>' +
      '<a class="btn btn-rakuten" href="' + esc(rakutenUrl(t)) + '" target="_blank" rel="nofollow sponsored noopener">楽天</a>';
  }
  const priceCell = (t) => yen(t.price) + (t.priceNote ? '<small class="sub">' + esc(t.priceNote) + "</small>" : "");
  const weightCell = (t) => (t.weight == null ? "未確認" : "約" + t.weight + " g") + (t.weightNote ? '<small class="sub">' + esc(t.weightNote) + "</small>" : "");
  const specCell = (t) => "<strong>" + esc(t.spec) + "</strong>" + '<small class="sub">' + esc(t.spec2) + (t.specNote ? "<br>※" + esc(t.specNote) : "") + "</small>";
  const tagList = (t) => t.tags.map((x) => '<span class="tag">' + esc(x) + "</span>").join("");
  const model = (t) => '<div class="model">' + thumb(t, "thumb") + '<span class="model-name"><span class="brand">' + esc(t.brand) + "</span><strong>" + esc(t.name) + "</strong></span></div>";

  const state = { sort: "price-asc", genre: "all" };
  function render() {
    const sorters = {
      "price-asc": (a, b) => (a.price ?? 1e12) - (b.price ?? 1e12),
      "price-desc": (a, b) => (b.price ?? -1) - (a.price ?? -1),
      "weight-asc": (a, b) => (a.weight ?? 1e12) - (b.weight ?? 1e12)
    };
    const list = GIFTS.filter((t) => state.genre === "all" || t.genre === state.genre).sort(sorters[state.sort]);
    document.getElementById("count").textContent = list.length + "商品";
    document.getElementById("giftBody").innerHTML = list.map((t) =>
      "<tr><td>" + model(t) + "</td>" +
      "<td>" + esc(t.genre) + "</td>" +
      '<td class="spec">' + specCell(t) + "</td>" +
      '<td class="num wt">' + weightCell(t) + "</td>" +
      '<td class="num price">' + priceCell(t) + "</td>" +
      '<td class="buy">' + buyLinks(t) + "</td></tr>"
    ).join("");
    document.getElementById("giftCards").innerHTML = list.map((t) =>
      '<article class="card">' + thumb(t, "card-img") +
      '<div class="card-head"><span class="brand">' + esc(t.brand) + "</span><h3>" + esc(t.name) + '</h3><div class="tags">' + tagList(t) + "</div></div>" +
      '<p class="point">' + esc(t.point) + "</p>" +
      '<dl class="specs">' +
      "<div><dt>ジャンル</dt><dd>" + esc(t.genre) + "</dd></div>" +
      "<div><dt>おもな性能</dt><dd>" + esc(t.spec) + "</dd></div>" +
      "<div><dt>重さ</dt><dd>" + (t.weight == null ? "未確認" : "約" + t.weight + " g") + "</dd></div>" +
      "<div><dt>そのほか</dt><dd>" + esc(t.spec2) + "</dd></div>" +
      "</dl>" +
      '<p class="card-price">' + priceCell(t) + "</p>" +
      '<div class="buy">' + buyLinks(t) + "</div></article>"
    ).join("");
  }

  function renderSources() {
    document.getElementById("sources").innerHTML = GIFTS.map((t) =>
      "<li><strong>" + esc(t.brand + " " + t.name) + "</strong>：" +
      t.src.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>").join("／") + "</li>"
    ).join("");
  }

  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  document.getElementById("genre").addEventListener("change", (e) => { state.genre = e.target.value; render(); });
  render();
  renderSources();
  // 各商品の特徴の下の購入欄。moshimo.js にかんたんリンクのコードがあればそれを出し、なければ今までのボタン
  const MSM = typeof MOSHIMO === "object" ? MOSHIMO : {};
  document.querySelectorAll("[data-buy]").forEach((el) => {
    const t = GIFTS.find((x) => x.id === el.dataset.buy);
    if (!t) return;
    const code = (MSM[t.id] || "").trim();
    if (!code) {
      el.innerHTML = '<span class="card-price" style="margin:0 8px 0 0">' + priceCell(t) + "</span>" + buyLinks(t);
      return;
    }
    // かんたんリンクのコードは書きかえずにそのまま入れる（中の script も動くように createContextualFragment を使う）
    el.classList.add("buy-msm");
    el.innerHTML = '<p class="msm-price">楽天のリンク先ショップの価格：' + priceCell(t) + "（" + esc(CHECKED) + "時点）</p>";
    const box = document.createElement("div");
    box.className = "msm-wrap";
    el.appendChild(box);
    box.appendChild(document.createRange().createContextualFragment(code));
  });
  document.querySelectorAll(".checked-date").forEach((el) => (el.textContent = CHECKED));
})();
