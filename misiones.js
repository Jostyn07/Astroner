// Las tareas de preparación son sugerencias. Los hitos planetarios se comparten
// con Partidas y los nuevos marcadores viajan en la misma copia JSON v2.
const preparation = [
  {
    id: "base",
    title: "Base en Sylva",
    art: "Horno de fundición",
    intro:
      "Monta un taller que te permita investigar planos y fundir los metales de tu primera nave.",
    steps: [
      [
        "Resourcing",
        "Reúne 4 compuestos y 4 resinas",
        "Recoge el equipo de la pista, instala el oxigenador en el refugio y extiende conectores hasta los depósitos.",
      ],
      [
        "ruta:investigacion",
        "Pon en marcha la investigación",
        "Fabrica la impresora mediana con 2 compuestos y úsala para imprimir la cámara de investigación. Instálala en una plataforma con energía y procesa muestras para conseguir bytes.",
      ],
      [
        "ruta:horno",
        "Funde 3 unidades de laterita",
        "Desbloquea el horno, instálalo en otra plataforma y extrae laterita en las cuevas. Reserva 3 unidades de aluminio para la nave y su propulsor.",
      ],
    ],
    recipes: [
      "Impresora mediana",
      "Plataforma grande B",
      "Cámara de investigación",
      "Horno de fundición",
    ],
  },
  {
    id: "vuelo",
    title: "Primer vuelo",
    art: "Propulsor de combustible sólido",
    intro:
      "Prepara un viaje de ida y vuelta a Desolo para conseguir el tungsteno del laboratorio.",
    steps: [
      [
        "ruta:nave",
        "Imprime la nave pequeña",
        "Usa 3 compuestos en la impresora mediana para fabricar la grande. Desbloquea la nave e imprímela con 2 unidades de aluminio.",
      ],
      [
        "ruta:propulsor",
        "Asegura el regreso",
        "Fabrica un propulsor de combustible sólido con 1 aluminio y 1 amonio. Uno nuevo cubre los cuatro encendidos del viaje. Lleva un oxigenador y conectores para explorar.",
      ],
      [
        "Talking Tungsten",
        "Trae wolframita de Desolo y fúndela",
        "Busca vetas en las cuevas de la luna. Regresa a Sylva y funde al menos una unidad para obtener tungsteno.",
      ],
    ],
    recipes: [
      "Impresora grande",
      "Nave pequeña",
      "Propulsor de combustible sólido",
      "Oxigenador",
    ],
    destination: "Desolo",
  },
  {
    id: "industria",
    title: "Química y gases",
    art: "Condensador atmosférico",
    intro:
      "Con estas estaciones podrás fabricar los compuestos de los núcleos y mejorar el taladro.",
    steps: [
      [
        "ruta:laboratorio",
        "Construye el laboratorio químico",
        "Funde cuarzo y arcilla para obtener vidrio y cerámica. Combínalos con el tungsteno en la impresora mediana.",
      ],
      [
        "ruta:condensador",
        "Instala un condensador atmosférico",
        "Haz otro viaje con combustible nuevo. Recoge hematita en la superficie de Glacio y fúndela para obtener hierro. Añade vidrio y plástico del laboratorio para imprimir el condensador.",
      ],
      [
        "ruta:taladro",
        "Prepara el descenso",
        "En Sylva, recoge hidrógeno para fabricar hidrazina y luego grafeno. Convierte 2 grafenos en 1 diamante para el taladro de terreno 3. Lleva energía, oxígeno y un recipiente con suelo para trazar rampas.",
      ],
    ],
    recipes: [
      "Laboratorio químico",
      "Condensador atmosférico",
      "Taladro de terreno 3",
    ],
    destination: "Glacio",
  },
];
const coreTips = {
  Sylva:
    "Busca cuarzo en las cavernas y guárdalo sin fundir. Sigue la brújula hasta la primera estructura morada.",
  Desolo:
    "Funde 2 esfaleritas en Sylva antes de salir. En Desolo, busca una de las dos cámaras sobre el ecuador.",
  Calidor:
    "Recoge azufre con el condensador en Calidor. En el laboratorio, combina 4 unidades de carbono y 2 dosis de azufre para preparar la carga del núcleo.",
  Vesania:
    "Capta hidrógeno en Vesania y fabrica 2 hidrazinas con 4 amonios. Combínalas con 2 grafitos en el laboratorio.",
  Novus:
    "Capta metano en Novus. Combina 2 dosis con 2 resinas y 2 cuarzos en el laboratorio. Las dos cámaras están en el ecuador.",
  Glacio:
    "Prepara 4 grafenos en tu base y conviértelos en 2 diamantes. Glacio carece del hidrógeno que necesitas para la hidrazina.",
  Atrox:
    "Llena ambos recipientes en Sylva o Vesania antes de despegar. Atrox carece de hidrógeno. Protege el equipo de la flora hostil.",
};
const coreWorlds = PLANETS.filter((p) => p.core);
function coreCargo(p) {
  return M[p.core].c === "Gas"
    ? "2 recipientes llenos de hidrógeno"
    : "2 × " + p.core;
}
function worldMission(p) {
  const flags = game.worlds[p.n]?.checked || {};
  const active = goals(p.n).filter((k) => k.startsWith("Cámara ") && flags[k]);
  const small = p.gate <= 8;
  const generator = small ? "Generador pequeño" : "Generador mediano";
  const power = generators.find(([name]) => name === generator)[1];
  const count = Math.ceil(p.gate / power);
  const supply = small
    ? "generadores pequeños con materia orgánica"
    : "generadores medianos con carbono";
  return {
    id: p.n,
    title: p.n,
    art: p.n,
    destination: p.n,
    world: p.n,
    intro: coreTips[p.n],
    recipes: [generator, "Taladro de terreno 3"],
    steps: [
      [
        active[0] || "Cámara 1",
        "Activa una cámara de superficie",
        `Suministra ${p.gate} U/s durante 30 s. Puedes conectar ${count} ${supply}. ` +
          (active.length > 1
            ? "Hay varias activas. Edítalas en Partidas."
            : `En Partidas se marca «${active[0] || "Cámara 1"}».`),
        active.length > 1,
      ],
      [
        "Núcleo",
        "Activa el núcleo de " + p.n,
        `Baja con ${coreCargo(p)}. Inserta los recursos por separado para crear dos trípticos geométricos. Coloca uno en la ranura de la cara opuesta del núcleo.`,
      ],
      [
        "Tríptico",
        "Guarda el segundo tríptico",
        `Reserva el de ${p.n} para el satélite. Si te falta, vuelve al núcleo con otra unidad del recurso. Usa la piedra extraña para regresar a la superficie.`,
      ],
    ],
  };
}
const satellite = {
  id: "satelite",
  title: "Satélite",
  art: null,
  intro:
    "Tras activar el primer núcleo, vuela al satélite no identificado que aparece sobre el sol. Encaja cada tríptico en la ranura de su mismo símbolo. Puedes entregarlos en varios viajes.",
};
function missionProgress(m) {
  const flags = m.world ? game.worlds[m.world]?.checked : game.done;
  const completed = m.steps.filter(([key]) => flags?.[key]).length;
  return { ...m, completed, done: completed === m.steps.length };
}
function missionRoute() {
  const worlds = coreWorlds.map(worldMission).map(missionProgress);
  const stages = [...preparation.map(missionProgress), ...worlds];
  const ready = worlds.every(
    (m) => m.done && game.worlds[m.world].checked.Entregado,
  );
  const end = {
    ...satellite,
    done: ready && !!game.done["ruta:final"],
    ready,
  };
  const started = worlds.some((m) => m.completed);
  const next =
    worlds.find((m) => m.completed && !m.done) ||
    (started ? worlds : stages).find((m) => !m.done) ||
    end;
  return { title: "Ruta al final", stages: [...stages, end], next, end };
}
function missionTracks() {
  return [
    missionRoute(),
    ...extraRoutes.map(({ title, stages: list }) => {
      const stages = list.map(missionProgress);
      const next =
        stages.find((m) => m.completed && !m.done) ||
        stages.find((m) => !m.done) ||
        stages.at(-1);
      return { title, stages, next };
    }),
  ];
}
function updateMissionLink() {
  const { next, end } = missionRoute();
  $("#missionLink").textContent = end.done
    ? "Final alcanzado ✓"
    : "Misiones · " + next.title;
}

