(function () {
  const yen = (n) => (n == null ? "未確認" : n.toLocaleString("ja-JP") + "円");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ICON = { "キャンプ道具": "⛺", "ウェア": "🧥", "バッグ": "🎒" };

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
    if (!t.image) return '<span class="' + cls + ' noimg"><span class="ph" aria-hidden="true">' + (ICON[t.genre] || "🎁") + "</span></span>";
    const inner = '<img src="' + esc(t.image) + '" alt="' + esc(t.brand + " " + t.name) + '" loading="lazy" width="400" height="400" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="ph" aria-hidden="true">' + (ICON[t.genre] || "🎁") + "</span>";
    if (isRakutenImage(t.image) && !t.noRakuten) {
      return '<a class="' + cls + '" href="' + esc(rakutenUrl(t)) + '" target="_blank" rel="nofollow sponsored noopener">' + inner + "</a>";
    }
    return '<span class="' + cls + '">' + inner + "</span>";
  }
  function buyLinks(t) {
    if (t.noRakuten) {
      return t.official ? '<a class="btn btn-shop" href="' + esc(t.official) + '" target="_blank" rel="noopener">公式ページ</a>' : "";
    }
    return '<a class="btn btn-rakuten" href="' + esc(rakutenUrl(t)) + '" target="_blank" rel="nofollow sponsored noopener">楽天</a>';
  }
  const priceCell = (t) => yen(t.price) + (t.priceFrom ? "〜" : "") +
    (t.priceNote ? '<small class="sub">' + esc(t.priceNote) + "</small>" : "");
  const listCell = (t) => (t.listPrice == null ? '<span class="muted">記載なし</span>' :
    yen(t.listPrice) + '<small class="sub">' + esc(t.listLabel) + "</small>");
  const contentsCell = (t) => '<span class="open-tag ' + (t.open ? "is-open" : "is-secret") + '">' + (t.open ? "中身公開" : "一部おまかせ") + "</span>" +
    '<ul class="bag-contents">' + t.contents.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  const periodCell = (t) => "<strong>" + esc(t.status) + "</strong>" +
    '<small class="sub">' + esc(t.period) + "</small>" +
    '<small class="sub">お届け：' + esc(t.delivery) + "</small>";
  const tagList = (t) => t.tags.map((x) => '<span class="tag">' + esc(x) + "</span>").join("");
  const model = (t) => '<div class="model">' + thumb(t, "thumb") + '<span class="model-name"><span class="brand">' + esc(t.brand) + "</span><strong>" + esc(t.name) + "</strong></span></div>";

  const state = { sort: "price-asc", genre: "all", where: "all" };
  function render() {
    const big = 1e12;
    const sorters = {
      "price-asc": (a, b) => (a.price ?? big) - (b.price ?? big),
      "price-desc": (a, b) => (b.price ?? -1) - (a.price ?? -1),
      "deadline": (a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999")
    };
    const list = BAGS
      .filter((t) => state.genre === "all" || t.genre === state.genre)
      .filter((t) => state.where === "all" || (state.where === "rakuten" ? !t.noRakuten : t.noRakuten))
      .sort(sorters[state.sort]);
    document.getElementById("count").textContent = list.length + "件";
    document.getElementById("bagBody").innerHTML = list.map((t) =>
      "<tr><td>" + model(t) + "</td>" +
      '<td class="spec">' + contentsCell(t) + "</td>" +
      '<td class="spec">' + periodCell(t) + "</td>" +
      '<td class="num price">' + priceCell(t) + "</td>" +
      '<td class="num wt">' + listCell(t) + "</td>" +
      '<td class="where">' + esc(t.where) + "</td>" +
      '<td class="buy">' + buyLinks(t) + "</td></tr>"
    ).join("");
    document.getElementById("bagCards").innerHTML = list.map((t) =>
      '<article class="card">' + thumb(t, "card-img") +
      '<div class="card-head"><span class="brand">' + esc(t.brand) + "</span><h3>" + esc(t.name) + '</h3><div class="tags">' + tagList(t) + "</div></div>" +
      '<dl class="specs">' +
      "<div class=\"wide\"><dt>中身</dt><dd>" + contentsCell(t) + "</dd></div>" +
      "<div><dt>状況</dt><dd>" + esc(t.status) + "</dd></div>" +
      "<div><dt>販売期間</dt><dd>" + esc(t.period) + "</dd></div>" +
      "<div><dt>お届け</dt><dd>" + esc(t.delivery) + "</dd></div>" +
      "<div><dt>くらべる価格</dt><dd>" + (t.listPrice == null ? "記載なし" : yen(t.listPrice) + "（" + esc(t.listLabel) + "）") + "</dd></div>" +
      "<div class=\"wide\"><dt>買える場所</dt><dd>" + esc(t.where) + "</dd></div>" +
      "</dl>" +
      '<p class="card-price">' + priceCell(t) + "</p>" +
      '<div class="buy">' + buyLinks(t) + "</div></article>"
    ).join("");
  }

  function renderSources() {
    document.getElementById("sources").innerHTML = BAGS.map((t) =>
      "<li><strong>" + esc(t.brand + " " + t.name) + "</strong>：" +
      t.src.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>").join("／") + "</li>"
    ).join("");
  }

  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  document.getElementById("genre").addEventListener("change", (e) => { state.genre = e.target.value; render(); });
  document.getElementById("where").addEventListener("change", (e) => { state.where = e.target.value; render(); });
  render();
  renderSources();
  // 各福袋の紹介の下の購入欄（価格と確認日を一緒に出す）
  document.querySelectorAll("[data-buy]").forEach((el) => {
    const t = BAGS.find((x) => x.id === el.dataset.buy);
    if (!t) return;
    el.innerHTML = '<span class="card-price" style="margin:0 8px 0 0">' + priceCell(t) + '<small class="sub">（' + esc(CHECKED) + "時点）</small></span>" + buyLinks(t);
  });
  document.querySelectorAll(".checked-date").forEach((el) => (el.textContent = CHECKED));
})();
