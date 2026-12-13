const processes = RECIPES.filter((r) =>
  ["Horno", "Laboratorio químico"].includes(r.g),
).map((r) => r.n);
function validFactory(f) {
  const good = (x) => Number.isInteger(x) && x >= 0 && x <= 100000;
  return (
    f &&
    processes.includes(f.product) &&
    good(f.target) &&
    Array.isArray(f.nodes) &&
    f.nodes.length <= processes.length &&
    new Set(f.nodes.map((x) => x.n)).size === f.nodes.length &&
    f.nodes.some((x) => x.n === f.product) &&
    f.nodes.every(
      (x) =>
        processes.includes(x.n) &&
        good(x.x) &&
        good(x.y) &&
        good(x.count) &&
        good(x.arms) &&
        good(x.time) &&
        x.time > 0 &&
        Array.isArray(x.inputs) &&
        x.inputs.length <= 3 &&
        x.inputs.every(
          (n) =>
            Object.hasOwn(R[x.n].ings, n) && f.nodes.some((y) => y.n === n),
        ),
    )
  );
}
function newLine(product) {
  const nodes = [],
    row = [];
  function build(n, depth) {
    if (!processes.includes(n) || nodes.some((x) => x.n === n)) return;
    let inputs = Object.keys(R[n].ings).filter((k) => processes.includes(k));
    const index = row[depth] || 0;
    row[depth] = index + 1;
    nodes.push({
      n,
      x: depth * 265 + 18,
      y: index * 255 + 18,
      count: 1,
      time: R[n].g === "Horno" ? 15 : 10,
      arms: 0,
      inputs,
    });
    for (const k of inputs) build(k, depth + 1);
  }
  build(product, 0);
  return { product, nodes, target: 6 };
}
function simulate(f) {
  let demand = {},
    raw = {},
    rate = Infinity,
    limit = "",
    power = 0;
  const walk = (n, v) => {
    const x = f.nodes.find((x) => x.n === n);
    demand[n] = (demand[n] || 0) + v;
    for (let [k, q] of Object.entries(R[n].ings)) {
      if (x.inputs.includes(k)) walk(k, q * v);
      else raw[k] = (raw[k] || 0) + q * v;
    }
  };
  walk(f.product, 1);
  for (let x of f.nodes) {
    power += (R[x.n].g === "Horno" ? 5 : 10) * x.count + x.arms;
    if (!demand[x.n]) continue;
    let capacity = (x.count * 60) / x.time / demand[x.n];
    if (capacity < rate) {
      rate = capacity;
      limit = x.n;
    }
  }
  return { raw, rate, limit, power, demand };
}
let selectedLine = 0,
  origin = "";
