const fauna = [
  ["Sylvie", "Ilumina el entorno", "Hissbine"],
  ["Usagi", "Localiza curiosidades en la brújula", "Hissbine"],
  ["Stilgar", "Suministra oxígeno", "Attactus espinoso o volátil"],
  ["Princess", "Protege del daño salvo asfixia", "Cataplant nociva o volátil"],
  ["Rogal", "Genera 6 U/s", "Cataplant nociva o volátil"],
  ["Bestefar", "Mejora la herramienta de terreno", "Boomalloon"],
  ["Enoki", "Mejora velocidad y salto", "Spewflower nociva o elegante"],
];
const terrain = [
  "Bosques, montañas y cavernas",
  "Cráteres, llanuras y cuevas",
  "Dunas, cañones y cavernas",
  "Bosques exóticos y relieves abruptos",
  "Colinas y bosques dispersos",
  "Glaciares, valles y cavernas heladas",
  "Cañones, terreno escarpado y vegetación hostil",
  "Tormentas de interferencia y bóvedas de Glitchwalkers",
];
const missions = [
  ["Planetfall", "Recoge el equipo inicial en la pista", "Impresora pequeña"],
  [
    "Astroneering Bas(e)ics",
    "Instala el oxigenador y conecta la impresora al refugio",
    "Conectores y 500 bytes",
  ],
  [
    "Breathing Space",
    "Conecta una línea de oxígeno",
    "Recipiente pequeño y 500 bytes",
  ],
  [
    "Resourcing",
    "Recoge cuatro unidades de compuesto y cuatro de resina",
    "Almacenamiento mediano, dos plataformas A y plano de oxigenador",
  ],
  [
    "Landfilling",
    "Llena un recipiente pequeño con suelo",
    "500 bytes",
    "Breathing Space",
  ],
  [
    "Talking Tungsten",
    "Funde wolframita para obtener tungsteno",
    "Planos de generador mediano y reflector",
    "Smelteringly Hot",
  ],
  [
    "Fuel for Thought",
    "Sintetiza hidrazina",
    "Propulsor de hidrazina y plano",
    "From Thin Air",
  ],
  ["Take a Byte", "Consigue otros 2000 bytes", "500 bytes", "For Science!"],
  [
    "Here We Go A Sampling",
    "Investiga diez muestras",
    "Tres juegos de conectores",
    "For Science!",
  ],
  [
    "Master of Unboxing",
    "Abre una unidad de investigación EXO",
    "Buggy y plano",
  ],
  [
    "Relocation Package",
    "Desbloquea e imprime un empaquetador",
    "Trituradora mediana y plano",
    "Movin’ & Haulin’",
  ],
];
const notes = [
  [
    "Glitchwalkers",
    "Llaves de bóveda",
    "Ajusta ubicación y giro de las llaves en el circuito de la bóveda para acceder al rootkit.",
  ],
  [
    "Glitchwalkers",
    "Aeoluz",
    "Registra las bóvedas como objetivos de tu partida. Los datos de atmósfera aún están pendientes.",
  ],
  [
    "Evento",
    "Plataforma de solicitudes EXO",
    "Envía los artículos que pida la campaña temporal. Comprueba el evento activo en el juego.",
  ],
  [
    "Evento",
    "Coleccionables temporales",
    "Cosmic Bauble, Cosmic Automaton y Noxomaton 002 pertenecen a eventos. Su disponibilidad cambia.",
  ],
  [
    "Megatech",
    "Construcción por fases",
    "El DLS y la terminal intermodal forman parte del contenido gratuito. El biodomo, el museo y la plataforma orbital requieren acceso a la expansión.",
  ],
  [
    "Flora",
    "Cultivo",
    "Recoge semillas de plantas mutantes para alimentar a los galastropodos. Consulta las preferencias en cada ficha.",
  ],
  [
    "Flora",
    "Plantas peligrosas",
    "Mantén distancia de las variantes volátiles y evita las nubes de gas de la flora nociva.",
  ],
];
const opts = (a, selected) =>
  a
    .map(
      (n) => `<option ${n === selected ? "selected" : ""}>${esc(n)}</option>`,
    )
    .join("");
const heading = (n, d) =>
  `<div class="pagehead"><div class="eyebrow">${esc(game.name)} / ${game.world}</div><h2>${n}</h2><p>${d}</p></div>`;
const field = (title, id, body) =>
  `<label class="field">${title}<select id="${id}">${body}</select></label>`;
const numeric = (title, id, val = 0) =>
  `<label class="field">${title}<input type="number" min="0" max="100000" value="${val}" id="${id}"></label>`;