// Mapa de misiones: nodos, panel lateral y avances.
function missionStats({ stages, end }) {
  const count = (k) =>
    coreWorlds.filter((p) => game.worlds[p.n]?.checked?.[k]).length;
  const metrics = end
    ? [
        ["Núcleos activos", count("Núcleo"), coreWorlds.length],
        ["Trípticos instalados", count("Entregado"), coreWorlds.length],
      ]
    : [
        ["Misiones", stages.filter((m) => m.done).length, stages.length],
        [
          "Objetivos",
          stages.reduce((sum, m) => sum + m.completed, 0),
          stages.reduce((sum, m) => sum + m.steps.length, 0),
        ],
      ];
  return metrics
    .map(
      ([label, n, total]) =>
        `<div><b>${n} / ${total}</b> ${label}<progress aria-label="${label}" value="${n}" max="${total}"></progress></div>`,
    )
    .join("");
}

let mmId = null;
let mmUndoTimer;

const mmDelivered = () =>
  coreWorlds.filter((p) => game.worlds[p.n]?.checked?.Entregado).length;
const mmFlags = (m) => (m.world ? worldData(m.world).checked : game.done);

function mmModel(id) {
  const tracks = missionTracks();
  const all = tracks.flatMap((t) => t.stages);
  const track =
    tracks.find((t) => t.stages.some((s) => s.id === id)) || tracks[0];
  const m = track.stages.find((s) => s.id === id) || track.next;
  return { tracks, all, track, m };
}
function mmLanes({ stages, end, title }) {
  if (end)
    return [
      ["Preparación opcional", stages.slice(0, preparation.length)],
      ["Núcleos", stages.filter((m) => m.world)],
      ["Final", [end]],
    ];
  if (stages[0].chapter)
    return [...new Set(stages.map((m) => m.chapter))].map((name) => [
      name,
      stages.filter((m) => m.chapter === name),
    ]);
  if (stages.length > 7)
    return [
      ["Inicio", stages.slice(0, 1)],
      [title, stages.slice(1, -1)],
      ["Cierre", stages.slice(-1)],
    ];
  return [[title, stages]];
}
// Estado visible de un nodo. Los bloqueos son avisos: todo se puede abrir.
function mmInfo(m, { track, all }) {
  const final = m === track.end;
  const missing = final
    ? []
    : (m.related || [])
        .map((id) => all.find((s) => s.id === id))
        .filter((s) => !s.done);
  const cores = coreWorlds.filter((p) => game.worlds[p.n]?.checked?.["Núcleo"]);
  const count = final ? mmDelivered() + (m.done ? 1 : 0) : m.completed;
  const total = final ? coreWorlds.length + 1 : m.steps.length;
  const state = m.done
    ? "done"
    : (final ? !cores.length : missing.length)
      ? "locked"
      : count
        ? "active"
        : "open";
  const next = m === track.next && !m.done;
  const text = {
    done: "Completada",
    locked: "Bloqueada",
    active: "En curso",
    open: "Disponible",
  }[state];
  return {
    state,
    next,
    missing,
    p: Math.round((100 * count) / total),
    meta:
      state === "done"
        ? "✓"
        : state === "locked"
          ? "Bloqueada"
          : (next ? "▸ " : "") + count + "/" + total,
    label: `${m.title}. ${text}${next ? ", siguiente recomendada" : ""}. ${count} de ${total}.`,
  };
}
const mmHeading = (info) => info.meta.replace("▸", "Siguiente ·");
function mmArt(m) {
  return m.art
    ? av(m.art, P[m.art] ? "planet" : "item")
    : '<span class="visual">◇</span>';
}

