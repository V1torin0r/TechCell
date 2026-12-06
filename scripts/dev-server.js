import { createServer as createHttpServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_PORT = 8000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

const HEADERS = { "Cache-Control": "no-store" };

function send(res, status, body, contentType = "text/plain; charset=utf-8") {
  res.writeHead(status, { ...HEADERS, "Content-Type": contentType });
  res.end(body);
}

// Resolve a URL path inside root. The "." prefix keeps absolute-looking paths
// ("/assets/...") relative, so Windows drive letters cannot escape the root.
function resolvePath(root, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  const filePath = resolve(root, `.${decoded}`);
  const rel = relative(root, filePath);
  if (rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel)) return null;
  return filePath;
}

async function findFile(filePath) {
  try {
    let info = await stat(filePath);
    if (info.isDirectory()) {
      const index = join(filePath, "index.html");
      info = await stat(index);
      return info.isFile() ? { filePath: index, info } : null;
    }
    return info.isFile() ? { filePath, info } : null;
  } catch {
    return null;
  }
}

export function createServer({ root = ROOT } = {}) {
  const base = resolve(root);

  return createHttpServer(async (req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { ...HEADERS, Allow: "GET, HEAD" });
      return res.end();
    }

    // Keep the raw (still encoded) path: new URL() would collapse "%2e%2e"
    // into ".." and hide traversal attempts before we can reject them.
    let pathname = (req.url ?? "").split("?")[0];
    if (pathname.endsWith("/")) pathname += "index.html";

    const filePath = resolvePath(base, pathname);
    if (!filePath) return send(res, 403, "Forbidden");

    const found = await findFile(filePath);
    if (!found) return send(res, 404, "Not found");

    const type = MIME_TYPES[extname(found.filePath).toLowerCase()] ?? "application/octet-stream";
    res.writeHead(200, {
      ...HEADERS,
      "Content-Type": type,
      "Content-Length": found.info.size,
    });
    if (req.method === "HEAD") return res.end();

    createReadStream(found.filePath)
      .on("error", () => res.destroy())
      .pipe(res);
  });
}

const invokedDirectly =
  process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (invokedDirectly) {
  const port = Number(process.env.PORT) || DEFAULT_PORT;
  const server = createServer();

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(
        `Porta ${port} já está em uso. Feche o outro servidor ou defina a variável PORT com outra porta.`,
      );
    } else {
      console.error(error.message);
    }
    process.exitCode = 1;
  });

  server.listen(port, () => {
    console.log(`TechCell no ar em http://localhost:${port}`);
  });
}