const num = (id) => qty($("#" + id).value);
function extraDetails(t, x) {
  if (t === "planet") {
    const i = PLANETS.indexOf(x);
    return `<div class="detail-sub">Exploración · ${x.n}</div><p>${terrain[i]}</p>${fauna[i] ? "<p>Galastropodo · " + fauna[i][0] + "</p>" : ""}<button class="primary" data-dest="${x.n}">Preparar expedición</button>`;
  }
  if (t !== "recipe") return "";
  return `<div class="panel"><div class="label">${x.content} · ${x.checked ? "Ingredientes contrastados" : "Revisión pendiente"}</div>${x.en === "EXO Request Platform" ? "<p>La ficha de EXO difiere de la tabla de la impresora mediana. Se muestra esta última.</p>" : ""}
 ${x.power ? "<p>Consumo · " + x.power + " U/s</p>" : ""}${x.capacity ? "<p>Capacidad · " + x.capacity + "</p>" : ""}
 <p>${x.bytes != null ? (x.bytes ? fmt(x.bytes) + " bytes" : "Disponible al inicio") : x.unlock || "Sin coste registrado"}</p>
 ${rootkits[x.en] ? "<p>Aeoluz · " + rootkits[x.en] + "</p>" : ""}<label><input type="checkbox" data-tech="${x.n}" ${game.done[x.n] ? "checked" : ""}> Tecnología desbloqueada</label></div>`;
}
function check(k, n, state = game.done) {
  return `<label class="tick"><input type="checkbox" data-mark="${esc(k)}" ${state[k] ? "checked" : ""}>${esc(n)}</label>`;
}
function guide() {
  $("#guide").innerHTML =
    heading(
      "Guía de campo",
      "Selección de misiones iniciales, especies, eventos y expansiones.",
    ) +
    '<button class="secondary" data-go="missions">Misiones hasta los créditos →</button><h3 style="margin-top:24px">Misiones del registro</h3><div class="tiles">' +
    missions
      .map(
        ([n, o, r], i) =>
          `<div class="panel"><div class="label">${missions[i][3] ? "Requiere " + missions[i][3] : i ? "Requiere " + missions[i - 1][0] : "Inicio"}</div><h3>${n}</h3><p>${o}</p><p class="hint">Recompensa · ${r}</p>${check(n, "Completada")}</div>`,
      )
      .join("") +
    '</div><h3>Galastropodos</h3><div class="tiles">' +
    fauna
      .map(
        ([n, a, f], i) =>
          `<div class="panel"><div class="label">${worldNames[i]}</div><h3>${n}</h3><p>${a}</p><p class="hint">Semilla mutante favorita · ${f}</p>${check(n, "Descubierto")}<button class="chiplink" data-mission="xeno-${n}">Cómo encontrar a ${n} →</button></div>`,
      )
      .join("") +
    '</div><h3>Notas de campo</h3><div class="tiles">' +
    notes
      .map(
        ([c, n, d]) =>
          `<div class="panel"><div class="label">${c}</div><h3>${n}</h3><p>${d}</p></div>`,
      )
      .join("") +
    "</div>";
}
function goals(n) {
  const i = worldNames.indexOf(n);
  return i === 7
    ? ["Aterrizaje", "Bóveda alfa", "Bóveda delta", "Bóveda zeta"]
    : [
        "Aterrizaje",
        ...Array.from(
          { length: [1, 4].includes(i) ? 2 : 6 },
          (_, j) => "Cámara " + (j + 1),
        ),
        "Núcleo",
      ];
}
function progress(n) {
  const a = goals(n);
  return Math.round(
    (100 * a.filter((k) => game.worlds[n]?.checked?.[k]).length) / a.length,
  );
}
function games() {
  const w = worldData();
  $("#games").innerHTML =
    heading(
      "Partidas",
      "Cada partida conserva su plan, tecnologías, rutas y fábricas. El inventario depende del planeta activo.",
    ) +
    `<div class="two"><div class="panel">${field("Partida activa", "gameSelect", library.games.map((g, i) => '<option value="' + i + '" ' + (library.active === i ? "selected" : "") + ">" + esc(g.name) + "</option>").join(""))}
 <form id="newGame" class="actions"><input aria-label="Nombre de partida" maxlength="50" placeholder="Nombre de partida" required><button class="primary">Crear partida</button></form>
 <div class="actions"><button class="secondary" id="export">Exportar</button><label class="secondary">Importar copia<input hidden id="import" type="file" accept=".json"></label></div></div>
 <div class="panel">${field("Planeta activo", "worldSelect", opts(worldNames, game.world))}<button class="secondary" data-go="planner">Inventario · ${Object.values(w.stock).reduce((a, b) => a + b, 0)} unidades</button><p class="hint">Exploración según los hitos marcados</p>
 ${worldNames.map((n) => `<div class="meter"><span>${n}</span><progress value="${progress(n)}" max="100"></progress>${progress(n)}%</div>`).join("")}</div></div>
 <div class="two"><div class="panel"><h3>Hitos de ${game.world}</h3>${goals(
   game.world,
 )
   .map((k) => check(k, k, w.checked))
   .join("")}
 <h3>Logros personales</h3><p>${worldNames.filter((n) => progress(n) === 100).length} mundos completados · ${fauna.filter(([n]) => game.done[n]).length}/7 galastropodos</p><button class="secondary" data-go="guide">Registrar descubrimientos</button></div>
 <div class="panel"><h3>Bitácora local</h3><form id="entry">${field("Tipo", "kind", opts(["Base", "Vehículo", "Megaestructura", "Objetivo", "Misión", "Logro"]))}<div class="actions"><input placeholder="Nombre o descripción" aria-label="Descripción" required maxlength="90"><button class="primary">Registrar</button></div></form>
 ${w.entries.map((e, i) => `<div class="row"><label><input type="checkbox" data-entry="${i}" ${e.done ? "checked" : ""}> ${esc(e.kind)} · ${esc(e.title)}</label><button class="remove" data-drop="${i}" aria-label="Eliminar registro">×</button></div>`).join("")}
 <div class="actions"><button class="secondary" id="checkpoint">Registrar avance</button></div>${game.log.map((l) => '<p class="hint">' + esc(l) + "</p>").join("")}</div></div>`;
  $("#gameSelect").onchange = (e) => switchGame(Number(e.target.value));
  $("#worldSelect").onchange = changeWorld;
  $("#newGame").onsubmit = (e) => {
    e.preventDefault();
    let n = e.target.querySelector("input").value.trim();
    if (n) {
      library.games.push(fresh(n));
      switchGame(library.games.length - 1);
    }
  };
  $("#entry").onsubmit = (e) => {
    e.preventDefault();
    let title = e.target.querySelector("input").value.trim();
    if (title) {
      w.entries.push({ kind: $("#kind").value, title, done: false });
      persist();
      games();
    }
  };
  $("#checkpoint").onclick = () => {
    game.log.unshift(
      new Date().toLocaleString("es-CO") +
        " · " +
        game.world +
        " " +
        progress(game.world) +
        "% · " +
        w.entries.length +
        " registros",
    );
    persist();
    games();
  };
  $("#export").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ version: 2, game })], {
        type: "application/json",
      }),
    );
    a.download = "ASTRO-" + game.name + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  };
  $("#import").onchange = async (e) => {
    try {
      const f = e.target.files[0];
      if (!f) return;
      if (f.size > 3000000) throw Error();
      const data = JSON.parse(await f.text());
      if (data.version !== 2 || !validGame(data.game)) throw Error();
      data.game.name = data.game.name.slice(0, 70) + " (copia)";
      library.games.push(data.game);
      switchGame(library.games.length - 1);
    } catch {
      toast("Archivo inválido o incompatible. No se importó.");
      e.target.value = "";
    }
  };
}
function changeWorld(e) {
  game.world = e.target.value;
  worldData();
  switchGame(library.active);
}
document.addEventListener("change", ({ target: t }) => {
  const d = t.dataset;
  if (d.mark) {
    if (t.closest("#games")) {
      worldData().checked[d.mark] = t.checked;
      games();
    } else game.done[d.mark] = t.checked;
  } else if (d.tech) {
    game.done[d.tech] = t.checked;
    if ($("#tools").classList.contains("active")) toolsPage();
  } else if (d.entry) worldData().entries[d.entry].done = t.checked;
  else return;
  persist();
});
document.addEventListener("click", ({ target: t }) => {
  if (t.dataset.drop) {
    worldData().entries.splice(+t.dataset.drop, 1);
    persist();
    games();
  }
  if (t.dataset.dest) {
    game.target = t.dataset.dest;
    persist();
    dialog.close();
    go("travel");
  }
});

