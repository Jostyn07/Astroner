const fs = require("fs");
const { PLANETS, MATERIALS, RECIPES } = new Function(
  ["datos", "locales", "catalogo"]
    .map((n) => fs.readFileSync(n + ".js", "utf8"))
    .join(";") + ";return {PLANETS,MATERIALS,RECIPES}",
)();
fs.mkdirSync("imagenes", { recursive: true });
let queue = [
  ...PLANETS,
  ...MATERIALS,
  ...RECIPES.filter((r) => !MATERIALS.some((m) => m.n === r.n)),
];
queue.sort(
  (a, b) =>
    Number(!!a.img.some((s) => s.includes("wikia"))) -
    Number(!!b.img.some((s) => s.includes("wikia"))),
);
async function run() {
  while (queue.length) {
    let x = queue.shift();
    if (x.local || x.en?.includes(" Stage ")) continue;
    for (let name of new Set([
      ...x.img.map((url) => url.split("/").pop()),
      (x.en || x.n).replaceAll(" ", "_") + ".png",
    ])) {
      if (!/^[\w().%-]+\.png$/i.test(name)) continue;
      let path = "imagenes/" + name;
      if (fs.existsSync(path)) {
        x.local = path;
        break;
      }
      try {
        let res = await fetch("https://astroneer.wiki.gg/images/" + name, {
          signal: AbortSignal.timeout(9000),
        });
        if (res.status === 429 || res.status === 403) {
          console.log(
            res.status,
            name,
            "Descarga pausada. Retry-After:",
            res.headers.get("retry-after"),
          );
          queue.length = 0;
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 9000));
        let b = Buffer.from(await res.arrayBuffer());
        if (
          res.ok &&
          b.readUInt32BE(0) === 0x89504e47 &&
          b.subarray(-8, -4).toString() === "IEND"
        ) {
          fs.writeFileSync(path, b);
          x.local = path;
          break;
        }
      } catch (e) {
        console.log(e.message);
        queue.length = 0;
        return;
      }
    }
  }
}
run().then(() =>
  console.log(fs.readdirSync("imagenes").length, "imágenes locales"),
);
