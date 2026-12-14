// Injects the server-rendered home page into dist/index.html after `vite build`.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distHtml = path.join(root, "dist", "index.html");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render } = await import(pathToFileURL(ssrEntry).href);
// The SSR bundle emits root-absolute asset URLs; the site is served from a sub-path
// (base: "./"), so make them relative like the client build.
const appHtml = render().replace(/(["'(\s,])\/assets\//g, "$1./assets/");
const template = fs.readFileSync(distHtml, "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("placeholder missing in dist/index.html");
fs.writeFileSync(distHtml, template.replace("<!--app-html-->", appHtml));
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Pre-rendered ${appHtml.length} chars into dist/index.html`);