function mmMap(ctx) {
  const lanes = mmLanes(ctx.track);
  return lanes
    .map(([name, items], l) => {
      const cells = items
        .map((m, i) => {
          const info = mmInfo(m, ctx);
          const last =
            i < items.length - 1 ? "" : l < lanes.length - 1 ? "lane" : "track";
          return `<li class="mm-cell" data-id="${m.id}" data-state="${info.state}" ${info.next ? "data-next" : ""} ${last ? `data-last="${last}"` : ""} style="--p:${info.p};--tone:${P[m.destination]?.col || "var(--mint)"}">
            <button class="mm-node" data-node="${m.id}" aria-label="${esc(info.label)}" ${m.id === ctx.m.id ? 'aria-current="step"' : ""}>
              <span class="mm-ring"><span class="mm-disc">${mmArt(m)}</span></span>
              <span class="mm-name">${m.title}</span>
              <small class="mm-meta">${info.meta}</small>
            </button></li>`;
        })
        .join("");
      return `${l ? `<div class="mm-drop" data-lane="${l}"></div>` : ""}
        <div class="mm-lane ${items.length === 1 ? "mm-solo" : ""}"><div class="label">${name}</div>
        <ol style="--n:${items.length}">${cells}</ol></div>`;
    })
    .join("");
}
function mmPills({ tracks, track }) {
  return tracks
    .map((t, i) => {
      const done = t.stages.filter((s) => s.done).length;
      return `<button class="pill ${t === track ? "active" : ""}" aria-pressed="${t === track}" data-track="${i}">
        ${t.title} <small>${done}/${t.stages.length}</small></button>`;
    })
    .join("");
}

