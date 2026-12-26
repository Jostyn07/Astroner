const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    ),
  norm = (s) =>
    String(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase(),
  fmt = (n) => Number(n.toFixed(2)).toLocaleString("es-CO"),
  M = Object.fromEntries(MATERIALS.map((m) => [m.n, m])),
  R = Object.fromEntries(RECIPES.map((r) => [r.n, r])),
  P = Object.fromEntries(PLANETS.map((p) => [p.n, p]));
function asset(x, kind = "item") {
  const fallback =
    kind === "planet"
      ? '<div class="orb" title="Ilustración de reserva"></div>'
      : kind === "hero"
        ? '<div class="fallback-planet" style="display:block" title="Ilustración de reserva"></div>'
        : `<div class="placeholder" title="Imagen no disponible">${x.c === "Gas" ? "◉" : "⬡"}<small>${esc(x.en?.slice(0, 13) || x.n)}</small></div>`;
  let im = document.createElement("img");
  im.className = "asset";
  im.alt = x.n;
  im.loading = kind === "hero" ? "eager" : "lazy";
  im.decoding = "async";
  if (!x.local) {
    const mark = document.createElement("span");
    mark.className = "glyph";
    mark.textContent = x.n
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
    mark.style.setProperty("--tint", x.col || "#81cffa");
    mark.title = "Identificador local · Imagen pendiente";
    return mark;
  }
  im.onerror = () => {
    if (im.parentNode) im.parentNode.innerHTML = fallback;
  };
  im.src = x.local;
  return im;
}
function hydrate(root = document) {
  root.querySelectorAll("[data-asset]:not([data-loaded])").forEach((el) => {
    el.dataset.loaded = "1";
    let x = M[el.dataset.asset] || R[el.dataset.asset] || P[el.dataset.asset];
    if (x) el.append(asset(x, el.dataset.kind || "item"));
  });
}
function av(n, kind = "item") {
  return `<span class="visual" data-asset="${esc(n)}" data-kind="${kind}"></span>`;
}
function ing(n, q) {
  return `<span class="ingredient">${av(n)}<b>${q}×</b> ${esc(n)}</span>`;
}
function chips(names, type = "material") {
  return names
    .map(
      (n) =>
        `<button class="chiplink" data-detail="${type}" data-name="${esc(n)}">${esc(n)}</button>`,
    )
    .join("");
}
function pcard(p, i) {
  return `<button class="planet-card" data-detail="planet" data-name="${p.n}" style="--pc:${p.col}"><span class="num">0${i + 1} / DESTINO</span><span class="tag">${p.d}</span><div class="planet-pic" data-asset="${p.n}" data-kind="planet"></div><h3>${p.n}</h3><p>${p.t}</p><div class="pstats"><span><i>☀</i> ${p.s === null ? "?" : p.s * 100 + "%"}</span><span>≋ ${p.w}</span></div></button>`;
}
const labels = {
  ...{
    guide: "GUÍA DE CAMPO",
    missions: "MISIONES",
    games: "PARTIDAS",
    tools: "CALCULADORAS",
    factory: "INDUSTRIA",
    travel: "EXPEDICIONES",
  },
  home: "CENTRO DE MANDO",
  worlds: "SISTEMA SOLAR",
  materials: "MATERIALES",
  craft: "FABRICACIÓN",
  energy: "ENERGÍA",
  planner: "PLANIFICADOR",
};
function go(v) {
  if (!Object.hasOwn(labels, v)) v = "home";
  $$(".view").forEach((e) => e.classList.toggle("active", e.id === v));
  $$(".nav").forEach((e) => e.classList.toggle("active", e.dataset.view === v));
  $("#crumb").textContent = labels[v];
  $(".nav.active").scrollIntoView({ inline: "nearest", block: "nearest" });
  if (v === "materials") renderMaterials();
  if (v === "craft") renderRecipes();
  if (v === "planner") renderPlan();
  if (v === "energy") calcPower();
  if (v === "worlds") hydrate($("#worldGrid"));
  renderSection(v);
  window.scrollTo(0, 0);
  history.replaceState(null, "", "#" + v);
}
$("#heroPlanet").append(asset(P[game.world], "hero"));
$("#metrics").innerHTML = [
  [PLANETS.length, "Mundos registrados", "◎"],
  [MATERIALS.length, "Materiales catalogados", "⬡"],
  [RECIPES.length, "Recetas de referencia", "▦"],
  ["06", "Estaciones de fabricación + Megatech", "ϟ"],
]
  .map(
    ([n, l, i]) =>
      `<div class="metric"><b>${i}</b><strong>${n}</strong><small>${l}</small></div>`,
  )
  .join("");
$("#homePlanets").innerHTML = PLANETS.slice(0, 4).map(pcard).join("");
$("#worldGrid").innerHTML = PLANETS.map(pcard).join("");
hydrate($("#homePlanets"));
let mf = "Todos",
  rf = "Todas";
const cats = ["Todos", ...new Set(MATERIALS.map((m) => m.c))],
  stations = ["Todas", ...new Set(RECIPES.map((r) => r.g))];
function renderMaterials() {
  $("#materialFilters").innerHTML = cats
    .map(
      (c) =>
        `<button class="pill ${c === mf ? "active" : ""}" data-mf="${c}">${c}</button>`,
    )
    .join("");
  let ms = MATERIALS.filter((m) => mf === "Todos" || m.c === mf);
  $("#materialCount").textContent =
    `${ms.length} REGISTROS / ${MATERIALS.length} TOTALES`;
  $("#materialGrid").innerHTML = ms
    .map(
      (m) =>
        `<button class="resource" style="--pc:${m.col}" data-detail="material" data-name="${esc(m.n)}"><span class="tag">${m.c}</span>${av(m.n)}<h3>${esc(m.n)}</h3><div class="en">${esc(m.en)}</div><div class="loc">${esc(m.loc.includes("Todos") ? "Todos los planetas" : m.loc.join(" · ") || m.desc)}</div></button>`,
    )
    .join("");
  hydrate($("#materialGrid"));
}
function renderRecipes() {
  $("#recipeFilters").innerHTML = stations
    .map(
      (c) =>
        `<button class="pill ${c === rf ? "active" : ""}" data-rf="${c}">${c}</button>`,
    )
    .join("");
  let rs = RECIPES.filter(
    (r) =>
      ($("#contentType").value === "Todo" ||
        r.content.startsWith($("#contentType").value)) &&
      (rf === "Todas" || r.g === rf) &&
      norm([r.en, r.n, r.content, ...Object.keys(r.ings)].join(" ")).includes(
        norm($("#recipeSearch").value.trim()),
      ),
  );
  $("#recipeCount").textContent =
    `${rs.length} RECETAS / ${RECIPES.length} TOTALES`;
  $("#recipeGrid").innerHTML = rs
    .map(
      (r) =>
        `<article class="recipe"><button class="recipe-main" data-detail="recipe" data-name="${esc(r.n)}">${av(r.n)}<div><div class="label">${r.g} · ${r.content}</div><h3>${esc(r.n)}</h3><div class="en">${esc(r.en)}</div></div></button><div class="ingredients">${Object.entries(
          r.ings,
        )
          .map(([n, q]) => ing(n, q))
          .join(
            "",
          )}</div><button class="add" data-add="${esc(r.n)}">＋ Agregar al planificador</button></article>`,
    )
    .join("");
  hydrate($("#recipeGrid"));
}
const gasNames = MATERIALS.filter((x) => x.c === "Gas").map((x) => x.n);
$("#gasTable").innerHTML =
  `<table><thead><tr><th>Mundo</th>${gasNames.map((g) => `<th>${g}</th>`).join("")}</tr></thead><tbody>${PLANETS.map((p) => `<tr><td>${p.n}</td>${gasNames.map((g) => `<td>${g in p.gs ? (p.gs[g] ?? "?") : "—"}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
$("#powerTable").innerHTML =
  `<table><thead><tr><th>Planeta</th><th>Sol</th><th>Intensidad</th><th>Viento</th><th>Solar XL</th><th>Portal</th></tr></thead><tbody>${PLANETS.map((p) => `<tr><td>${p.n}</td><td>${p.s === null ? "?" : p.s * 100 + "%"}</td><td><div class="bar"><i style="width:${p.s === null ? 0 : (p.s / 1.75) * 100}%"></i></div></td><td>${p.w}</td><td>${p.s === null ? "?" : fmt(p.s * 14) + " U/s"}</td><td>${p.gate === null ? "?" : p.gate + " U/s"}</td></tr>`).join("")}</tbody></table>`;
const generators = [
  ["Panel solar pequeño", 1, "solar"],
  ["Panel solar mediano", 4, "solar"],
  ["Panel solar grande", 8, "solar"],
  ["Conjunto solar XL", 14, "solar"],
  ["Turbina eólica pequeña", 1.5, "wind"],
  ["Turbina eólica mediana", 5, "wind"],
  ["Turbina eólica grande", 10, "wind"],
  ["Turbina eólica XL", 17, "wind"],
  ["Generador pequeño", 2, "steady"],
  ["Generador mediano", 9, "steady"],
  ["RTG", 4, "steady"],
  ["QT-RTG", 1, "steady"],
];
$("#powerPlanet").innerHTML = PLANETS.filter((p) => p.s !== null)
  .map((p) => `<option>${p.n}</option>`)
  .join("");
$("#powerInputs").innerHTML = generators
  .map(
    ([n, w, t], i) =>
      `<label class="row"><span class="name">${n}<small style="display:block;color:var(--muted)">${w} U/s nominales</small></span><input aria-label="Cantidad de ${n}" type="number" min="0" max="10000" value="0" data-gen="${i}"></label>`,
  )
  .join("");
const consumption = Object.entries(consumos);
function qty(x) {
  return Math.max(0, Math.min(100000, Math.floor(Number(x) || 0)));
}
function calcPower() {
  let p = P[$("#powerPlanet").value],
    total = 0,
    steady = 0;
  $$("[data-gen]").forEach((e) => {
    let [, w, t] = generators[e.dataset.gen],
      a = qty(e.value) * w;
    if (t === "solar") a *= p.s;
    if (t === "steady") steady += a;
    total += a;
  });
  let demand = machineDemand() + qty($("#demand").value);
  $("#powerTotal").textContent = fmt(total) + " U/s";
  $("#steadyTotal").textContent = fmt(steady) + " U/s";
  $("#balance").innerHTML =
    autonomy(demand) +
    `<p style="color:${total >= demand ? "var(--mint)" : "#ffad9b"}">${total >= demand ? "Superávit máximo" : "Déficit máximo"}: ${fmt(Math.abs(total - demand))} U/s</p><p class="hint">${steady >= demand ? "La producción estable cubre la demanda (con combustible si aplica)." : "Necesitas " + fmt(demand - steady) + " U/s adicionales de fuentes variables o baterías para cubrir la demanda."}</p>`;
}
$("#powerPlanet").addEventListener("change", calcPower);
$("#powerInputs").addEventListener("input", calcPower);
$("#demand").addEventListener("input", calcPower);
const stock = worldData().stock;
$("#stock").innerHTML = MATERIALS.map(
  (m) =>
    `<label>${m.n}<input type="number" min="0" max="100000" data-stock="${m.n}" value="${stock[m.n] || 0}"></label>`,
).join("");
$("#stock").onchange = ({ target }) => {
  target.value = stock[target.dataset.stock] = qty(target.value);
  persist();
  renderPlan();
};
const space = $("#space");
const bodies = ["Atrox", "Calidor", "Sylva", "Vesania", "Glacio"].map(
  (name, i) => {
    const p = P[name],
      moon = P[{ Sylva: "Desolo", Vesania: "Novus" }[name]];
    const orbit = document.createElement("div");
    orbit.className = "trajectory";
    orbit.style.width = orbit.style.height = 21 + i * 17 + "%";
    space.append(orbit);
    const btn = document.createElement("button");
    btn.className = "body";
    btn.dataset.detail = "planet";
    btn.dataset.name = name;
    btn.style.setProperty("--pc", p.col);
    btn.innerHTML = "<span>" + name + "</span>";
    btn.prepend(asset(p, "planet"));
    space.append(btn);
    if (moon) {
      const satellite = document.createElement("button");
      satellite.className = "satellite";
      satellite.textContent = "↳ " + moon.n;
      satellite.dataset.detail = "planet";
      satellite.dataset.name = moon.n;
      space.append(satellite);
      satellite.style.setProperty("--pc", moon.col);
      btn.moon = satellite;
    }
    return btn;
  },
);
space.insertAdjacentHTML(
  "beforeend",
  '<button class="anomaly pill" data-detail="planet" data-name="Aeoluz">◇ Aeoluz · Glitchwalkers</button>',
);
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  elapsed = 0,
  last = 0;
function frame(now) {
  if (
    !paused &&
    $("#worlds").classList.contains("active") &&
    !space.matches(":hover,:focus-within") &&
    !document.querySelector("dialog[open]")
  )
    elapsed += Math.min(now - last, 60);
  if (
    now &&
    (!elapsed ||
      space.matches(":hover,:focus-within") ||
      document.querySelector("dialog[open]"))
  ) {
    last = now;
    return;
  }
  last = now;
  bodies.forEach((b, i) => {
    const angle = [3.6, 1.1, 5.7, 2.6, 4.55][i] + elapsed / (18000 + i * 12000);
    const x = 50 + Math.cos(angle) * (10.5 + i * 8.5),
      y = 50 + Math.sin(angle) * (10.5 + i * 8.5);
    for (const el of [b, b.moon].filter(Boolean)) {
      el.style.left = x + "%";
      el.style.top = y + "%";
    }
    b.firstElementChild.style.transform = "rotate(" + elapsed / 400 + "deg)";
  });
}
frame(0);
let tick;
function startOrbit() {
  cancelAnimationFrame(tick);
  tick = requestAnimationFrame(animate);
}
function animate(t) {
  if (paused || !$("#worlds").classList.contains("active")) return;
  frame(t);
  startOrbit();
}
new MutationObserver(() => {
  if ($("#worlds").classList.contains("active")) startOrbit();
}).observe($("#worlds"), { attributes: true, attributeFilter: ["class"] });
const pause = $("#pause");
pause.textContent = paused ? "Animar" : "Pausar";
pause.onclick = () => {
  paused = !paused;
  pause.textContent = paused ? "Animar" : "Pausar";
  if (!paused) startOrbit();
};

let plan = game.plan;
function save() {
  game.plan = plan;
  persist();
  $("#cartCount").textContent = Object.keys(plan).length || "";
}
function add(n) {
  if (!R[n]) return;
  plan[n] = Math.min(100000, (plan[n] || 0) + 1);
  save();
  renderPlan();
  toast(n + " añadido al plan");
}
$("#planSelect").innerHTML = RECIPES.map(
  (r) => `<option value="${esc(r.n)}">${esc(r.n)} · ${r.g}</option>`,
).join("");
function explode() {
  const raw = {},
    steps = {},
    available = { ...stock };
  function walk(n, q, trail = []) {
    if (trail.length && available[n]) {
      const used = Math.min(q, available[n]);
      available[n] -= used;
      q -= used;
      if (!q) return;
    }
    if (trail.includes(n)) return;
    let r = R[n];
    if (!r) {
      raw[n] = (raw[n] || 0) + q;
      return;
    }
    for (const [k, v] of Object.entries(r.ings)) walk(k, v * q, [...trail, n]);
    steps[n] = (steps[n] || 0) + q;
  }
  for (const [n, q] of Object.entries(plan)) walk(n, q);
  return { raw, steps };
}
function renderPlan() {
  save();
  let { raw, steps } = explode();
  $("#planItems").innerHTML = Object.keys(plan).length
    ? Object.entries(plan)
        .map(
          ([n, q]) =>
            `<div class="row">${av(n)}<span class="name">${esc(n)}</span><input type="number" min="1" max="100000" value="${q}" data-qty="${esc(n)}" aria-label="Cantidad de ${esc(n)}"><button class="remove" data-remove="${esc(n)}" aria-label="Eliminar ${esc(n)}">×</button></div>`,
        )
        .join("")
    : '<div class="empty">Aún no hay objetivos de fabricación.</div>';
  $("#planRaw").innerHTML = Object.keys(raw).length
    ? Object.entries(raw)
        .sort((a, b) => a[0].localeCompare(b[0], "es"))
        .map(
          ([n, q]) =>
            `<div class="row">${av(n)}<span class="name">${esc(n)}<small style="display:block;color:var(--muted)">${esc(M[n]?.loc.join(" · ") || M[n]?.desc || "")}</small></span><b>${fmt(q)}</b></div>`,
        )
        .join("")
    : `<div class="empty">${Object.keys(plan).length ? "El inventario cubre los ingredientes." : "Los recursos aparecerán aquí."}</div>`;
  $("#planSteps").innerHTML =
    Object.entries(steps)
      .map(
        ([n, q], i) =>
          `<div class="step"><b style="color:var(--text)">${i + 1}. ${fmt(q)} × ${esc(n)}</b> · ${esc(R[n].g)}<div>${Object.entries(
            R[n].ings,
          )
            .map(([k, v]) => `${fmt(v * q)} ${esc(k)}`)
            .join(" + ")}</div></div>`,
      )
      .join("") || '<div class="empty">Sin procesos pendientes.</div>';
  hydrate($("#planItems"));
  hydrate($("#planRaw"));
}
$("#planAdd").onclick = () => add($("#planSelect").value);
$("#clearPlan").onclick = () => {
  plan = {};
  renderPlan();
  toast("Plan vacío");
};
$("#copyPlan").onclick = async () => {
  let { raw } = explode(),
    s = Object.entries(raw)
      .map(([n, q]) => `${q} × ${n}`)
      .join("\n");
  if (!s) return toast("No hay recursos para copiar");
  try {
    await navigator.clipboard.writeText(s);
    toast("Lista copiada");
  } catch {
    let t = document.createElement("textarea");
    t.value = s;
    document.body.append(t);
    t.select();
    document.execCommand("copy");
    t.remove();
    toast("Lista copiada");
  }
};
$("#planItems").addEventListener("change", (e) => {
  if (e.target.dataset.qty) {
    plan[e.target.dataset.qty] = Math.max(1, qty(e.target.value));
    renderPlan();
  }
});
const dialog = $("#detail");
function detail(t, n) {
  let x = t === "planet" ? P[n] : t === "material" ? M[n] : R[n];
  if (!x) return;
  let html = "";
  if (t === "planet") {
    html = `<div class="detail-head" style="--pc:${x.col}"><div class="planet-pic" style="width:120px;flex:0 0 120px" data-asset="${n}" data-kind="planet"></div><div><div class="label">${x.t} / ${x.d}</div><h2>${n}</h2><p>${x.desc}</p></div></div><div class="two"><div class="panel"><div class="label">Intensidad solar</div><div class="total">${x.s === null ? "?" : x.s * 100 + "%"}</div><p class="hint">Viento: ${x.w}</p></div><div class="panel"><div class="label">Cámara superficial</div><div class="total">${x.gate ?? "?"} ${x.gate ? "U/s" : ""}</div><p class="hint">${x.core ? "Núcleo: " + x.core : "Sin dato confirmado"}</p></div></div><div class="detail-sub">Minerales del planeta</div>${x.rs.length ? chips(x.rs) : '<p class="hint">Ninguno</p>'}<div class="detail-sub">Atmósfera</div>${
      Object.entries(x.gs)
        .filter(([, q]) => q != null)
        .map(
          ([g, q]) =>
            `<button class="chiplink" data-detail="material" data-name="${g}">${g} · ${q ?? "?"} PPU</button>`,
        )
        .join("") || '<p class="hint">Sin gases atmosféricos.</p>'
    }<div class="detail-sub">Recursos universales</div>${chips(MATERIALS.filter((m) => m.loc.includes("Todos")).map((m) => m.n))}`;
  } else if (t === "material") {
    let r = R[n],
      uses = RECIPES.filter((r) => n in r.ings);
    html = `<div class="detail-head" style="--pc:${x.col}">${av(n)}<div><div class="label">${x.c} / Recurso</div><h2>${esc(n)}</h2><p>${esc(x.en)} · ${esc(x.desc)}</p></div></div><div class="detail-sub">Disponibilidad</div>${
      x.loc.includes("Todos")
        ? chips(
            PLANETS.map((p) => p.n),
            "planet",
          )
        : x.loc.length
          ? chips(x.loc, "planet")
          : '<p class="hint">Se obtiene mediante fabricación o métodos especiales.</p>'
    }${
      r
        ? `<div class="detail-sub">Receta · ${r.g}</div><div class="ingredients" style="padding:0">${Object.entries(
            r.ings,
          )
            .map(([k, q]) => ing(k, q))
            .join(
              "",
            )}</div><div class="actions"><button class="primary" data-add="${esc(n)}">Añadir al plan</button></div>`
        : ""
    }<div class="detail-sub">Se utiliza en ${uses.length} recetas del catálogo</div>${
      chips(
        uses.map((r) => r.n),
        "recipe",
      ) || '<p class="hint">No hay recetas vinculadas en este catálogo.</p>'
    }`;
  } else {
    html = `<div class="detail-head">${av(n)}<div><div class="label">${x.g}</div><h2>${esc(n)}</h2><p>${esc(x.en)}</p></div></div><div class="detail-sub">Materiales requeridos</div>${Object.entries(
      x.ings,
    )
      .map(
        ([k, q]) =>
          `<div class="row">${av(k)}<button class="chiplink" style="margin:0" data-detail="material" data-name="${esc(k)}">${esc(k)}</button><b style="margin-left:auto">${q} ×</b></div>`,
      )
      .join(
        "",
      )}<div class="actions"><button class="primary" data-add="${esc(n)}">＋ Añadir al planificador</button><button class="secondary" data-go="planner">Ver plan</button></div>`;
  }
  dialog.style.setProperty("--pc", x.col || P[game.world].col);
  $("#detailContent").innerHTML = html + extraDetails(t, x);
  hydrate($("#detailContent"));
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $("#searchResults").classList.remove("open");
}
let timer;
function toast(s) {
  $("#toast").textContent = s;
  $("#toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("#toast").classList.remove("show"), 1800);
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("button");
  if (b) {
    if (b.dataset.view || b.dataset.go) {
      if (dialog.open) dialog.close();
      go(b.dataset.view || b.dataset.go);
    }
    if (b.dataset.detail) detail(b.dataset.detail, b.dataset.name);
    if (b.dataset.mf) {
      mf = b.dataset.mf;
      renderMaterials();
    }
    if (b.dataset.rf) {
      rf = b.dataset.rf;
      renderRecipes();
    }
    if (b.dataset.add) add(b.dataset.add);
    if (b.dataset.remove) {
      delete plan[b.dataset.remove];
      renderPlan();
    }
    if (b.classList.contains("close")) dialog.close();
  }
  if (!e.target.closest(".searchwrap"))
    $("#searchResults").classList.remove("open");
  if (e.target === dialog) dialog.close();
});
const searchIndex = [
  ...PLANETS.map((x) => [x, "planet", "Mundo"]),
  ...MATERIALS.map((x) => [x, "material", x.c]),
  ...RECIPES.map((x) => [x, "recipe", x.g]),
];
$("#globalSearch").addEventListener("input", (e) => {
  let q = norm(e.target.value.trim()),
    matches = q
      ? searchIndex
          .filter(([x]) => norm(x.n + " " + (x.en || "")).includes(q))
          .slice(0, 12)
      : [];
  const found = q ? missionSearch(q).slice(0, 5) : [];
  $("#searchResults").innerHTML =
    matches
      .slice(0, 12 - found.length)
      .map(
        ([x, t, l]) =>
          `<button data-detail="${t}" data-name="${esc(x.n)}"><span>${esc(x.n)}</span><small>${esc(l)}</small></button>`,
      )
      .concat(
        found.map(
          (m) =>
            `<button data-mission="${m.id}"><span>${esc(m.title)}</span><small>Misión · ${m.track}</small></button>`,
        ),
      )
      .join("") || '<div class="empty">Sin resultados</div>';
  $("#searchResults").classList.toggle("open", !!q);
});
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
  ) {
    e.preventDefault();
    $("#globalSearch").focus();
  }
  if (e.key === "Escape") $("#searchResults").classList.remove("open");
  if (e.key === "Enter" && document.activeElement === $("#globalSearch"))
    $("#searchResults button")?.click();
});