function setupPower() {
  $("#consumptionTable").innerHTML = consumption
    .map(
      ([n, w], i) =>
        `<label class="row"><span>${n} · ${w} U/s</span><input type="number" min="0" value="0" id="load${i}" data-load="${w}"></label>`,
    )
    .join("");
  $("#batteries").innerHTML =
    "<h3>Baterías cargadas</h3>" +
    ["Pequeñas", "Medianas", "Grandes"]
      .map((n, i) => numeric(n, "bat" + i))
      .join("");
  $$("#energy input,#energy select").forEach((e, i) => {
    const k = e.id || "generator" + i;
    if (game.power[k] != null) e.value = game.power[k];
    e.oninput = () => {
      game.power[k] = e.tagName === "SELECT" ? e.value : qty(e.value);
      persist();
      calcPower();
    };
  });
}
function machineDemand() {
  return $$("[data-load]").reduce(
    (a, b) => a + qty(b.value) * Number(b.dataset.load),
    0,
  );
}
function autonomy(d) {
  const ns = [0, 1, 2].map((i) => num("bat" + i));
  const energy = ns[0] * 32 + ns[1] * 512 + ns[2] * 8192,
    limit = ns[0] + ns[1] * 5 + ns[2] * 25;
  // Tiempo máximo con reparto ideal respetando los límites de cada grupo.
  let lo = 0,
    hi = energy / d;
  for (let j = 0; d && j < 50; j++) {
    const t = (lo + hi) / 2;
    if (
      ns.reduce(
        (s, n, i) => s + n * Math.min([32, 512, 8192][i], [1, 5, 25][i] * t),
        0,
      ) >=
      d * t
    )
      lo = t;
    else hi = t;
  }
  return `<div class="step">Demanda total · ${fmt(d)} U/s<br>Reserva · ${fmt(energy)} U · ${fmt(limit)} U/s máx.<br>Sin generación · ${!d ? "Sin demanda" : limit < d ? "Potencia insuficiente" : fmt(lo) + " s con reparto ideal"}</div>`;
}
function toolsPage() {
  const costs = RECIPES.filter((x) => x.bytes > 0),
    pending = costs.filter((x) => !game.done[x.n]);
  const total = pending.reduce((n, r) => n + r.bytes, 0);
  $("#tools").innerHTML =
    heading(
      "Calculadoras",
      "Comercio por lotes, almacenamiento, investigación y construcción por fases.",
    ) +
    `<div class="two"><div class="panel"><h3>Comercio</h3>${field("Destino del intercambio", "exchange", intercambios.map(([c, n, x, y], i) => `<option value="${i}">${n} · ${x} ${c} → ${y}</option>`).join(""))}${numeric("Unidades deseadas", "want", 10)}<p class="result" id="price"></p></div>
 <div class="panel"><h3>Almacenamiento</h3>${field("Recipiente de recursos", "bin", '<option value="32">Mediano · 32</option><option value="400">Grande · 400</option><option value="2000">XL · 2000</option>')}${numeric("Unidades de un mismo sólido", "units", 65)}<p class="result" id="bins"></p></div>
 <div class="panel"><h3>Investigación</h3><p>${pending.length} de ${costs.length} tecnologías con coste conocido pendientes. Se excluyen los costes desconocidos.</p>${numeric("Bytes disponibles", "bank", game.power.bank || 0)}<p class="result" id="remaining"></p>
 <details><summary>Tecnologías desbloqueadas</summary><div class="scrollList">${costs.map((x) => `<label class="tick"><input type="checkbox" data-tech="${x.n}" ${game.done[x.n] ? "checked" : ""}>${x.n} · ${fmt(x.bytes)}</label>`).join("")}</div></details></div>
 <div class="panel"><h3>Megatech</h3><p class="hint">Elige una fase o el total de una estructura. No sumes ambos al mismo proyecto.</p>${field("Proyecto", "mega", opts(RECIPES.filter((x) => x.g === "Megatech").map((x) => x.n)))}<div id="bill"></div></div></div>`;
  function update() {
    const [c, n, x, y] = intercambios[num("exchange")],
      lots = Math.ceil(num("want") / y);
    $("#price").textContent =
      fmt(lots * x) + " × " + c + " → " + fmt(lots * y) + " × " + n;
    $("#bins").textContent =
      Math.ceil(num("units") / num("bin")) + " recipientes";
    $("#remaining").textContent =
      fmt(Math.max(0, total - num("bank"))) + " bytes por reunir";
    const r = R[$("#mega").value];
    $("#bill").innerHTML =
      "<p>" +
      Object.entries(r.ings)
        .map(([n, v]) => v + " " + n)
        .join(" · ") +
      '</p><button class="primary" data-add="' +
      r.n +
      '">Añadir al plan</button>';
  }
  $("#tools").oninput = (e) => {
    if (e.target.id === "bank") {
      game.power.bank = num("bank");
      persist();
    }
    update();
  };
  update();
}
function travel() {
  const p = P[game.target],
    w = worldData(p.n);
  const choices = [
    "Oxigenador",
    "Conectores de oxígeno",
    "Energía de reserva",
    "Combustible de regreso",
    "Baliza",
    "Impresora pequeña",
    "Refugio portátil",
    "Almacenamiento mediano",
  ];
  const next = goals(p.n).find((k) => !w.checked[k]);
  const minerals = [
    ...p.rs,
    ...Object.keys(p.gs).filter((k) => p.gs[k]),
    ...MATERIALS.filter((m) => m.loc.includes("Todos")).map((m) => m.n),
  ];
  $("#travel").innerHTML =
    heading(
      "Expediciones",
      "Prepara la carga desde " +
        game.world +
        ". El equipo y los recursos se guardan por destino.",
    ) +
    `<div class="two"><div class="panel">${field("Destino", "dest", opts(worldNames, game.target))}
 <div class="row">${av(p.n, "planet")}<b>${p.t}</b>${p.d}</div><p>${terrain[worldNames.indexOf(p.n)]}</p><p class="result">${next ? "Siguiente hito · " + next : "Exploración registrada al 100 %"}</p>
 <p>${p.core ? `Cámara · ${p.gate} U/s durante 30 s. Lleva ${coreCargo(p)} al núcleo para obtener dos trípticos. Guarda uno para el satélite.` : "Acceso especial de Glitchwalkers. El cálculo de transporte estándar no se aplica."}</p>
 ${p.core ? `<button class="chiplink" data-mission="${p.n}">Misión de ${p.n} →</button>` : ""}<h3>Equipo para una base</h3>
 ${choices.map((k) => `<label class="tick"><input type="checkbox" data-kit="${k}" ${w.checked[k] ? "checked" : ""}>${k}</label>`).join("")}</div>
 <div class="panel"><h3>Recogida en ${p.n}</h3>${minerals.map((n) => `<label class="row">${n}<input type="number" min="0" data-cargo="${n}" value="${w.cargo[n] || 0}"></label>`).join("")}
 ${numeric("Espacios pequeños libres por viaje", "seats", 8)}<p class="result" id="transport"></p><p class="hint">Viajes de ida y vuelta entre dos planetas, con cuatro encendidos por viaje. Introduce la capacidad útil después de reservar el equipo. Los gases se cuentan por recipientes.</p>
 <button class="primary" id="route">Guardar ruta de recogida</button></div></div>
 <div class="panel"><h3>Red de suministro</h3>${game.routes.map((l, i) => `<div class="row">${esc(l)}<button aria-label="Eliminar ruta" class="remove" data-route="${i}">×</button></div>`).join("") || '<p class="hint">Sin rutas guardadas.</p>'}</div>`;
  hydrate($("#travel"));
  $("#dest").onchange = (e) => {
    game.target = e.target.value;
    persist();
    travel();
  };
  const update = () => {
    const count = Object.values(w.cargo).reduce((a, b) => a + b, 0),
      trips = Math.ceil(count / num("seats"));
    const valid =
      p.n !== game.world &&
      ![p.n, game.world].includes("Aeoluz") &&
      num("seats") > 0;
    $("#transport").textContent =
      count +
      " espacios · " +
      (valid
        ? trips +
          " viajes · " +
          trips +
          " propulsores sólidos o " +
          Math.ceil(trips / 2) +
          " cargas de hidrazina"
        : "Selecciona dos mundos del sistema base distintos y capacidad positiva");
    $("#route").disabled = !valid || !count;
  };
  $("#travel").oninput = (e) => {
    let t = e.target;
    if (t.dataset.cargo) w.cargo[t.dataset.cargo] = qty(t.value);
    if (t.dataset.kit) w.checked[t.dataset.kit] = t.checked;
    persist();
    update();
  };
  $("#route").onclick = () => {
    game.routes.push(
      p.n +
        " → " +
        game.world +
        " · " +
        Object.entries(w.cargo)
          .filter(([, v]) => v)
          .map(([n, v]) => v + " " + n)
          .join(", ") +
        " · " +
        $("#transport").textContent,
    );
    persist();
    travel();
  };
  $$("[data-route]").forEach(
    (b) =>
      (b.onclick = () => {
        game.routes.splice(+b.dataset.route, 1);
        persist();
        travel();
      }),
  );
  update();
}
