import { readFile, access } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicPrefix = "/aiidc";
const pages = ["index.html", "d1-rastreabilidade/index.html", "d2-verificacao/index.html", "d3-avaliacao-cega/index.html"];
const errors = [];
for (const page of pages) {
  const html = await readFile(resolve(root, page), "utf8");
  for (const required of ["<!doctype html>", 'lang="pt-PT"', '<meta name="viewport"', 'href="/aiidc/assets/css/site.css"', 'href="#conteudo"', 'id="conteudo"']) {
    if (!html.includes(required)) errors.push(`${page}: falta ${required}`);
  }
  const links = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map((match) => match[1]);
  for (const link of links) {
    if (link.startsWith("//")) continue;
    const clean = link.split(/[?#]/)[0];
    if (!clean.startsWith(`${publicPrefix}/`)) {
      errors.push(`${page}: caminho fora do prefixo ${publicPrefix}: ${link}`);
      continue;
    }
    const projectPath = clean.slice(publicPrefix.length);
    const target = projectPath.endsWith("/") ? `${projectPath}index.html` : projectPath;
    try { await access(resolve(root, `.${target}`)); }
    catch { errors.push(`${page}: caminho interno inexistente ${link}`); }
  }
}
const configSource = await readFile(resolve(root, "assets/js/video-config.js"), "utf8");
const context = { window: {} };
vm.runInNewContext(configSource, context);
const config = context.window.AIIDC_VIDEO_CONFIG;
for (const key of ["d1", "d2", "d3"]) {
  if (!config?.[key]) { errors.push(`configuração em falta: ${key}`); continue; }
  const item = config[key];
  if (item.youtubeId !== null && !/^[A-Za-z0-9_-]{11}$/.test(item.youtubeId)) errors.push(`${key}: youtubeId inválido`);
  if (item.mp4Url !== null) {
    if (/^\/[^/].*\.mp4$/i.test(item.mp4Url) && item.mp4Url.startsWith(`${publicPrefix}/`)) {
      try { await access(resolve(root, `.${item.mp4Url.slice(publicPrefix.length)}`)); }
      catch { errors.push(`${key}: MP4 local inexistente ${item.mp4Url}`); }
    } else if (!/^https:\/\/.+\.mp4(?:$|[?#])/i.test(item.mp4Url)) errors.push(`${key}: mp4Url deve ser um URL HTTPS ou um caminho ${publicPrefix}/… para MP4`);
  }
  if (item.date !== null && !/^\d{4}-\d{2}-\d{2}$/.test(item.date)) errors.push(`${key}: date deve usar AAAA-MM-DD`);
}
if (errors.length) {
  console.error(`Falharam ${errors.length} verificações:\n- ${errors.join("\n- ")}`);
  process.exitCode = 1;
} else {
  console.log(`Site verificado: ${pages.length} páginas, caminhos internos e configuração válidos.`);
}
