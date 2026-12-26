const { chromium } = require("playwright-core");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await browser.newPage();
    p.on("pageerror", (e) => console.log(e.message));
    await p.route("https://**", (r) => r.abort());
    await p.goto(
      require("url").pathToFileURL(process.cwd() + "/index.html").href +
        "#worlds",
    );
    await p.click("#pause", { timeout: 3000 });
    await p.click(".body[data-name=Sylva]", { timeout: 3000 });
    console.log(await p.textContent("dialog h2"));
    await p.keyboard.press("Escape");
    await p.click("[data-view=planner]");
    await p.evaluate(() => {
      plan = { Nanocarbono: 2 };
      renderPlan();
      document.querySelector("details").open = true;
    });
    await p.fill('[data-stock="Acero"]', "1");
    await p.keyboard.press("Tab");
    console.log(await p.evaluate(() => explode()));
    await p.setViewportSize({ width: 390, height: 850 });
    await p.evaluate(() => go("worlds"));
    await p.waitForTimeout(450);
    console.log(
      await p.evaluate(() => [
        document.documentElement.scrollWidth,
        ...Array.from(document.images)
          .filter((i) => i.src.startsWith("file"))
          .map((i) => i.naturalWidth),
      ]),
    );
  } finally {
    await browser.close();
  }
})();
