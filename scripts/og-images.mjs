/**
 * Runs after `next build`. S3 cannot render images on request, so every
 * /api/og?title=..&sub=.. URL in the export is rendered to a PNG in out/og/
 * and the reference is rewritten to point at it.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";

const OUT = "out";
const PATTERN = /\/api\/og\?(?:&amp;|\\u0026|[A-Za-z0-9*\-._+%=&])+/g;

const box = (style, ...children) => h("div", { style: { display: "flex", ...style } }, ...children);

const card = (title, sub) =>
  box(
    { background: "#011D3D", width: "100%", height: "100%", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", padding: "60px 80px", fontFamily: "sans-serif", position: "relative" },
    box({ position: "absolute", top: -120, right: -120, width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,110,245,0.35) 0%, rgba(20,110,245,0) 70%)" }),
    box(
      { color: "#146EF5", fontSize: 22, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 28, alignItems: "center", gap: 10 },
      box({ width: 8, height: 8, borderRadius: "50%", background: "#146EF5" }),
      "Workforce Next",
    ),
    box({ color: "#F5F5F7", fontSize: 52, fontWeight: 800, lineHeight: 1.1, marginBottom: 20, maxWidth: 900 }, title),
    box({ color: "#7E7E91", fontSize: 24, fontWeight: 400 }, sub),
    box({ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg, #146EF5 0%, #022E5E 100%)" }),
  );

const rendered = new Map();

async function render(match) {
  const query = match.slice("/api/og?".length).replace(/&amp;|\\u0026/g, "&");
  const name = createHash("sha1").update(query).digest("hex").slice(0, 16);
  if (!rendered.has(name)) {
    const params = new URLSearchParams(query);
    const image = new ImageResponse(
      card(params.get("title") ?? "Workforce Next", params.get("sub") ?? "AI Automation Agency for Founders"),
      { width: 1200, height: 630 },
    );
    rendered.set(name, image.arrayBuffer().then((b) => writeFile(join(OUT, "og", `${name}.png`), Buffer.from(b))));
  }
  await rendered.get(name);
  return `/og/${name}.png`;
}

await mkdir(join(OUT, "og"), { recursive: true });
for (const entry of await readdir(OUT, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(html|txt|xml|json)$|^[^.]+$/.test(entry.name)) continue;
  const file = join(entry.parentPath ?? entry.path, entry.name);
  let text = await readFile(file, "utf-8");
  const matches = [...new Set(text.match(PATTERN) ?? [])].sort((a, b) => b.length - a.length);
  if (!matches.length) continue;
  for (const match of matches) text = text.replaceAll(match, await render(match));
  await writeFile(file, text);
}
console.log(`[og] rendered ${rendered.size} images`);
