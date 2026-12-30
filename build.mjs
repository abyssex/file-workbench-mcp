import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcJs = path.join(__dirname, "src", "ui-src.js");
const srcHtml = path.join(__dirname, "src", "template.html");
const outDir = path.join(__dirname, "dist");
const outHtml = path.join(outDir, "app.html");

const result = await esbuild.build({
  entryPoints: [srcJs],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: ["es2022"],
  minify: true,
  write: false,
});

const bundledJs = result.outputFiles[0].text.replace(/<\/script>/gi, "<\\/script>");
const template = fs.readFileSync(srcHtml, "utf8");
const finalHtml = template.replace("/* __BUNDLE_PLACEHOLDER__ */", () => bundledJs);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outHtml, finalHtml, "utf8");
console.log(`Built ${outHtml} (${Buffer.byteLength(finalHtml, "utf8")} bytes)`);
