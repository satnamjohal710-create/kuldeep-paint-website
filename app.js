(function () {
  "use strict";
  var state = { lang: "en", type: "interior", size: "b2", combo: "ivory" };
  try { var saved = localStorage.getItem("lang"); if (saved && T[saved]) state.lang = saved; } catch (e) {}

  var $ = function (id) { return document.getElementById(id); };
  var get = function (obj, path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj); };
  var esc = function (s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; };
  function inr(n) { return "₹" + (Math.round(n / 500) * 500).toLocaleString("en-IN"); }
  function wa(text) { return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); }
  var pin = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8A5A12" stroke-width="2.2" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';

  function t() { return T[state.lang] || T.en; }

  function renderText() {
    var tr = t();
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var v = get(tr, el.getAttribute("data-t"));
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === state.lang ? "true" : "false");
    });
    $("areas").innerHTML = tr.strip.areaList.map(function (a) { return '<span class="area">' + pin + esc(a) + "</span>"; }).join("");
    $("services-grid").innerHTML = tr.services.groups.map(function (g, i) {
      return '<div class="card' + (i === 1 ? " dark" : "") + '"><h3>' + esc(g.title) + "</h3><p>" + esc(g.desc) + "</p><ul>" +
        g.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    $("steps").innerHTML = tr.steps.list.map(function (s, i) {
      return '<li><span class="step-n">' + (i + 1) + '</span><div><div class="step-t">' + esc(s[0]) + '</div><div class="step-d">' + esc(s[1]) + "</div></div></li>";
    }).join("");
    $("faq-list").innerHTML = tr.faq.items.map(function (f) {
      return '<details><summary>' + esc(f.q) + '<span class="plus" aria-hidden="true">+</span></summary><p>' + esc(f.a) + "</p></details>";
    }).join("");
    $("f-type").innerHTML = ["interior", "exterior", "polish"].map(function (id) { return '<option value="' + id + '">' + esc(tr.est.types[id]) + "</option>"; }).join("");
    $("f-size").innerHTML = ["room", "b1", "b2", "b3", "b4"].map(function (id) { return '<option value="' + id + '">' + esc(tr.est.sizes[id]) + "</option>"; }).join("");
    renderEstimator();
    renderCombos();
  }

  function pills(containerId, ids, labels, current, key) {
    $(containerId).innerHTML = ids.map(function (id) {
      return '<button type="button" class="pill" data-' + key + '="' + id + '" aria-pressed="' + (id === current) + '">' + esc(labels[id]) + "</button>";
    }).join("");
  }

  function renderEstimator() {
    var tr = t();
    pills("est-types", ["interior", "exterior", "polish"], tr.est.types, state.type, "type");
    pills("est-sizes", ["room", "b1", "b2", "b3", "b4"], tr.est.sizes, state.size, "size");
    $("f-type").value = state.type;
    $("f-size").value = state.size;
    var area = WALL_AREA[state.size];
    var showPrice = state.type === "interior";
    var price = inr(area * RATE_LO) + " – " + inr(area * RATE_HI);
    $("price-text").textContent = price;
    $("est-price").hidden = !showPrice;
    $("est-free").hidden = showPrice;
    var line = tr.est.types[state.type] + ", " + tr.est.sizes[state.size];
    $("wa-estimate").href = wa(tr.est.msg + "\n" + line + (showPrice ? "\n" + tr.est.resultLabel + ": " + price : ""));
  }

  function renderCombos() {
    var tr = t();
    $("combos").innerHTML = COMBOS.map(function (c) {
      return '<button type="button" class="combo" data-combo="' + c.id + '" aria-pressed="' + (c.id === state.combo) + '"><span class="swatch"><span style="background:' + c.wall + '"></span><span style="background:' + c.accentWall + '"></span><span style="background:' + c.door + '"></span></span><span class="combo-name">' + esc(tr.colors.names[c.id]) + "</span></button>";
    }).join("");
    var c = COMBOS.filter(function (x) { return x.id === state.combo; })[0] || COMBOS[0];
    $("r-wall").setAttribute("fill", c.wall);
    $("r-side").setAttribute("fill", c.wall);
    $("r-accent").setAttribute("fill", c.accentWall);
    $("r-pic").setAttribute("fill", c.accentWall);
    $("r-door").setAttribute("fill", c.door);
    $("room").setAttribute("aria-label", tr.colors.names[c.id]);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.lang) { state.lang = b.dataset.lang; try { localStorage.setItem("lang", state.lang); } catch (err) {} renderText(); }
    else if (b.dataset.type) { state.type = b.dataset.type; renderEstimator(); }
    else if (b.dataset.size) { state.size = b.dataset.size; renderEstimator(); }
    else if (b.dataset.combo) { state.combo = b.dataset.combo; renderCombos(); }
  });

  $("f-type").addEventListener("change", function (e) { state.type = e.target.value; renderEstimator(); });
  $("f-size").addEventListener("change", function (e) { state.size = e.target.value; renderEstimator(); });

  $("quote-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var tr = t();
    var msg = tr.est.msg + "\n" + tr.form.name + ": " + $("f-name").value + "\n" + tr.form.phone + ": " + $("f-phone").value +
      "\n" + tr.est.types[state.type] + ", " + tr.est.sizes[state.size] + ($("f-msg").value ? "\n" + $("f-msg").value : "");
    window.open(wa(msg), "_blank", "noopener");
  });

  $("ba-range").addEventListener("input", function (e) {
    var v = e.target.value;
    $("ba-after").style.clipPath = "inset(0 0 0 " + v + "%)";
    $("ba-line").style.left = v + "%";
  });

  renderText();
})();
