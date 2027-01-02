// 比較ページ共通のレイアウト
// ・PC（横幅1100px以上）：左にサイドバー（目次・しぼりこみ・ほかの比較）
// ・スマホ：比較表の代わりにカード並び
// ・PC：ページのいちばん下に「各商品の紹介」（1商品ずつ大きく）
(function () {
  var main = document.querySelector("main.wrap");
  if (!main) return;

  // 見出しにidをつけて目次をつくる
  var items = [];
  main.querySelectorAll(":scope > section > h2").forEach(function (h, i) {
    var sec = h.parentNode;
    if (!sec.id) sec.id = "sec-" + (i + 1);
    items.push({ id: sec.id, text: h.textContent.trim() });
  });

  // カード並びの見出し（表の下・スマホとタブレット用）
  var cards = document.getElementById("cards");
  if (cards) {
    var t = document.createElement("h3");
    t.className = "cards-title";
    t.id = "items";
    t.textContent = "1つずつくわしく見る";
    cards.parentNode.insertBefore(t, cards);
  }

  // 各商品の紹介（PC：ページの下に1商品ずつ大きく）
  // すでに「各商品のくわしい説明」があるページ（#items-section）はそれを使う
  if (cards && !document.getElementById("items-section")) {
    var sec = document.createElement("section");
    sec.id = "intro";
    sec.className = "intro-section";
    sec.innerHTML = "<h2>各商品の紹介</h2>" +
      '<p class="small">比較表と同じ順番（' + ((document.getElementById("sort") || {}).selectedOptions ? document.getElementById("sort").selectedOptions[0].textContent : "") + "）で並べています。</p>" +
      '<div class="intro-list"></div>';
    var list = sec.querySelector(".intro-list");
    var nameToId = {};
    cards.querySelectorAll("article.card").forEach(function (c, i) {
      var a = c.cloneNode(true);
      a.className = "card intro-item";
      a.id = "item-" + (i + 1);
      var nm = a.querySelector("h3");
      if (nm) nameToId[nm.textContent.trim()] = a.id;
      list.appendChild(a);
    });
    main.appendChild(sec);
    items.push({ id: "intro", text: "各商品の紹介" });
    document.body.classList.add("has-intro");

    // 比較表のモデル名を押すと、その商品の紹介へ
    var tb = document.getElementById("tableBody");
    if (tb) {
      tb.addEventListener("click", function (e) {
        var s = e.target.closest(".model-name strong");
        if (!s || e.target.closest("a")) return;
        var id = nameToId[s.textContent.trim()];
        if (id) document.getElementById(id).scrollIntoView({ behavior: "smooth" });
      });
    }
    var note = document.createElement("p");
    note.className = "intro-jump";
    note.innerHTML = '<a href="#intro">各商品のくわしい紹介はページの下にあります ↓</a>（表のモデル名を押してもとべます）';
    var ts = document.querySelector(".table-scroll");
    if (ts) ts.parentNode.insertBefore(note, ts.nextSibling);
  }

  // サイドバー
  var aside = document.createElement("aside");
  aside.className = "side";
  aside.setAttribute("aria-label", "サイドメニュー");
  var html = '<div class="side-box"><p class="side-title">このページの内容</p><ol class="side-toc">';
  items.forEach(function (x) {
    html += '<li' + (x.sub ? ' class="sub"' : "") + '><a href="#' + x.id + '">' + x.text + "</a></li>";
  });
  html += "</ol></div>";
  html += '<div class="side-box side-filter" hidden><p class="side-title">しぼりこみ・並び替え</p></div>';
  var links = Array.prototype.filter.call(document.querySelectorAll(".site-header nav a"), function (a) {
    return !a.classList.contains("on") && a.getAttribute("href").indexOf(".html") < 0;
  });
  if (links.length) {
    html += '<div class="side-box"><p class="side-title">ほかの比較</p><ul class="side-links">';
    links.forEach(function (a) { html += '<li><a href="' + a.getAttribute("href") + '">' + a.textContent + "比較</a></li>"; });
    html += "</ul></div>";
  }
  aside.innerHTML = html;
  main.insertBefore(aside, main.firstChild);
  main.classList.add("has-side");

  // しぼりこみ欄：PCではサイドバーへ、スマホ・タブレットでは元の場所へ
  var controls = document.querySelector(".controls");
  var filterBox = aside.querySelector(".side-filter");
  if (controls) {
    var spot = document.createComment("controls");
    controls.parentNode.insertBefore(spot, controls);
    var mq = window.matchMedia("(min-width: 1100px)");
    var place = function () {
      if (mq.matches) { filterBox.appendChild(controls); filterBox.hidden = false; }
      else { spot.parentNode.insertBefore(controls, spot.nextSibling); filterBox.hidden = true; }
    };
    place();
    if (mq.addEventListener) mq.addEventListener("change", place); else mq.addListener(place);
  }

  // いま読んでいる場所を目次で強調
  if ("IntersectionObserver" in window) {
    var tocLinks = aside.querySelectorAll(".side-toc a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    items.forEach(function (x) { var el = document.getElementById(x.id); if (el) io.observe(el); });
  }
})();
