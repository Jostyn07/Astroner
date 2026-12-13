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
    await p.goto("http://127.0.0.1:" + server.address().port + "/ASTRO.html");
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