// Materiales de cada paso, por clave. Un texto toma los ingredientes de esa
// receta. Solo figuran las cantidades que indica el paso o el catálogo.
const stepNeeds = {
  Resourcing: { Compuesto: 4, Resina: 4 },
  "ruta:investigacion": { Compuesto: 2 },
  "ruta:horno": { Laterita: 3 },
  "ruta:nave": { Compuesto: 3, Aluminio: 2 },
  "ruta:propulsor": { Aluminio: 1, Amonio: 1 },
  "Talking Tungsten": { Wolframita: 1 },
  "ruta:laboratorio": "Laboratorio químico",
  "ruta:condensador": "Condensador atmosférico",
  "ruta:taladro": "Taladro de terreno 3",
  "suelo:llenar": { Resina: 2 },
  "suelo:orden": { Resina: 8 },
  "convoy:vehiculos": { Laterita: 3, Compuesto: 1 },
  "convoy:viaje": { Laterita: 8 },
  "reserva:litio": { Litio: 2, Zinc: 2 },
  "reciclaje:triturar": { Hierro: 2, Chatarra: 3 },
  "reciclaje:envio": { Chatarra: 3 },
  "reciclaje:brazo": "Brazo automático",
  "vuelo:gases": { Amonio: 4, Hidrógeno: 2 },
  "Fuel for Thought": { Amonio: 2, Hidrógeno: 1 },
  "nano:acero": "Acero",
  "nano:titanio": "Aleación de titanio",
  "nano:final": "Nanocarbono",
  "sondas:crear": { Acero: 7 },
  "xeno:objeto": { Esfalerita: 3 },
  "tren:hielo": { "Chip EXO": 1 },
  "tren:argon": { Argón: 20 },
  "tren:desierto": { "Chip EXO": 2 },
  "tren:cole": {
    "Chip EXO": 1,
    "Aleación de aluminio": 1,
    "Carburo de tungsteno": 1,
    Cobre: 1,
  },
  "tren:bosque": { "Chip EXO": 3 },
  "tren:astronio": { Astronio: 32 },
};
function mmNeeds(m, key) {
  const needs =
    m.world && key === "Núcleo" ? { [P[m.world].core]: 2 } : stepNeeds[key];
  return typeof needs === "string" ? R[needs].ings : needs || {};
}
const mmPercent = (have, need) => Math.min(100, (100 * have) / need);
function mmNeed([n, need]) {
  const have = worldData().stock[n] || 0;
  return `<div class="mm-need" data-need="${n}" data-total="${need}" style="--p:${mmPercent(have, need)}">
    ${av(n)}<span><b>${n}</b><small>Inventario de ${game.world}</small></span>
    <strong><input type="number" min="0" max="100000" value="${have}" data-have aria-label="${n} en el inventario">/${need}</strong>
    <button data-stock-step="-1" aria-label="Quitar una unidad de ${n}">−</button>
    <button data-stock-step="1" aria-label="Añadir una unidad de ${n}">+</button></div>`;
}
// Guarda una existencia y actualiza todas sus fichas visibles.
function mmStock(n, value) {
  const s = worldData().stock;
  s[n] = qty(value);
  persist();
  const input = document.querySelector(`#stock [data-stock="${n}"]`);
  if (input) input.value = s[n];
  $$("#missions .mm-need").forEach((box) => {
    if (box.dataset.need !== n) return;
    box.style.setProperty("--p", mmPercent(s[n], box.dataset.total));
    box.querySelector("input").value = s[n];
  });
}
function mmSteps(m) {
  const flags = mmFlags(m);
  const open = m.steps.findIndex(([key]) => !flags[key]);
  return `<ol class="mm-steps">${m.steps
    .map(([key, title, hint, locked], i) => {
      const done = !!flags[key];
      return `<li class="mm-step ${done ? "done" : ""} ${i === open ? "open" : ""}">
        <button class="mm-check" role="checkbox" aria-checked="${done}" aria-label="${esc(title)}" data-step="${i}" data-key="${key}" ${locked ? "disabled" : ""}></button>
        <div><button class="mm-title" data-fold="${i}" aria-expanded="${i === open}"><small>Paso ${i + 1}</small>${title}</button>
          <div class="mm-fold"><div><p>${hint}</p>${Object.entries(mmNeeds(m, key)).map(mmNeed).join("")}</div></div>
        </div></li>`;
    })
    .join("")}</ol>`;
}
function mmSatellite(ctx) {
  const { track, m } = ctx;
  const worlds = track.stages.filter((s) => s.world);
  const delivered = mmDelivered();
  const slots = worlds
    .map((w, i) => {
      const on = !!game.worlds[w.world]?.checked?.Entregado;
      const locked = !w.done && !on;
      const a = (i * 2 * Math.PI) / worlds.length;
      return `<button class="mm-slot" style="left:${50 + 39 * Math.sin(a)}%;top:${50 - 39 * Math.cos(a)}%;--tone:${P[w.world].col}"
        ${locked ? `data-node="${w.id}"` : `data-deliver="${w.world}" aria-pressed="${on}"`}
        aria-label="${w.world}: ${on ? "tríptico instalado" : locked ? "falta activar el núcleo, abrir misión" : "instalar tríptico"}"
        title="${w.world} · ${on ? "Instalado" : locked ? "Falta el núcleo" : "Por instalar"}">${av(w.world, "planet")}<span>${w.world}</span></button>`;
    })
    .join("");
  return `<div class="mm-orbit">${slots}
      <button class="mm-core" data-final aria-pressed="${m.done}" ${m.ready ? "" : "disabled"} aria-label="Piedra extraña central">${m.done ? "✓" : "◇"}</button>
    </div>
    <p class="mm-orbit-status" role="status"><b>${delivered} / ${worlds.length}</b> trípticos instalados · ${
      m.done
        ? "¡Llegaste a los créditos!"
        : m.ready
          ? "Interactúa con la piedra extraña central y márcala al terminar."
          : "Toca un mundo para instalar su tríptico. Los atenuados necesitan su núcleo."
    }</p>`;
}
function mmFooter(ctx) {
  const { track, m } = ctx;
  const { stages, next, end } = track;
  const following =
    stages.slice(stages.indexOf(m) + 1).find((s) => !s.done) || next;
  return `${m.done ? `<p class="mm-done">✓ ${m === end ? "Ruta completada" : "Misión completada"}</p>` : ""}
    <div class="actions">
      ${following !== m ? `<button class="primary" data-node="${following.id}">Siguiente · ${following.title} →</button>` : ""}
      ${m.destination ? `<button class="secondary" data-dest="${m.destination}">Expedición a ${m.destination}</button>` : ""}
      ${m.recipes ? '<button class="secondary" data-plan>Añadir recetas al plan</button>' : ""}
      ${m.world ? '<button class="textbutton" data-go="energy">Calcular energía</button>' : ""}
      ${m === end ? '<button class="secondary" data-go="games">Ver partida</button>' : ""}
    </div>`;
}
function mmPanel(ctx) {
  const { track, m } = ctx;
  const info = mmInfo(m, ctx);
  const p = P[m.world];
  const final = m === track.end;
  const category = !track.end
    ? m.destination || "Misión opcional"
    : p
      ? "Núcleo"
      : final
        ? "Final"
        : "Preparación opcional";
  const notice = info.missing.length
    ? `<nav class="mm-notice" aria-label="Requisitos">Antes necesitas ${info.missing.map((s) => `<button class="chiplink" data-node="${s.id}">↗ ${s.title}</button>`).join("")}</nav>`
    : final && info.state === "locked"
      ? '<p class="mm-notice">El satélite aparece al activar el primer núcleo.</p>'
      : "";
  return `<button class="mm-close" aria-label="Cerrar misión">×</button>
    <div class="mission-cover" style="--tone:${P[m.destination]?.col || "var(--mint)"}">
      <div><div class="label">${category} · <span data-slot="state">${mmHeading(info)}</span></div>
        <h3 tabindex="-1">${p ? "Despierta " : ""}${m.title}</h3>
        ${
          p
            ? `<div class="mission-cargo"><b>ϟ ${p.gate} U/s</b> · 30 s
          <button data-detail="material" data-name="${p.core}">${av(p.core)} ${coreCargo(p)}</button></div>`
            : ""
        }
      </div>${mmArt(m)}
    </div>
    <div class="mission-body">
      <p>${m.intro}</p>${notice}
      <div data-slot="tasks">${final ? mmSatellite(ctx) : mmSteps(m)}</div>
      ${m.recipes ? `<div class="mission-recipes"><div class="label">Recetas útiles</div>${chips(m.recipes, "recipe")}</div>` : ""}
      <div data-slot="footer">${mmFooter(ctx)}</div>
    </div>`;
}

