// PCで「カード／表」を切り替えるボタン（スマホでは常にカード表示）
(function () {
  var controls = document.querySelector(".controls");
  if (!controls || !document.getElementById("cards")) return;
  var KEY = "h2h-view";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  var box = document.createElement("div");
  box.className = "control view-switch";
  box.innerHTML =
    '<span class="control-label">表示</span>' +
    '<div class="chips" role="group" aria-label="表示の切り替え">' +
    '<button type="button" class="chip" data-view="card">カード</button>' +
    '<button type="button" class="chip" data-view="table">表で比べる</button>' +
    "</div>";
  controls.appendChild(box);

  function set(view) {
    document.body.classList.toggle("view-table", view === "table");
    box.querySelectorAll(".chip").forEach(function (b) {
      var on = b.getAttribute("data-view") === view;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try { localStorage.setItem(KEY, view); } catch (e) {}
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-view]");
    if (b) set(b.getAttribute("data-view"));
  });
  set(saved === "table" ? "table" : "card");
})();
