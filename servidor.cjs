const http = require("node:http"),
  fs = require("node:fs");
const types = {
  js: "text/javascript",
  css: "text/css",
  png: "image/png",
  svg: "image/svg+xml",
  html: "text/html",
  webmanifest: "application/manifest+json",
};
const server = http.createServer((req, res) => {
  const name = req.url.slice(1).split("?")[0] || "ASTRO.html";
  const mime = types[name.split(".").pop()];
  if (
    !mime ||
    !/^([a-zA-Z0-9_-]+|imagenes\/[\w()-]+)\.\w+$/.test(name) ||
    !fs.existsSync(name)
  ) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.setHeader("Content-Type", mime);
  fs.createReadStream(name).pipe(res);
});
if (require.main === module)
  server.listen(4173, "127.0.0.1", () =>
    console.log("http://127.0.0.1:4173/ASTRO.html"),
  );
module.exports = server;