function factory() {
  if (!game.factories.length) {
    game.factories.push(newLine("Nanocarbono"));
    persist();
  }
  let f = game.factories[selectedLine],
    sim = simulate(f);
  $("#factory").innerHTML =
    heading(
      "Planificador industrial",
      "Cadenas de fundición y química. Arrastra los títulos para ordenar las máquinas. Cada diseño se guarda en esta partida.",
    ) +
    `<div class="panel"><div class="toolbar">${field("Diseño", "layout", game.factories.map((l, i) => `<option value="${i}" ${i === selectedLine ? "selected" : ""}>${i + 1} · ${l.product}</option>`).join(""))}${field("Producto nuevo", "product", opts(processes, f.product))}<button class="secondary" id="build">Crear cadena</button>${numeric("Objetivo / min", "goal", f.target)}</div>
 <div class="readings"><span>Capacidad <b>${fmt(sim.rate)}/min</b></span><span>Etapa limitante <b>${sim.limit}</b></span><span>Potencia instalada <b>${sim.power} U/s</b></span></div>
 <p class="hint">Entrada externa por minuto a capacidad máxima · ${Object.entries(
   sim.raw,
 )
   .map(([n, v]) => fmt(v * sim.rate) + " " + n)
   .join(" · ")}</p>
 <p class="hint">Supone suministro continuo y potencia completa. Los brazos suman consumo. Su caudal y los tiempos de traslado se excluyen. Ajusta los segundos por unidad según tu base.</p></div>
 <p id="instruction" class="hint">Pulsa «Salida» y después el ingrediente en la máquina de destino. Pulsa una entrada conectada para pasar a suministro externo.</p>
 <div class="canvas"><div id="board"><svg aria-hidden="true"></svg>
 ${f.nodes
   .map((x, i) => {
     const need = Math.ceil(((sim.demand[x.n] || 0) * f.target * x.time) / 60);
     const input = (label, key) =>
       `<label>${label}<input min="${key === "time" ? 1 : 0}" type="number" data-node="${i}" data-key="${key}" value="${x[key]}"></label>`;
     return `<article class="unit ${need > x.count ? "short" : ""}" style="left:${x.x}px;top:${x.y}px"><header data-drag="${i}">⠿ ${x.n}</header><div class="hint">${R[x.n].g} · ${need} necesarias</div>
 <div class="controls">${input("Máq.", "count")}${input("Seg.", "time")}${input("Brazos", "arms")}</div>
 <button class="out" data-out="${x.n}">Salida · ${fmt((x.count * 60) / x.time)}/min</button><div>${Object.keys(
   R[x.n].ings,
 )
   .map((k) =>
     processes.includes(k)
       ? `<button class="socket ${x.inputs.includes(k) ? "linked" : ""}" data-in="${k}" data-to="${i}">${k}</button>`
       : `<small>${k} </small>`,
   )
   .join("")}</div></article>`;
   })
   .join("")}</div></div>`;
  const board = $("#board"),
    canvas = $(".canvas");
  function draw() {
    board.style.width =
      Math.max(...f.nodes.map((x) => x.x + 260), canvas.clientWidth) + "px";
    board.style.height = Math.max(...f.nodes.map((x) => x.y + 260), 500) + "px";
    board.querySelector("svg").innerHTML = f.nodes
      .map((a) =>
        a.inputs
          .map((k) => {
            const b = f.nodes.find((x) => x.n === k);
            return `<path d="M ${b.x} ${b.y + 100} C ${b.x - 70} ${b.y + 100}, ${a.x + 300} ${a.y + 150}, ${a.x + 232} ${a.y + 150}" />`;
          })
          .join(""),
      )
      .join("");
  }
  draw();
  function refresh() {
    let { scrollLeft, scrollTop } = canvas;
    origin = "";
    persist();
    factory();
    $(".canvas").scrollTo(scrollLeft, scrollTop);
  }
  $("#build").onclick = () => {
    selectedLine = game.factories.push(newLine($("#product").value)) - 1;
    refresh();
  };
  $("#layout").onchange = () => {
    selectedLine = num("layout");
    refresh();
  };
  $("#goal").onchange = () => {
    f.target = num("goal");
    refresh();
  };
  board.onchange = ({ target: t }) => {
    if (t.dataset.key) {
      f.nodes[+t.dataset.node][t.dataset.key] = Math.max(+t.min, qty(t.value));
      refresh();
    }
  };
  board.onclick = ({ target: t }) => {
    let d = t.dataset;
    if (d.out) {
      origin = origin === d.out ? "" : d.out;
      $("#instruction").textContent = origin
        ? "Conecta " +
          origin +
          " a su entrada. Pulsa Salida otra vez para cancelar."
        : "Selección cancelada";
      return;
    }
    if (!d.in) return;
    if (origin && origin !== d.in) return toast("El material no coincide");
    let a = f.nodes[+d.to];
    if (origin && !a.inputs.includes(origin)) a.inputs.push(origin);
    else if (!origin) a.inputs = a.inputs.filter((n) => n !== d.in);
    refresh();
  };
  board.onpointerdown = (e) => {
    const title = e.target.closest("[data-drag]");
    if (!title) return;
    const unit = title.parentElement,
      x = f.nodes[+title.dataset.drag],
      dx = e.clientX - x.x,
      dy = e.clientY - x.y;
    title.setPointerCapture(e.pointerId);
    title.onpointermove = (ev) => {
      x.x = qty(ev.clientX - dx);
      x.y = qty(ev.clientY - dy);
      unit.style.left = x.x + "px";
      unit.style.top = x.y + "px";
      draw();
    };
    title.onlostpointercapture = () => {
      title.onpointermove = null;
      persist();
    };
  };
}
