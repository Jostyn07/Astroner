const fs = require("node:fs");
const { createHash } = require("node:crypto");
const { chromium } = require("playwright-core");
async function prepare() {
  if (!fs.existsSync("icon512.png")) {
    const browser = await chromium.launch({ channel: "chrome" });
    try {
      for (let size of [192, 512]) {
        const page = await browser.newPage({
          viewport: { width: size, height: size },
        });
        await page.setContent(
          "<style>body{margin:0}svg{width:100%;height:auto}</style>" +
            fs.readFileSync("icon.svg", "utf8"),
        );
        await page.screenshot({
          path: "icon" + size + ".png",
          omitBackground: true,
        });
      }
    } finally {
      await browser.close();
    }
  }
  const images = fs
    .readdirSync("imagenes")
    .filter((n) => /^[\w().%-]+\.png$/i.test(n))
    .map((n) => "imagenes/" + n);
  const files = [
    "index.html",
    "astro.css",
    "astro.webmanifest",
    "icon.svg",
    "icon192.png",
    "icon512.png",
    "datos.js",
    "campanas.js",
    "catalogo.js",
    "locales.js",
    "astro.js",
    "operaciones.js",
    "rutas.js",
    "misiones.js",
    "industria.js",
    "inicio.js",
    ...images,
  ];
  fs.writeFileSync(
    "locales.js",
    "const archivos = new Set(" + JSON.stringify(images, null, 2) + ");\n",
  );
  const hash = createHash("sha256");
  for (let path of files) hash.update(fs.readFileSync(path));
  const cache = "astro-v2-" + hash.digest("hex").slice(0, 12);
  fs.writeFileSync(
    "sw.js",
    `const version='${cache}',files=${JSON.stringify(files, null, 2)}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 for(let i=0;i<files.length;i+=8)await c.addAll(files.slice(i,i+8).map(f=>new Request(f,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('astro-v2-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 const key=u.href.slice(self.registration.scope.length).split(/[?#]/)[0]||'index.html'
 if(files.includes(key)||key==='index.html')e.respondWith(caches.open(version).then(c=>c.match(key==='index.html'?'index.html':key)).then(r=>r||fetch(e.request)))
})`,
  );
  if (fs.existsSync("astro-web/dist")) {
    fs.mkdirSync("astro-web/dist/imagenes", { recursive: true });
    for (const f of [...files, "sw.js"])
      fs.copyFileSync(f, "astro-web/dist/" + f);
    fs.copyFileSync("index.html", "astro-web/dist/index.html");
  }
  console.log(cache, images.length, "imágenes");
}
prepare();
