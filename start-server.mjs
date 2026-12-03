import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const host = (process.env.HOST ||= "0.0.0.0");
process.env.NITRO_HOST ||= host;
const port = (process.env.PORT ||= "3000");
process.env.NITRO_PORT ||= port;

const serverEntry = resolve(process.cwd(), ".output/server/index.mjs");
if (!existsSync(serverEntry)) {
  console.error(
    "Production server bundle not found at .output/server/index.mjs. Run `npm run build` first.",
  );
  process.exit(1);
}

await import(pathToFileURL(serverEntry).href);

const displayHost = host === "0.0.0.0" || host === "::" ? "localhost" : host;
const publicUrl =
  process.env.APP_URL?.trim() || process.env.SITE_URL?.trim() || process.env.VITE_SITE_URL?.trim();

console.log(`[Server] Local URL:   http://${displayHost}:${port}`);
if (publicUrl) {
  console.log(`[Server] Public URL:  ${publicUrl}`);
}
