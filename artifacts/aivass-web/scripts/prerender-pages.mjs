import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ARTICLES } from "../src/data/articles.ts";
import { pageSeo } from "../src/data/page-seo.ts";

const dist = fileURLToPath(new URL("../dist/public/", import.meta.url));
const template = readFileSync(join(dist, "index.html"), "utf8");

const related = {
  contact: [["/solutions", "Explore services"], ["/guides", "EB-1A guides"]],
  articles: ARTICLES.map(article => [`/insights/articles/${article.slug}`, article.title]),
  solutions: [
    ["/solutions/individuals", "EB-1A profile development"],
    ["/solutions/businesses", "Business automation"],
    ["/solutions/organizations", "Workforce development"],
  ],
  businesses: [["/contact", "Discuss a business partnership"], ["/solutions", "All services"]],
  individuals: [["/guides", "EB-1A guides"], ["/insights/articles", "Immigration articles"], ["/contact", "Request an assessment"]],
  organizations: [["/contact", "Discuss an AI program"], ["/solutions", "All services"]],
};

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

for (const [key, page] of Object.entries(pageSeo)) {
  const path = new URL(page.canonical).pathname;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const links = related[key].map(([href, label]) =>
    `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`
  ).join("\n");
  const body = `<main><h1>${title.replace(/ — AiVass$/, "")}</h1>
    <p>${description}</p><ul>${links}</ul></main>`;

  let html = template;
  function replaceOne(pattern, replacement) {
    if (html.match(pattern)?.length !== 1) {
      throw new Error(`${path}: expected one match for ${pattern}`);
    }
    html = html.replace(pattern, () => replacement);
  }

  replaceOne(/<title>[^<]*<\/title>/g, `<title>${title}</title>`);
  replaceOne(/<link rel="canonical"[^>]*>/g, `<link rel="canonical" href="${page.canonical}" />`);
  for (const [name, value] of Object.entries({
    description,
    "og:url": page.canonical,
    "og:title": title,
    "og:description": description,
    "twitter:title": title,
    "twitter:description": description,
  })) {
    const attr = name.startsWith("og:") ? "property" : "name";
    const prefix = `<meta ${attr}="${name}"`;
    replaceOne(new RegExp(`${prefix}[^>]*>`, "g"), `${prefix} content="${value}" />`);
  }
  replaceOne(/<div id="root"><\/div>/g, `<div id="root">${body}</div>`);

  // Flat files preserve the clean, slashless paths in the sitemap.
  const output = join(dist, path + ".html");
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, html);
}
