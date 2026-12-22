import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { addresses, codes, pages, render, resolve } from "./src/site";
import { openInBrowser, selectPreviewUrl } from "./scripts/local-server-utils.mjs";

const proxy = process.env.FORGE_PREVIEW === "1" && process.env.PORTLESS_URL;
const instance = randomUUID();

function swap(html: string, from: string, to: string): string {
  if (!html.includes(from)) throw new Error(`The HTML shell has no ${from.slice(0, 40)}`);
  return html.replace(from, () => to);
}

/** Renders every page in every language, so the site needs neither a server nor React. */
function staticPages(): Plugin {
  return {
    name: "forge-static-pages",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const match = resolve(request.url ?? "/");
        if (!match || match.lang === "en") return next();
        try {
          const shell = await readFile(match.page.file, "utf8");
          const { html, head, body } = render(match.page, match.lang);
          const filled = swap(
            swap(swap(shell, '<html lang="en">', html), "<!--forge-head-->", head),
            "<!--forge-app-->",
            body,
          );
          response.setHeader("Content-Type", "text/html");
          response.end(await server.transformIndexHtml(`/${match.page.file}`, filled));
        } catch (error) {
          next(error);
        }
      });
    },
    transformIndexHtml(shell, { filename }) {
      const page = pages.find(({ file }) => file === basename(filename));
      if (!page || !shell.includes("<!--forge-app-->")) return shell;
      const { head, body } = render(page, "en");
      return swap(swap(shell, "<!--forge-head-->", head), "<!--forge-app-->", body);
    },
    // Vite has now written the English pages with their hashed assets. Translate those.
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        for (const page of pages) {
          const asset = bundle[page.file];
          if (asset?.type !== "asset") throw new Error(`${page.file} was not built`);
          const english = render(page, "en");
          for (const lang of codes) {
            if (lang === "en") continue;
            const local = render(page, lang);
            const source = swap(
              swap(swap(String(asset.source), english.html, local.html), english.head, local.head),
              english.body,
              local.body,
            );
            this.emitFile({ type: "asset", fileName: `${lang}/${page.file}`, source });
          }
        }
        const urls = addresses().map((url) => `  <url><loc>${url}</loc></url>\n`);
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("")}</urlset>\n`,
        });
      },
    },
  };
}

export default defineConfig({
  build: { rolldownOptions: { input: pages.map(({ file }) => file) } },
  plugins: [
    react(),
    staticPages(),
    {
      name: "forge-preview",
      configureServer(server) {
        const http = server.httpServer;
        if (!proxy || !http) return;
        http.once("listening", async () => {
          // A config edit restarts Vite in this process. Open the browser only on initial startup.
          delete process.env.FORGE_PREVIEW;
          const address = http.address();
          if (!address || typeof address === "string") return;
          const direct = `http://127.0.0.1:${address.port}`;
          const url = await selectPreviewUrl(proxy, direct, instance);
          if (!http.listening) return;
          if (url === direct) {
            console.warn("Portless did not reach this Forge server. Using Vite directly.");
          }
          console.log(`Forge preview: ${url}`);
          if (process.env.BROWSER !== "none") openInBrowser(url);
        });
      },
    },
  ],
  server: {
    headers: proxy ? { "X-Forge-Instance": instance } : {},
    host: "127.0.0.1",
    port: 4173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
