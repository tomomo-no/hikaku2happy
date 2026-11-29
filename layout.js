// 比較ページ共通のレイアウト
// ・PC（横幅1100px以上）：左にサイドバー（目次・しぼりこみ・ほかの比較）
// ・比較表の下に「1つずつくわしく見る」のカード並び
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

  // カード並びの見出し（表の下）
  var cards = document.getElementById("cards");
  if (cards) {
    var t = document.createElement("h3");
    t.className = "cards-title";
    t.id = "items";
    t.textContent = "1つずつくわしく見る";
    cards.parentNode.insertBefore(t, cards);
    var li = items.findIndex(function (x) { return x.id === "list"; });
    if (li >= 0) items.splice(li + 1, 0, { id: "items", text: "1つずつくわしく見る", sub: true });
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
