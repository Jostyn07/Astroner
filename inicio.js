function renderSection(v) {
  const views = {
    games,
    tools: toolsPage,
    guide,
    factory,
    travel,
    missions: showMissions,
  };
  if (Object.hasOwn(views, v)) views[v]();
  if (v === "home") updateMissionLink();
  if (v === "planner") {
    $("#location").innerHTML = field(
      "Inventario de " + esc(game.name),
      "where",
      opts(worldNames, game.world),
    );
    $("#where").onchange = changeWorld;
  }
  updateActiveMission();
  $("#activeGame").textContent = game.name + " · " + game.world;
  document.documentElement.style.setProperty("--world", P[game.world].col);
}
$("#recipeSearch").oninput = renderRecipes;
$("#contentType").onchange = renderRecipes;
$(".coord").textContent = game.world.toUpperCase();
setupPower();
save();
calcPower();
go(location.hash.slice(1));
if (location.protocol !== "file:" && "serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("./sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => ($("#cacheStatus").textContent = "Disponible sin conexión"))
    .catch(() => ($("#cacheStatus").textContent = "Caché no disponible"));
} else $("#cacheStatus").textContent = "Archivo local";