// Actualiza el mapa sin reconstruirlo para que las transiciones se vean.
function mmRefresh(ctx) {
  const root = $("#missions");
  const lanes = mmLanes(ctx.track);
  for (const m of ctx.track.stages) {
    const cell = root.querySelector(`.mm-cell[data-id="${m.id}"]`);
    const info = mmInfo(m, ctx);
    if (cell.dataset.state !== "done" && info.state === "done") {
      cell.classList.remove("mm-burst");
      void cell.offsetWidth;
      cell.classList.add("mm-burst");
    }
    cell.dataset.state = info.state;
    cell.toggleAttribute("data-next", info.next);
    cell.style.setProperty("--p", info.p);
    cell.querySelector(".mm-meta").textContent = info.meta;
    cell.querySelector(".mm-node").setAttribute("aria-label", info.label);
  }
  root.querySelectorAll(".mm-drop").forEach((drop) => {
    const l = +drop.dataset.lane;
    drop.toggleAttribute(
      "data-lit",
      lanes[l - 1][1].every((s) => s.done) ||
        lanes
          .slice(l)
          .some(([, items]) => items.some((s) => s.done || s.completed)),
    );
  });
  root.querySelector(".mission-stats").innerHTML = missionStats(ctx.track);
  root.querySelector(".mission-routes").innerHTML = mmPills(ctx);
}
function mmSelect(id, open = true) {
  const root = $("#missions");
  const ctx = mmModel(id);
  mmId = game.follow = ctx.m.id;
  persist();
  updateActiveMission();
  if (!root.querySelector(`.mm-cell[data-id="${mmId}"]`))
    return mmDraw(mmId, open);
  root
    .querySelectorAll(".mm-node")
    .forEach((n) =>
      n.dataset.node === mmId
        ? n.setAttribute("aria-current", "step")
        : n.removeAttribute("aria-current"),
    );
  const card = root.querySelector(".mission-card");
  card.style.setProperty("--tone", P[ctx.m.destination]?.col || "var(--mint)");
  card.innerHTML = mmPanel(ctx);
  hydrate(card);
  card.scrollTop = 0;
  card.classList.remove("mm-swap");
  void card.offsetWidth;
  card.classList.add("mm-swap");
  root.classList.toggle("mm-open", open);
  if (open && matchMedia("(max-width: 1100px)").matches)
    card.querySelector("h3").focus({ preventScroll: true });
}
function mmDraw(id, open) {
  const ctx = mmModel(id || game.follow);
  const { track, m } = ctx;
  mmId = m.id;
  const root = $("#missions");
  root.classList.toggle("mm-open", !!open);
  root.innerHTML = `
    <div class="mission-head">
      <div class="pagehead"><div class="eyebrow">Juego base · ASTRONEER</div>
        <h2>${track.title}</h2><p>${esc(game.name)} · ${track.end ? "Puedes cambiar el orden." : "Ruta opcional. Marca tus avances."}</p>
      </div>
      <div class="mission-stats" role="status">${missionStats(track)}</div>
    </div>
    <nav class="filters mission-routes" aria-label="Rutas de misiones">${mmPills(ctx)}</nav>
    <div class="mm-layout">
      <div class="mm-map" role="group" aria-label="Mapa de ${track.title}">${mmMap(ctx)}</div>
      <div class="mm-backdrop"></div>
      <article class="mission-card" style="--tone:${P[m.destination]?.col || "var(--mint)"}">${mmPanel(ctx)}</article>
    </div>
    <div class="mm-undo" role="status"></div>
    <p class="hint">${
      track.end
        ? "Con una cámara activa por mundo basta para abrir el núcleo. Las cámaras restantes y las expansiones son opcionales. En el registro del juego, busca «Multi-Core Processing» y «Through the Looking Glass»."
        : "Estos recorridos de ASTRO son opcionales para llegar a los créditos. Consulta el registro del juego para reclamar recompensas y desbloquear los siguientes encargos."
    }</p>`;
  hydrate(root);
  mmRefresh(ctx);
  root.onclick = mmClick;
  root.onkeydown = mmKey;
  root.onchange = (e) => {
    if ("have" in e.target.dataset)
      mmStock(e.target.closest("[data-need]").dataset.need, e.target.value);
  };
  updateActiveMission();
}
function showMissions(id) {
  if (id) {
    game.follow = mmModel(id).m.id;
    persist();
  }
  mmDraw(id, !!id);
}
function updateMissionLink() {
  const { next, end } = missionRoute();
  const followed = missionTracks()
    .flatMap((t) => t.stages)
    .find((s) => s.id === game.follow);
  $("#missionLink").textContent =
    followed && !followed.done
      ? "Continuar · " + followed.title
      : end.done
        ? "Final alcanzado ✓"
        : "Misiones · " + next.title;
}

