import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DEFAULT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SKIP_DIRECTORIES = new Set([".git", "node_modules", ".opencode"]);
const MANIFEST_PATH = join("content", "mocks.json");
const MOCK_ATTRIBUTE = /data-mock\s*=\s*(?:"([^"]+)"|'([^']+)')/g;

function toPosixPath(path) {
  return path.split(sep).join("/");
}

function assertManifest(manifest, manifestPath) {
  const fail = (reason) => {
    throw new Error(`Manifesto inválido em ${manifestPath}: ${reason}`);
  };

  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
    fail("o conteúdo deve ser um objeto JSON");
  }
  if (manifest.version !== 1) fail('"version" deve ser 1');
  if (!Array.isArray(manifest.items)) fail('"items" deve ser um array');

  const ids = new Set();
  for (const [index, item] of manifest.items.entries()) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      fail(`items[${index}] deve ser um objeto`);
    }
    for (const key of ["id", "page", "type", "note"]) {
      if (typeof item[key] !== "string") {
        fail(`items[${index}].${key} deve ser uma string`);
      }
    }
    if (item.id.trim() === "") fail(`items[${index}].id não pode ser vazio`);
    if (ids.has(item.id)) fail(`id duplicado: ${item.id}`);
    ids.add(item.id);
  }
}

async function collectHtmlFiles(directory, files) {
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRECTORIES.has(entry.name)) await collectHtmlFiles(entryPath, files);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      files.push(entryPath);
    }
  }

  return files;
}

function collectMocks(root, files, sources) {
  const found = [];
  for (const file of files) {
    const relativeFile = toPosixPath(relative(root, file));
    const html = sources.get(file);
    MOCK_ATTRIBUTE.lastIndex = 0;

    let match;
    while ((match = MOCK_ATTRIBUTE.exec(html)) !== null) {
      found.push({ id: match[1] ?? match[2], file: relativeFile });
    }
  }
  return found;
}

export async function auditMocks({ root = DEFAULT_ROOT, failOnMock = false } = {}) {
  const base = resolve(root);
  const manifestPath = join(base, MANIFEST_PATH);

  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  assertManifest(manifest, manifestPath);

  const files = await collectHtmlFiles(base, []);
  const sources = new Map();
  for (const file of files) {
    sources.set(file, await readFile(file, "utf8"));
  }

  const found = collectMocks(base, files, sources);
  const foundIds = new Set(found.map((item) => item.id));
  const manifestIds = new Set(manifest.items.map((item) => item.id));

  const missingFromManifest = [...foundIds].filter((id) => !manifestIds.has(id));
  const unusedInManifest = manifest.items
    .map((item) => item.id)
    .filter((id) => !foundIds.has(id));

  return {
    manifest,
    found,
    missingFromManifest,
    unusedInManifest,
    ok: missingFromManifest.length === 0 && (!failOnMock || found.length === 0),
  };
}

function printReport(report) {
  console.log(`Mocks encontrados no HTML: ${report.found.length}`);
  for (const item of report.found) console.log(`  - ${item.id} (${item.file})`);
  console.log(`Entradas no manifesto: ${report.manifest.items.length}`);
  console.log(`Ausentes no manifesto: ${report.missingFromManifest.length}`);
  for (const id of report.missingFromManifest) console.log(`  - ${id}`);
  console.log(`Órfãs no manifesto: ${report.unusedInManifest.length}`);
  for (const id of report.unusedInManifest) console.log(`  - ${id}`);

  if (report.found.length === 0 && report.unusedInManifest.length === 0) {
    console.log("Nenhum mock pendente.");
  }

  console.log(report.ok ? "Auditoria de mocks: OK" : "Auditoria de mocks: FALHOU");
}

function parseArgs(argv) {
  let failOnMock = false;
  let root = DEFAULT_ROOT;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--fail-on-mock") {
      failOnMock = true;
    } else if (arg === "--root") {
      const value = argv[index + 1];
      if (!value) throw new Error("--root exige um caminho");
      root = resolve(value);
      index += 1;
    } else if (arg.startsWith("--root=")) {
      const value = arg.slice("--root=".length);
      if (!value) throw new Error("--root exige um caminho");
      root = resolve(value);
    } else {
      throw new Error(`Opção desconhecida: ${arg}`);
    }
  }

  return { root, failOnMock };
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
    return;
  }

  try {
    const report = await auditMocks(options);
    printReport(report);
    if (!report.ok) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

const invokedDirectly =
  process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (invokedDirectly) {
  await main();
}
