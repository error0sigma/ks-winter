// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import type { Plugin } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isCloudflareTarget =
  process.env.NITRO_PRESET === "cloudflare-module" || process.env.CLOUDFLARE_WORKERS === "1";

function previewUrlLoggerPlugin(): Plugin {
  return {
    name: "preview-url-logger",
    apply: "serve",
    configureServer(server) {
      server.httpServer?.once("listening", () => {
        const address = server.httpServer?.address();
        const port = typeof address === "object" && address ? address.port : 3000;
        const publicUrl =
          process.env.APP_URL?.trim() ||
          process.env.SITE_URL?.trim() ||
          process.env.VITE_SITE_URL?.trim();

        const localUrl = `http://localhost:${port}`;
        console.log(`\n[Preview] Local URL:   ${localUrl}`);
        if (publicUrl) {
          console.log(`[Preview] Public URL:  ${publicUrl}\n`);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [previewUrlLoggerPlugin()],
  nitro: isCloudflareTarget
    ? {
        preset: "cloudflare-module",
        cloudflare: {
          nodeCompat: true,
          deployConfig: true,
        },
      }
    : {
        preset: "node-server",
      },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
    },
  },
});