// Misión seguida o, si ya terminó, la siguiente de su ruta.
function updateActiveMission() {
  let ctx = mmModel(game.follow);
  if (ctx.m.done) ctx = mmModel(ctx.track.next.id);
  if (ctx.m.done)
    ctx = mmModel(
      ctx.tracks.find((t) => !t.next.done)?.next.id || ctx.track.next.id,
    );
  const { m, track } = ctx;
  const i = m.steps?.findIndex(([key]) => !mmFlags(m)[key]);
  const detail = m.done
    ? "Completada"
    : m === track.end
      ? `${mmDelivered()}/${coreWorlds.length} trípticos instalados`
      : `Paso ${i + 1}/${m.steps.length} · ${m.steps[i][1]}`;
  const button = $("#activeMission");
  button.dataset.mission = m.id;
  button.innerHTML = `<b>◇ ${m.title}</b><small>${detail}</small>`;
}
// Busca por título y por los nombres del registro que cita cada misión.
function missionSearch(q) {
  return missionTracks().flatMap(({ title, stages }) =>
    stages
      .filter((m) => {
        const steps = m.steps || [];
        const quoted = [m.intro, ...steps.flatMap(([, t, h]) => [t, h])]
          .join(" ")
          .match(/«[^»]+»/g);
        const keys = steps
          .map(([key]) => key)
          .filter((key) => stepNeeds[key] && !key.includes(":"));
        return norm([m.title, ...(quoted || []), ...keys].join(" ")).includes(
          q,
        );
      })
      .map((m) => ({ id: m.id, title: m.title, track: title })),
  );
}
function mmUndo(text, undo) {
  const bar = $(".mm-undo");
  bar.innerHTML = `${esc(text)} <button class="textbutton">Deshacer</button>`;
  bar.classList.add("show");
  bar.querySelector("button").onclick = () => {
    undo();
    bar.classList.remove("show");
  };
  clearTimeout(mmUndoTimer);
  mmUndoTimer = setTimeout(() => bar.classList.remove("show"), 5000);
}
// Aplica un cambio de avance y repinta solo lo necesario.
function mmCommit(change, message) {
  const root = $("#missions");
  const apply = (fn, note) => {
    fn();
    persist();
    const ctx = mmModel(mmId);
    mmRefresh(ctx);
    const tasks = root.querySelector('[data-slot="tasks"]');
    if (ctx.m === ctx.track.end) {
      tasks.innerHTML = mmSatellite(ctx);
      hydrate(tasks);
    } else mmPatchSteps(ctx.m);
    root.querySelector('[data-slot="state"]').textContent = mmHeading(
      mmInfo(ctx.m, ctx),
    );
    root.querySelector('[data-slot="footer"]').innerHTML = mmFooter(ctx);
    updateActiveMission();
    if (note) mmUndo(note, () => apply(change.undo));
  };
  apply(change.run, message);
}
function mmPatchSteps(m) {
  const flags = mmFlags(m);
  const open = m.steps.findIndex(([key]) => !flags[key]);
  document.querySelectorAll("#missions .mm-step").forEach((li, i) => {
    const [key, , hint] = m.steps[i];
    const done = !!flags[key];
    // La cámara registrada puede cambiar al desmarcarla.
    li.querySelector(".mm-check").dataset.key = key;
    li.querySelector(".mm-fold p").textContent = hint;
    li.classList.toggle("done", done);
    li.classList.toggle("open", i === open);
    li.querySelector(".mm-check").setAttribute("aria-checked", done);
    li.querySelector(".mm-title").setAttribute("aria-expanded", i === open);
  });
}
function mmClick(e) {
  const root = $("#missions");
  const b = e.target.closest("button");
  if (
    e.target.classList.contains("mm-backdrop") ||
    b?.classList.contains("mm-close")
  ) {
    root.classList.remove("mm-open");
    root.querySelector(`.mm-node[data-node="${mmId}"]`)?.focus();
    return;
  }
  if (!b) return;
  const d = b.dataset;
  if (d.node) mmSelect(d.node);
  else if (d.track) {
    const next = missionTracks()[d.track].next.id;
    game.follow = next;
    persist();
    mmDraw(next, false);
    root.querySelector(`.pill[data-track="${d.track}"]`).focus();
  } else if (d.fold) {
    const li = b.closest(".mm-step");
    b.setAttribute("aria-expanded", li.classList.toggle("open"));
  } else if (d.step) {
    const { m } = mmModel(mmId);
    const [key, title] = m.steps[d.step];
    const flags = mmFlags(m);
    const value = !flags[key];
    mmCommit(
      { run: () => (flags[key] = value), undo: () => (flags[key] = !value) },
      value ? `«${title}» completado.` : "",
    );
    root.querySelector(`.mm-check[data-step="${d.step}"]`).focus();
  } else if (d.deliver) {
    const flags = worldData(d.deliver).checked;
    const value = !flags.Entregado;
    mmCommit(
      {
        run: () => (flags.Entregado = value),
        undo: () => (flags.Entregado = !value),
      },
      value ? `Tríptico de ${d.deliver} instalado.` : "",
    );
    const slot = root.querySelector(`[data-deliver="${d.deliver}"]`);
    if (value) slot.classList.add("mm-pop");
    slot.focus();
  } else if ("final" in d) {
    const value = !game.done["ruta:final"];
    mmCommit({ run: () => (game.done["ruta:final"] = value) });
    root.querySelector(".mm-core").focus();
  } else if (d.stockStep) {
    const n = b.closest("[data-need]").dataset.need;
    mmStock(n, (worldData().stock[n] || 0) + Number(d.stockStep));
  } else if ("plan" in d) {
    const { m } = mmModel(mmId);
    const added = m.recipes.filter((n) => R[n] && !plan[n]);
    for (const n of added) plan[n] = 1;
    save();
    toast(
      added.length
        ? added.length + " recetas añadidas al plan"
        : "Las recetas ya estaban en el plan",
    );
  }
}
function mmKey(e) {
  if (e.key === "Escape") return $("#missions").classList.remove("mm-open");
  const node = e.target.closest?.(".mm-node");
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
    e.key
  ];
  if (!node || !step) return;
  const nodes = $$("#missions .mm-node");
  const target = nodes[nodes.indexOf(node) + step];
  if (target) {
    e.preventDefault();
    target.focus();
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest("button[data-mission]");
  if (!link) return;
  $("#searchResults").classList.remove("open");
  if (dialog.open) dialog.close();
  if (!$("#missions").classList.contains("active")) go("missions");
  showMissions(link.dataset.mission);
  const title = $(".mission-cover h3");
  title.focus({ preventScroll: true });
  if ($(".mission-card").getBoundingClientRect().top < 55)
    $(".mission-card").scrollIntoView();
});

// Los avances marcados en otras secciones también actualizan el indicador.
document.addEventListener("change", () => updateActiveMission());
