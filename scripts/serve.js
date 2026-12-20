const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "../public");
const handler = require("../api/leads");
http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    if (url.pathname === "/api/leads") {
      let body = "";
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 16384) {
          res.writeHead(413);
          res.end();
          return;
        }
      }
      req.body = body;
      return handler(req, res);
    }
    let file = path.resolve(root, "." + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep) && file !== root) {
      res.writeHead(403);
      res.end();
      return;
    }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory())
      file = path.join(file, "index.html");
    if (!fs.existsSync(file)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const types = {
      ".html": "text/html",
      ".js": "application/javascript",
      ".css": "text/css",
      ".webp": "image/webp",
      ".png": "image/png",
      ".woff2": "font/woff2",
      ".xml": "application/xml",
      ".mp4": "video/mp4",
    };
    res.setHeader(
      "Content-Type",
      types[path.extname(file)] || "application/octet-stream",
    );
    const size = fs.statSync(file).size;
    res.setHeader("Accept-Ranges", "bytes");
    const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
    if (range) {
      const start = Number(range[1]);
      const end = Math.min(range[2] ? Number(range[2]) : size - 1, size - 1);
      if (start > end || start >= size) {
        res.writeHead(416, { "Content-Range": "bytes */" + size });
        res.end();
        return;
      }
      res.writeHead(206, {
        "Content-Range": "bytes " + start + "-" + end + "/" + size,
        "Content-Length": end - start + 1,
      });
      fs.createReadStream(file, { start, end }).pipe(res);
    } else {
      res.setHeader("Content-Length", size);
      fs.createReadStream(file).pipe(res);
    }
  })
  .listen(Number(process.env.PORT) || 4173, "127.0.0.1", () =>
    console.log("Vishan Solar preview http://127.0.0.1:4173"),
  );
