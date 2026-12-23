(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const un = (v) => (v == null || v === "" ? "未確認" : esc(v));

  function thumb(item, cls, icon) {
    const src = item.image || "img/" + item.id + ".webp";
    const inner = '<img src="' + esc(src) + '" alt="' + esc(item.brand + " " + item.name) + '" loading="lazy" width="400" height="400" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="ph" aria-hidden="true">' + icon + "</span>";
    // 楽天の画像は楽天のアフィリエイトリンクで囲む（楽天の画像を使うときのルール）
    if (/(^|\/\/)[^/]*\.rakuten\.co\.jp\//.test(src)) {
      return '<a class="' + cls + '" href="' + esc(rakutenAff(item.links.rakuten)) + '" target="_blank" rel="nofollow sponsored noopener">' + inner + "</a>";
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
  const priceCell = (t) => priceHTML(t); // /price.js
  const srcLinks = (t) => t.src.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>").join("／");
  const tagList = (t) => t.tags.map((x) => '<span class="tag">' + esc(x) + "</span>").join("");
  const bar = (v, max) => '<span class="bar"><span style="width:' + Math.round((v / max) * 100) + '%"></span></span>';
  const model = (t, icon) => '<div class="model">' + thumb(t, "thumb", icon) + '<span class="model-name"><span class="brand">' + esc(t.brand) + "</span><strong>" + esc(t.name) + "</strong></span></div>";
  const num1 = (n) => (Number.isInteger(n) ? n.toFixed(1) : String(n));
  const kwText = (t) => (t.kwNote ? esc(t.kwNote) : num1(t.kw) + " kW");

  const state = { sort: "kw-asc" };
  function render() {
    const sorters = {
      "kw-asc": (a, b) => a.kw - b.kw,
      "weight-asc": (a, b) => a.weight - b.weight,
      "hours-desc": (a, b) => b.hoursMax - a.hoursMax,
      "price-asc": (a, b) => (a.price ?? 1e12) - (b.price ?? 1e12)
    };
    const list = STOVES.slice().sort(sorters[state.sort]);
    const maxKw = Math.max(...STOVES.map((p) => p.kw));
    document.getElementById("stoveBody").innerHTML = list.map((p) =>
      "<tr><td>" + model(p, "🔥") + "</td>" +
      "<td>" + esc(p.type) + "</td>" +
      '<td class="num"><strong>' + kwText(p) + "</strong>" + bar(p.kw, maxKw) + "</td>" +
      '<td class="num">' + esc(p.hours) + "</td>" +
      '<td class="num">' + num1(p.tank) + " L</td>" +
      '<td class="num">約' + p.weight + " kg</td>" +
      "<td>" + esc(p.placeShort) + "</td>" +
      '<td class="num price">' + priceCell(p) + "</td>" +
      '<td class="buy">' + buyLinks(p) + "</td></tr>"
    ).join("");
    document.getElementById("stoveCards").innerHTML = list.map((p) =>
      '<article class="card">' + thumb(p, "card-img", "🔥") +
      '<div class="card-head"><span class="brand">' + esc(p.brand) + "</span><h3>" + esc(p.name) + '</h3><div class="tags">' + tagList(p) + "</div></div>" +
      '<p class="point">' + esc(p.point) + "</p>" +
      '<dl class="specs">' +
      "<div><dt>タイプ</dt><dd>" + esc(p.type) + "</dd></div>" +
      "<div><dt>出力</dt><dd>" + kwText(p) + "</dd></div>" +
      "<div><dt>燃焼時間</dt><dd>" + esc(p.hours) + "</dd></div>" +
      "<div><dt>タンク</dt><dd>" + num1(p.tank) + " L</dd></div>" +
      "<div><dt>重さ</dt><dd>約" + p.weight + " kg</dd></div>" +
      "<div><dt>使える場所</dt><dd>" + esc(p.placeShort) + "</dd></div>" +
      "</dl>" +
      '<p class="card-price">' + priceCell(p) + "</p>" +
      '<div class="buy">' + buyLinks(p) + "</div></article>"
    ).join("");
  }

  function renderPlaces() {
    document.getElementById("placeBody").innerHTML = STOVES.map((p) =>
      "<tr><td>" + esc(p.brand + " " + p.name) + "</td><td>" + esc(p.place) + "</td></tr>"
    ).join("");
  }

  function renderDetail() {
    document.getElementById("detailBody").innerHTML = STOVES.map((p) =>
      "<tr><td>" + esc(p.brand + " " + p.name) + "</td>" +
      "<td>" + esc(p.size) + "</td>" +
      "<td>" + un(p.ignition) + "</td>" +
      "<td>" + un(p.safety) + "</td>" +
      "<td>" + un(p.room) + "</td></tr>"
    ).join("");
  }

  function renderSources() {
    document.getElementById("sources").innerHTML = STOVES.map((t) =>
      "<li><strong>" + esc(t.brand + " " + t.name) + "</strong>：" + srcLinks(t) + "</li>"
    ).join("");
  }

  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  render();
  renderPlaces();
  renderDetail();
  renderSources();
  document.querySelectorAll("[data-buy]").forEach((el) => {
    const t = STOVES.find((x) => x.id === el.dataset.buy);
    if (t) el.innerHTML = '<span class="card-price" style="margin:0 8px 0 0">' + priceCell(t) + "</span>" + buyLinks(t);
  });
  document.querySelectorAll(".checked-date").forEach((el) => (el.textContent = CHECKED));
})();
