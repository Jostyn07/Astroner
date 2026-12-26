// Formato local v2. Los datos importados se validan antes de cambiar de partida.
const worldNames = PLANETS.map((p) => p.n);
const read = (k, alt) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? alt;
  } catch {
    return alt;
  }
};
const fresh = (name) => ({
  name,
  world: "Sylva",
  worlds: {},
  plan: {},
  done: {},
  log: [],
  routes: [],
  factories: [],
  power: {},
  target: "Desolo",
});
const bookKey = "astro-campaigns-v2";
const library = read(bookKey, { active: 0, games: [] });
if (!library.games.length) {
  const initial = fresh("Expedición 01");
  initial.plan = Object.fromEntries(
    Object.entries(read("astro-plan-v1", {})).filter(
      ([k, v]) =>
        RECIPES.some((r) => r.n === k) &&
        Number.isInteger(v) &&
        v > 0 &&
        v <= 100000,
    ),
  );
  initial.worlds.Sylva = {
    stock: Object.fromEntries(
      Object.entries(read("astro-stock", {})).filter(
        ([k, v]) =>
          MATERIALS.some((m) => m.n === k) &&
          Number.isInteger(v) &&
          v >= 0 &&
          v <= 100000,
      ),
    ),
  };
  library.games.push(initial);
}
const game = library.games[library.active];
function worldData(n = game.world) {
  const w = (game.worlds[n] ??= {});
  w.stock ??= {};
  w.entries ??= [];
  w.checked ??= {};
  w.cargo ??= {};
  return w;
}
function persist() {
  try {
    localStorage.setItem(bookKey, JSON.stringify(library));
    return true;
  } catch {
    document.getElementById("warning").hidden = false;
    return false;
  }
}
function switchGame(i) {
  const old = library.active;
  library.active = i;
  if (persist()) location.reload();
  else library.active = old;
}
function validGame(g) {
  const str = (x) => typeof x === "string" && x.length <= 1200;
  const obj = (x) => x && typeof x === "object" && !Array.isArray(x);
  const list = (a, fn) => Array.isArray(a) && a.length <= 500 && a.every(fn);
  const dict = (o, fn) =>
    obj(o) &&
    Object.entries(o).every(
      ([k, v]) => str(k) && !Object.hasOwn(Object.prototype, k) && fn(v, k),
    );
  const number = (x) => Number.isFinite(x) && x >= 0 && x <= 100000;
  const flag = (x) => typeof x === "boolean";
  const known = (x, k) =>
    number(x) && Number.isInteger(x) && Object.hasOwn(M, k);
  return (
    obj(g) &&
    str(g.name) &&
    g.name.trim() &&
    worldNames.includes(g.world) &&
    worldNames.includes(g.target) &&
    dict(
      g.plan,
      (x, k) => number(x) && Number.isInteger(x) && Object.hasOwn(R, k),
    ) &&
    dict(g.done, flag) &&
    (g.follow === undefined || str(g.follow)) &&
    dict(g.power, (x) => number(x) || worldNames.includes(x)) &&
    list(g.log, str) &&
    list(g.routes, str) &&
    list(g.factories, validFactory) &&
    dict(
      g.worlds,
      (w, k) =>
        worldNames.includes(k) &&
        obj(w) &&
        dict(w.stock, known) &&
        dict(w.cargo, known) &&
        dict(w.checked, flag) &&
        list(
          w.entries,
          (e) => obj(e) && str(e.kind) && str(e.title) && flag(e.done),
        ),
    )
  );
}
worldData();
