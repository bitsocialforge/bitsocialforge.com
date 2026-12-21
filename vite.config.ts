import { randomUUID } from "node:crypto";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig } from "vite";
import { App } from "./src/App";
import { openInBrowser, selectPreviewUrl } from "./scripts/local-server-utils.mjs";

const proxy = process.env.FORGE_PREVIEW === "1" && process.env.PORTLESS_URL;
const instance = randomUUID();

export default defineConfig({
  plugins: [
    react(),
    {
      name: "forge-static-page",
      transformIndexHtml(html) {
        return html.replace("<!--forge-app-->", () => renderToStaticMarkup(createElement(App)));
      },
    },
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
