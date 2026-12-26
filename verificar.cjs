const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  server = require("./servidor.cjs");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await new Promise((r) => server.listen(0, "127.0.0.1", r));
    const p = await browser.newPage({
      viewport: { width: 1370, height: 850 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.setDefaultTimeout(6000);
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    p.on("response", (r) => {
      if (r.status() >= 400) console.log(r.status(), r.url());
    });
    await p.goto("http://127.0.0.1:" + server.address().port + "/index.html");
    const open = async (id) => {
      await p.click('[data-view="' + id + '"]');
      await p.waitForSelector("#" + id + ".active");
    };
    const value = (s) => p.locator(s).textContent();
    await p.evaluate(() => {
      for (const [group, type] of [
        [PLANETS, "planet"],
        [MATERIALS, "material"],
        [RECIPES, "recipe"],
      ]) {
        for (const item of group) {
          detail(type, item.n);
          if (!dialog.open || dialog.querySelector("h2").textContent !== item.n)
            throw Error(item.n);
          dialog.close();
        }
      }
      for (const product of processes) {
        const line = newLine(product);
        const result = simulate(line);
        if (
          !validFactory(line) ||
          !(result.rate > 0) ||
          !Number.isFinite(result.power)
        )
          throw Error(product);
      }
      if (
        intercambios.length !== 42 ||
        intercambios.some(([c, n, x, y]) => !c || !n || !(x > 0 && y > 0))
      )
        throw Error("Intercambio inválido");
    });
    await open("guide");
    await p.check('[data-mark="Sylvie"]');
    await open("games");
    await p.setInputFiles("#import", {
      name: "dano.json",
      mimeType: "application/json",
      buffer: Buffer.from('{"version":2,"game":{"name":"X"}}'),
    });
    await p.waitForFunction(() =>
      document.querySelector("#toast").textContent.includes("inválido"),
    );
    assert.equal(await p.evaluate(() => library.games.length), 1);
    await open("guide");
    assert(await p.isChecked('[data-mark="Sylvie"]'));
    await open("craft");
    await p.selectOption("#contentType", "Glitchwalkers");
    assert.equal(await p.locator("#recipeGrid article").count(), 2);
    await p.selectOption("#contentType", "Todo");
    const audit = await p.evaluate(async () => {
      let imgs = [...archivos];
      for (let name of imgs) {
        const img = new Image();
        img.src = name;
        await img.decode();
      }
      for (let r of RECIPES) {
        if (
          Object.keys(r.ings).some(
            (k) => !M[k] || !Number.isInteger(r.ings[k]) || r.ings[k] <= 0,
          )
        )
          throw Error("Ingredientes " + r.n);
      }
      if (new Set(RECIPES.map((x) => x.n)).size !== RECIPES.length)
        throw Error("Duplicado");
      return [
        RECIPES.length,
        RECIPES.filter((x) => x.checked).length,
        RECIPES.filter((x) => x.bytes != null).length,
        MATERIALS.filter((m) => m.local).length,
        RECIPES.filter((x) => x.local).length,
      ];
    });
    console.log(
      "Catálogo, contrastadas, costes, imágenes de materiales y recetas",
      audit,
    );
    await open("materials");
    for (const width of [1532, 1370, 1024, 768, 390, 320]) {
      await p.setViewportSize({ width, height: 850 });
      await p.evaluate(async () => {
        const cards = [...document.querySelectorAll("#materialGrid .resource")];
        if (cards.length !== MATERIALS.length) throw Error("Faltan materiales");
        for (const card of cards) {
          const icon = card.querySelector(".visual > *");
          if (icon instanceof HTMLImageElement) {
            icon.loading = "eager";
            await icon.decode();
          }
          const bounds = card.getBoundingClientRect();
          const art = icon.getBoundingClientRect();
          if (
            !art.width ||
            !art.height ||
            art.left < bounds.left ||
            art.right > bounds.right ||
            art.top <
              card.querySelector(".tag").getBoundingClientRect().bottom ||
            art.bottom > card.querySelector("h3").getBoundingClientRect().top ||
            card.scrollWidth > card.clientWidth
          )
            throw Error(card.dataset.name + " a " + innerWidth + " px");
        }
      });
      if (width === 1532 || width === 390) {
        await p.waitForSelector("#toast.show", { state: "detached" });
        await p.evaluate(() => window.scrollTo(0, 0));
        await p.screenshot({ path: "qa-materiales" + width + ".png" });
      }
      await p.click('.resource[data-name="Carburo de tungsteno"]');
      assert(await p.evaluate(() => dialog.scrollWidth <= dialog.clientWidth));
      await p.keyboard.press("Escape");
    }
    for (let width of [1370, 390, 320]) {
      await p.setViewportSize({ width, height: 850 });
      for (let id of await p.evaluate(() => Object.keys(labels))) {
        await open(id);
        let overflow = await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        if (overflow > 0)
          errors.push(id + " " + width + " desborda " + overflow);
        if (
          (width === 1370 && ["home", "factory", "worlds"].includes(id)) ||
          (width === 390 && ["games", "worlds"].includes(id))
        )
          await p.screenshot({ path: "qa-" + id + width + ".png" });
      }
    }
    await p.setViewportSize({ width: 1280, height: 800 });
    await open("energy");
    await p.fill("#load5", "1");
    await p.fill("#bat0", "3");
    assert.match(await value("#balance"), /insuficiente/);
    await p.fill("#bat0", "5");
    assert.match(await value("#balance"), /32 s/);
    await open("tools");
    await p.fill("#want", "5");
    assert.match(await value("#price"), /3 × Chatarra/);
    assert.match(await value("#bins"), /3 recipientes/);
    await open("factory");
    assert.equal(await p.evaluate(() => simulate(game.factories[0]).rate), 4);
    await p.click('[data-in="Acero"]');
    assert.equal(
      await p.evaluate(() => simulate(game.factories[0]).raw.Acero),
      1,
    );
    await p.click('[data-out="Acero"]');
    await p.click('[data-in="Acero"]');
    assert.equal(
      await p.evaluate(() => simulate(game.factories[0]).raw.Acero),
      undefined,
    );
    await p.click('[data-drag="0"]');
    let box = await p.locator('[data-drag="0"]').boundingBox();
    await p.mouse.move(box.x + 10, box.y + 10);
    await p.mouse.down();
    await p.mouse.move(box.x + 25, box.y + 60);
    await p.mouse.up();
    assert.equal(await p.evaluate(() => game.factories[0].nodes[0].y), 68);
    await open("travel");
    await p.fill('[data-cargo="Wolframita"]', "17");
    await p.click("#route");
    assert.match(await value("#travel"), /3 viajes/);
    await open("planner");
    await p.selectOption("#planSelect", { index: 20 });
    await p.click("#planAdd");
    await p.click("#planner summary");
    await p.fill('[data-stock="Acero"]', "1");
    await p.keyboard.press("Tab");
    assert.equal(await p.evaluate(() => explode().raw.Hematita), undefined);
    // Ruta al final. Partida iniciada con una cámara distinta de la primera.
    await open("home");
    await p.click("#missionLink");
    const changeTrack = (title) =>
      p.locator(".mission-routes button").filter({ hasText: title }).click();
    const closePanel = async () => {
      if (await p.locator(".mm-close").isVisible()) await p.click(".mm-close");
    };
    const selectMission = async (id) => {
      await closePanel();
      await p.click('.mm-map [data-node="' + id + '"]');
    };
    const current = () => p.getAttribute(".mm-node[aria-current]", "data-node");
    const task = (key) => p.locator('.mm-check[data-key="' + key + '"]');
    const slot = (name) => p.locator('[data-deliver="' + name + '"]');
    const finalDone = async () =>
      (await p.getAttribute(".mm-core", "aria-pressed")) === "true";
    assert.equal(await current(), "base");
    assert.equal(await p.locator(".mm-node").count(), 11);
    await selectMission("Atrox");
    await p.click('#missions [data-dest="Atrox"]');
    assert.equal(await p.inputValue("#dest"), "Atrox");
    await p.click('#travel [data-mission="Atrox"]');
    assert.equal(await current(), "Atrox");
    await selectMission("base");
    await task("Resourcing").check();
    await p.click(".mm-undo button");
    assert(!(await task("Resourcing").isChecked()));
    await task("Resourcing").check();
    await open("guide");
    assert(await p.isChecked('[data-mark="Resourcing"]'));
    await open("games");
    await p.check('[data-mark="Cámara 2"]');
    await open("missions");
    assert.equal(await current(), "base");
    await selectMission("Sylva");
    assert(await task("Cámara 2").isChecked());
    await p.click('[data-stock-step="1"]');
    assert.equal(await p.inputValue(".mm-need input"), "1");
    assert.equal(await p.inputValue('#stock [data-stock="Cuarzo"]'), "1");
    await p.click('[data-stock-step="-1"]');
    await task("Cámara 2").click();
    assert(!(await task("Cámara 1").isChecked()));
    await selectMission("satelite");
    assert(await p.isDisabled(".mm-core"));
    assert.equal(await p.locator(".mm-slot[data-node]").count(), 7);
    const worlds = [
      "Sylva",
      "Desolo",
      "Calidor",
      "Vesania",
      "Novus",
      "Glacio",
      "Atrox",
    ];
    for (const world of worlds) {
      await selectMission(world);
      await p.click(".mission-cargo button");
      assert.equal(
        await value("#detail h2"),
        await p.evaluate((n) => P[n].core, world),
      );
      await p.keyboard.press("Escape");
      await task("Cámara 1").check();
      await task("Núcleo").check();
      await task("Tríptico").check();
    }
    assert.match(await value(".mission-cargo"), /2 recipientes llenos/);
    await p.click(".mission-body .primary");
    for (const name of worlds) {
      assert(await p.isDisabled(".mm-core"));
      await slot(name).click();
    }
    await p.click(".mm-core");
    assert.match(await value(".mission-card"), /Llegaste a los créditos/);
    await p.reload();
    assert.equal(await current(), "satelite");
    assert(await finalDone());
    await open("games");
    assert(await p.isChecked('[data-mark="Núcleo"]'));
    assert(!(await p.isChecked('[data-mark="Cámara 2"]')));
    await p.uncheck('[data-mark="Núcleo"]');
    await open("missions");
    assert.equal(await current(), "satelite");
    assert(await p.isDisabled(".mm-core"));
    await selectMission("Sylva");
    await task("Núcleo").check();
    // Indicador, buscador y materiales de cada paso.
    await closePanel();
    await open("materials");
    await p.fill("#globalSearch", "training complete");
    await p.click('#searchResults [data-mission="tren-sylva"]');
    assert.equal(await current(), "tren-sylva");
    assert.match(await value("#activeMission"), /Última estación.*Paso 1\/3/);
    await p.fill('[data-need="Chip EXO"] input', "3");
    await p.keyboard.press("Tab");
    assert.equal(await p.inputValue('#stock [data-stock="Chip EXO"]'), "3");
    await p.fill('[data-need="Chip EXO"] input', "0");
    await p.keyboard.press("Tab");
    await open("materials");
    await p.click("#activeMission");
    assert.equal(await current(), "tren-sylva");
    await changeTrack("Ruta al final");
    // Rutas opcionales. Enlaces entre requisitos, guía y progreso por partida.
    await changeTrack("Despertar");
    assert.equal(await p.locator(".mm-notice .chiplink").count(), 3);
    await p.click('.mm-notice [data-node="nanocarbono"]');
    await task("nano:acero").check();
    await open("guide");
    await p.click('#guide [data-mission="xeno-Sylvie"]');
    assert(await task("Sylvie").isChecked());
    await task("Sylvie:conchas").check();
    await changeTrack("Base y viajes");
    assert.equal(await current(), "nanocarbono");
    await changeTrack("Ferrocarril");
    await task("tren:hielo").check();
    await changeTrack("Ruta al final");
    await selectMission("satelite");
    assert(await finalDone());
    const tracks = await p.evaluate(() => {
      const tracks = missionTracks();
      const ids = tracks.flatMap((t) => t.stages.map((m) => m.id));
      if (new Set(ids).size !== ids.length)
        throw Error("ID de misión duplicado");
      const keys = new Set();
      for (const { stages } of tracks.slice(1)) {
        for (const m of stages) {
          if (
            !(M[m.art] || R[m.art] || P[m.art])?.local ||
            (m.destination && !P[m.destination]) ||
            m.recipes?.some((name) => !R[name]) ||
            m.related?.some((id) => !ids.includes(id))
          )
            throw Error(m.id);
          for (const [key] of m.steps) {
            if (keys.has(key)) throw Error("Objetivo duplicado " + key);
            keys.add(key);
          }
        }
      }
      if (keys.size !== 123) throw Error("Faltan objetivos");
      const steps = tracks
        .flatMap((t) => t.stages)
        .flatMap((m) => (m.steps || []).map(([key]) => key));
      for (const [key, needs] of Object.entries(stepNeeds)) {
        const ings = typeof needs === "string" ? R[needs]?.ings : needs;
        if (
          !steps.includes(key) ||
          !ings ||
          Object.entries(ings).some(([n, q]) => !M[n] || !(q > 0))
        )
          throw Error("Materiales de " + key);
      }
      return tracks.slice(1).map((t) => [t.title, t.stages.map((m) => m.id)]);
    });
    assert.deepEqual(
      tracks.map(([, ids]) => ids.length),
      [16, 7, 9, 3, 6],
    );
    await p.setViewportSize({ width: 320, height: 850 });
    for (const id of ["base", "vuelo", "industria", ...worlds, "satelite"]) {
      await selectMission(id);
      assert.equal(await current(), id);
      assert(
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            $(".mission-card").scrollWidth <= $(".mission-card").clientWidth,
        ),
        id,
      );
    }
    await closePanel();
    for (const [title, ids] of tracks) {
      await closePanel();
      await changeTrack(title);
      for (const id of ids) {
        await selectMission(id);
        assert.equal(await current(), id);
        assert(
          await p.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth &&
              $(".mission-card").scrollWidth <= $(".mission-card").clientWidth,
          ),
          id,
        );
      }
    }
    await closePanel();
    await p.setViewportSize({ width: 1280, height: 800 });
    await open("games");
    await p.check('[data-mark="Aterrizaje"]');
    await p.fill("#entry input", "Base principal");
    await p.click("#entry button");
    assert(await p.evaluate(() => validGame(game)));
    const [d] = await Promise.all([
      p.waitForEvent("download"),
      p.click("#export"),
    ]);
    const saved = await d.path();
    await p.fill("#newGame input", "Otra");
    await p.click("#newGame button");
    await p.waitForFunction(() => game.name === "Otra");
    assert(
      await p.evaluate(() =>
        missionTracks()
          .slice(1)
          .every((t) => t.stages.every((m) => !m.completed)),
      ),
    );
    assert.equal(await p.evaluate(() => missionRoute().next.id), "base");
    assert.equal(await p.evaluate(() => Object.keys(plan).length), 0);
    await p.setInputFiles("#import", saved);
    await p.waitForFunction(() => game.name.endsWith("(copia)"));
    assert.equal(
      await p.evaluate(() => worldData().entries[0].title),
      "Base principal",
    );
    await p.selectOption("#worldSelect", "Calidor");
    await p.waitForFunction(() => game.world === "Calidor");
    assert.equal(await p.evaluate(() => stock.Acero || 0), 0);
    await p.waitForFunction(() => navigator.serviceWorker.controller != null);
    console.log(
      await p.evaluate(async () => [
        location.href,
        navigator.serviceWorker.controller.scriptURL,
        await caches.keys(),
        !!(await caches.match(location.href.split("#")[0])),
      ]),
    );
    await p.context().setOffline(true);
    await p.reload();
    await open("missions");
    await changeTrack("Ruta al final");
    await selectMission("satelite");
    assert(await finalDone());
    await changeTrack("Ferrocarril");
    assert(await task("tren:hielo").isChecked());
    await changeTrack("Xenobiología");
    assert(await task("Sylvie:conchas").isChecked());
    await changeTrack("Base y viajes");
    assert(await task("nano:acero").isChecked());
    await open("craft");
    await p.fill("#recipeSearch", "Nanocarbono");
    assert((await p.locator("#recipeGrid article").count()) > 0);
    console.log("Pruebas funcionales y PWA completadas");
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
})();
