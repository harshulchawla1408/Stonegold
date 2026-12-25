import fs from "node:fs";
import path from "node:path";
import { build, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const ROOT = process.cwd();
const mode = process.argv.includes("--ssr-sitemap-only") ? "ssr-sitemap" : "static";
const env = { ...loadEnv("production", ROOT, "VITE_"), ...process.env };
const SITE_URL = (env.VITE_SITE_URL || "https://stonegold.in").replace(/\/+$/, "");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildHeadTags(head, isNotFound) {
  const lines = [];
  lines.push(`<title>${escapeHtml(head.title)}</title>`);

  const seenNames = new Set();
  const seenProps = new Set();

  for (const tag of head.meta) {
    if (tag.name) {
      if (tag.name === "viewport") continue;
      if (tag.name === "robots" && isNotFound) continue;
      if (seenNames.has(tag.name)) continue;
      seenNames.add(tag.name);
      lines.push(`<meta name="${escapeHtml(tag.name)}" content="${escapeHtml(tag.content ?? "")}" />`);
    } else if (tag.property) {
      if (seenProps.has(tag.property)) continue;
      seenProps.add(tag.property);
      lines.push(
        `<meta property="${escapeHtml(tag.property)}" content="${escapeHtml(tag.content ?? "")}" />`,
      );
    }
  }

  if (isNotFound) {
    lines.push('<meta name="robots" content="noindex, nofollow" />');
  } else {
    for (const link of head.links) {
      lines.push(`<link rel="${escapeHtml(link.rel)}" href="${escapeHtml(link.href)}" />`);
    }
  }

  for (const script of head.scripts) {
    lines.push(`<script type="${escapeHtml(script.type)}">${script.children}</script>`);
  }
  return lines.join("\n    ");
}

function normalizeAndVerifyAssets(html, distAssetsSet, distAssetsList) {
  return html.replace(/\/assets\/([A-Za-z0-9_.% -]+\.(?:png|webp|jpg|jpeg|svg|mp4|webm))/gi, (full, fileName) => {
    const decoded = decodeURIComponent(fileName);
    if (distAssetsSet.has(decoded)) return `/assets/${fileName}`;
    const ext = path.extname(decoded);
    const stem = decoded.slice(0, -ext.length).replace(/-[A-Za-z0-9_-]{6,12}$/, "");
    const matched = distAssetsList.find((candidate) => {
      if (!candidate.endsWith(ext)) return false;
      const candStem = candidate.slice(0, -ext.length).replace(/-[A-Za-z0-9_-]{6,12}$/, "");
      return candStem === stem;
    });
    if (!matched) {
      throw new Error(`Prerendered HTML references missing asset "${full}" not emitted to dist-static/assets/.`);
    }
    return `/assets/${matched.replace(/ /g, "%20")}`;
  });
}

function injectRouteIntoShell(templateHtml, rendered, distAssetsSet, distAssetsList) {
  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  html = html.replace(
    /<meta\s+(?:name|property)="(?:description|robots|author|theme-color|application-name|apple-mobile-web-app-title|og:[^"]+|twitter:[^"]+|google-site-verification|msvalidate\.01)"[^>]*>\s*/gi,
    "",
  );
  html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "");
  html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "");

  const seoBlock = buildHeadTags(rendered.head, rendered.notFound);
  html = html.replace(/<meta\s+name="viewport"[^>]*>/i, (match) => `${match}\n    ${seoBlock}`);
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${rendered.appHtml}</div>`);
  return normalizeAndVerifyAssets(html, distAssetsSet, distAssetsList);
}

function findEmittedAssetUrl(assetsDir, posterKey) {
  const files = fs.readdirSync(assetsDir);
  const exactPng = files.find((f) => new RegExp(`^${posterKey}-[A-Za-z0-9_-]+\\.png$`).test(f));
  if (!exactPng) {
    throw new Error(`Missing emitted PNG asset in ${assetsDir} for poster key "${posterKey}".`);
  }
  return `${SITE_URL}/assets/${exactPng}`;
}

function buildSitemapXml(spec, assetsDir) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  const priorityMap = {
    "/": { changefreq: "weekly", priority: "1.0" },
    "/products": { changefreq: "weekly", priority: "0.9" },
    "/categories": { changefreq: "weekly", priority: "0.9" },
    "/blog": { changefreq: "weekly", priority: "0.8" },
    "/about": { changefreq: "monthly", priority: "0.8" },
    "/quality-safety": { changefreq: "monthly", priority: "0.8" },
    "/become-a-dealer": { changefreq: "monthly", priority: "0.8" },
    "/contact": { changefreq: "monthly", priority: "0.8" },
    "/privacy-policy": { changefreq: "yearly", priority: "0.4" },
    "/terms": { changefreq: "yearly", priority: "0.4" },
    "/warranty": { changefreq: "yearly", priority: "0.4" },
  };

  for (const routePath of spec.staticRoutes) {
    const loc = routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
    const meta = priorityMap[routePath] ?? { changefreq: "monthly", priority: "0.6" };
    lines.push(
      `  <url><loc>${escapeXml(loc)}</loc><changefreq>${meta.changefreq}</changefreq><priority>${meta.priority}</priority></url>`,
    );
  }

  for (const cat of spec.categories) {
    lines.push(
      `  <url><loc>${escapeXml(`${SITE_URL}${cat.path}`)}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`,
    );
  }

  for (const prod of spec.products) {
    lines.push("  <url>");
    lines.push(`    <loc>${escapeXml(`${SITE_URL}${prod.path}`)}</loc>`);
    lines.push("    <changefreq>monthly</changefreq>");
    lines.push("    <priority>0.9</priority>");
    for (const poster of prod.posters) {
      const imageUrl = findEmittedAssetUrl(assetsDir, poster.key);
      lines.push("    <image:image>");
      lines.push(`      <image:loc>${escapeXml(imageUrl)}</image:loc>`);
      lines.push(`      <image:title>${escapeXml(poster.title)}</image:title>`);
      lines.push(`      <image:caption>${escapeXml(poster.caption)}</image:caption>`);
      lines.push("    </image:image>");
    }
    lines.push("  </url>");
  }

  for (const article of spec.articles) {
    lines.push(
      `  <url><loc>${escapeXml(`${SITE_URL}${article.path}`)}</loc><lastmod>${escapeXml(article.lastmod)}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`,
    );
  }

  lines.push("</urlset>");
  return `${lines.join("\n")}\n`;
}

function validateSitemapXml(xml, expectedUrlCount, expectedImageCount) {
  if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    throw new Error("Invalid sitemap XML header.");
  }
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const imgs = [...xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((m) => m[1]);
  if (locs.length !== expectedUrlCount) {
    throw new Error(`Expected ${expectedUrlCount} sitemap <loc> URLs, found ${locs.length}.`);
  }
  if (new Set(locs).size !== locs.length) {
    throw new Error("Duplicate <loc> URLs detected in sitemap.xml.");
  }
  if (imgs.length !== expectedImageCount) {
    throw new Error(`Expected ${expectedImageCount} sitemap <image:loc> URLs, found ${imgs.length}.`);
  }
  for (const u of [...locs, ...imgs]) {
    if (!u.startsWith(`${SITE_URL}/`)) {
      throw new Error(`Sitemap URL does not match canonical domain ${SITE_URL}: ${u}`);
    }
    if (u.includes("/src/assets/")) {
      throw new Error(`Invalid local /src/assets/ URL in sitemap: ${u}`);
    }
  }
}

async function compilePrerenderModule() {
  const tmpDir = path.resolve(ROOT, ".prerender-tmp");
  await build({
    configFile: false,
    logLevel: "silent",
    define: {
      "import.meta.env.VITE_STATIC": JSON.stringify("true"),
      "import.meta.env.VITE_SITE_URL": JSON.stringify(SITE_URL),
      "import.meta.env.VITE_GOOGLE_SITE_VERIFICATION": JSON.stringify(
        env.VITE_GOOGLE_SITE_VERIFICATION || "",
      ),
      "import.meta.env.VITE_BING_SITE_VERIFICATION": JSON.stringify(
        env.VITE_BING_SITE_VERIFICATION || "",
      ),
      "import.meta.env.VITE_GTM_ID": JSON.stringify(env.VITE_GTM_ID || ""),
      "import.meta.env.VITE_GA4_MEASUREMENT_ID": JSON.stringify(
        env.VITE_GA4_MEASUREMENT_ID || "",
      ),
    },
    resolve: { alias: { "@": path.resolve(ROOT, "src") } },
    plugins: [react(), tailwindcss()],
    build: {
      ssr: path.resolve(ROOT, "src/prerender.tsx"),
      outDir: tmpDir,
      emptyOutDir: true,
      rollupOptions: {
        output: { format: "esm", entryFileNames: "prerender.mjs" },
      },
    },
  });
  return tmpDir;
}

async function main() {
  const tmpDir = await compilePrerenderModule();
  try {
    const modUrl = new URL(`file:///${path.join(tmpDir, "prerender.mjs").replace(/\\/g, "/")}`).href;
    const { getIndexablePaths, getSitemapSpec, renderStaticRoute } = await import(modUrl);
    const spec = getSitemapSpec();

    if (mode === "ssr-sitemap") {
      const ssrAssetsDir = path.resolve(ROOT, ".output/public/assets");
      const xml = buildSitemapXml(spec, ssrAssetsDir);
      validateSitemapXml(
        xml,
        getIndexablePaths().length,
        spec.products.reduce((s, p) => s + p.posters.length, 0),
      );
      fs.writeFileSync(path.resolve(ROOT, ".output/public/sitemap.xml"), xml, "utf8");
      console.log(`SSR_SITEMAP_OK urls=${getIndexablePaths().length} images=15`);
      return;
    }

    const distDir = path.resolve(ROOT, "dist-static");
    const distAssetsDir = path.join(distDir, "assets");
    const distAssetsList = fs.readdirSync(distAssetsDir);
    const distAssetsSet = new Set(distAssetsList);
    const templateHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

    const paths = getIndexablePaths();
    const seenTitles = new Map();

    for (const routePath of paths) {
      const rendered = await renderStaticRoute(routePath);
      if (rendered.notFound || !rendered.appHtml) {
        throw new Error(`Prerender failed or resolved notFound for indexable route ${routePath}`);
      }
      if (rendered.appHtml.includes("/src/assets/")) {
        throw new Error(`Prerendered HTML for ${routePath} contains unbundled /src/assets/ reference.`);
      }
      const prevPath = seenTitles.get(rendered.head.title);
      if (prevPath) {
        throw new Error(`Duplicate SEO title "${rendered.head.title}" on ${routePath} and ${prevPath}`);
      }
      seenTitles.set(rendered.head.title, routePath);

      const finalHtml = injectRouteIntoShell(templateHtml, rendered, distAssetsSet, distAssetsList);
      const outFile =
        routePath === "/"
          ? path.join(distDir, "index.html")
          : path.join(distDir, routePath.replace(/^\/+/, ""), "index.html");
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, finalHtml, "utf8");
    }

    const notFoundRendered = await renderStaticRoute("/__stonegold_404__");
    const notFoundHtml = injectRouteIntoShell(
      templateHtml,
      {
        ...notFoundRendered,
        notFound: true,
        head: {
          title: "Page Not Found | SG Stonegold",
          meta: [
            { name: "description", content: "The requested page could not be found on SG Stonegold." },
            { name: "robots", content: "noindex, nofollow" },
          ],
          links: [],
          scripts: [],
        },
      },
      distAssetsSet,
      distAssetsList,
    );
    fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

    const xml = buildSitemapXml(spec, distAssetsDir);
    const totalImages = spec.products.reduce((s, p) => s + p.posters.length, 0);
    validateSitemapXml(xml, paths.length, totalImages);
    fs.writeFileSync(path.join(distDir, "sitemap.xml"), xml, "utf8");

    const indexNowKey = (env.VITE_INDEXNOW_KEY || "").trim();
    if (indexNowKey) {
      fs.writeFileSync(path.join(distDir, `${indexNowKey}.txt`), `${indexNowKey}\n`, "utf8");
    }

    console.log(
      `STATIC_PRERENDER_OK routes=${paths.length} notFound=1 sitemapUrls=${paths.length} sitemapImages=${totalImages}`,
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
