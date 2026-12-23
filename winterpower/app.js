(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const un = (v) => (v == null || v === "" ? "未確認" : esc(v));
  // 電気毛布を「定格のワット数で使い続けた」ときの時間の目安（いちばん短いケース）
  // 0.8 ＝ ACに変換するときのロスや、寒さで使える量が減る分を見込んだ目安の係数
  const hours = (wh, w) => Math.floor((wh * 0.8) / w * 10) / 10;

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

  // ===== ポータブル電源 =====
  const state = { sort: "wh-asc" };
  function renderPowers() {
    const sorters = {
      "wh-asc": (a, b) => a.wh - b.wh,
      "weight-asc": (a, b) => a.weight - b.weight,
      "price-asc": (a, b) => (a.price ?? 1e12) - (b.price ?? 1e12)
    };
    const list = POWERS.slice().sort(sorters[state.sort]);
    const maxWh = Math.max(...POWERS.map((p) => p.wh));
    document.getElementById("powerBody").innerHTML = list.map((p) =>
      "<tr><td>" + model(p, "🔋") + "</td>" +
      '<td class="num"><strong>' + p.wh.toLocaleString() + " Wh</strong>" + bar(p.wh, maxWh) + "</td>" +
      '<td class="num">約' + hours(p.wh, 55) + "時間</td>" +
      '<td class="num">' + p.output.toLocaleString() + " W</td>" +
      '<td class="num">約' + p.weight + " kg</td>" +
      "<td>" + un(p.battery) + "</td>" +
      "<td>" + un(p.charge) + "</td>" +
      '<td class="num price">' + priceCell(p) + "</td>" +
      '<td class="buy">' + buyLinks(p) + "</td></tr>"
    ).join("");
    document.getElementById("powerCards").innerHTML = list.map((p) =>
      '<article class="card">' + thumb(p, "card-img", "🔋") +
      '<div class="card-head"><span class="brand">' + esc(p.brand) + "</span><h3>" + esc(p.name) + '</h3><div class="tags">' + tagList(p) + "</div></div>" +
      '<p class="point">' + esc(p.point) + "</p>" +
      '<dl class="specs">' +
      "<div><dt>容量</dt><dd>" + p.wh.toLocaleString() + " Wh</dd></div>" +
      "<div><dt>55W毛布の目安</dt><dd>約" + hours(p.wh, 55) + "時間</dd></div>" +
      "<div><dt>定格出力</dt><dd>" + p.output.toLocaleString() + " W</dd></div>" +
      "<div><dt>重さ</dt><dd>約" + p.weight + " kg</dd></div>" +
      "<div><dt>電池</dt><dd>" + un(p.battery) + "</dd></div>" +
      "<div><dt>充電時間</dt><dd>" + un(p.charge) + "</dd></div>" +
      "</dl>" +
      '<p class="card-price">' + priceCell(p) + "</p>" +
      '<div class="buy">' + buyLinks(p) + "</div></article>"
    ).join("");
  }

  // ===== 電気毛布 =====
  function renderBlankets() {
    document.getElementById("blanketBody").innerHTML = BLANKETS.map((b) =>
      "<tr><td>" + model(b, "🛏️") + "</td>" +
      "<td>" + esc(b.type) + "</td>" +
      '<td class="num">' + esc(b.size) + "</td>" +
      '<td class="num"><strong>' + (b.watt == null ? "未確認" : b.watt + " W") + "</strong></td>" +
      "<td>" + un(b.wash) + "</td>" +
      "<td>" + un(b.timer) + "</td>" +
      '<td class="num price">' + priceCell(b) + "</td>" +
      '<td class="buy">' + buyLinks(b) + "</td></tr>"
    ).join("");
    document.getElementById("blanketCards").innerHTML = BLANKETS.map((b) =>
      '<article class="card">' + thumb(b, "card-img", "🛏️") +
      '<div class="card-head"><span class="brand">' + esc(b.brand) + "</span><h3>" + esc(b.name) + '</h3><div class="tags">' + tagList(b) + "</div></div>" +
      '<p class="point">' + esc(b.point) + "</p>" +
      '<dl class="specs">' +
      "<div><dt>タイプ</dt><dd>" + esc(b.type) + "</dd></div>" +
      "<div><dt>サイズ</dt><dd>" + esc(b.size) + "</dd></div>" +
      "<div><dt>消費電力</dt><dd>" + (b.watt == null ? "未確認" : b.watt + " W") + "</dd></div>" +
      "<div><dt>丸洗い</dt><dd>" + un(b.wash) + "</dd></div>" +
      "</dl>" +
      '<p class="card-price">' + priceCell(b) + "</p>" +
      '<div class="buy">' + buyLinks(b) + "</div></article>"
    ).join("");
  }

  // ===== 何時間つかえる？早見表 =====
  function renderHours() {
    const ws = [40, 55, 75];
    document.getElementById("hoursBody").innerHTML = POWERS.slice().sort((a, b) => a.wh - b.wh).map((p) =>
      "<tr><td>" + esc(p.brand + " " + p.name) + "（" + p.wh.toLocaleString() + "Wh）</td>" +
      ws.map((w) => "<td>約" + hours(p.wh, w) + "時間</td>").join("") + "</tr>"
    ).join("");
  }

  // ===== 出典 =====
  function renderSources() {
    document.getElementById("sources").innerHTML = POWERS.concat(BLANKETS).map((t) =>
      "<li><strong>" + esc(t.brand + " " + t.name) + "</strong>：" + srcLinks(t) + "</li>"
    ).join("");
  }

  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderPowers(); });
  renderPowers();
  renderBlankets();
  renderHours();
  renderSources();
  document.querySelectorAll("[data-buy]").forEach((el) => {
    const t = POWERS.concat(BLANKETS).find((x) => x.id === el.dataset.buy);
    if (t) el.innerHTML = '<span class="card-price" style="margin:0 8px 0 0">' + priceCell(t) + "</span>" + buyLinks(t);
  });
  document.querySelectorAll(".checked-date").forEach((el) => (el.textContent = CHECKED));
})();
