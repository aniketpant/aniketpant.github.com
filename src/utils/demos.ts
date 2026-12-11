// Curated runnable demos: one self-contained HTML document per demo lives in
// `src/demos/`, and a post names it in frontmatter. Demos are loaded at build
// time as raw text, so no Markdown processing is involved.

export interface Demo {
  html: string;
  /** Natural frame height, from `<meta name="demo-height">`. */
  height?: number;
}

const modules = import.meta.glob('../demos/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// Each demo declares how tall its frame should be, so a short effect does not
// sit in a tall empty box. The frame cannot measure its own content: the
// sandbox keeps it on another origin.
const HEIGHT = /<meta\s+name=["']demo-height["']\s+content=["'](\d+)["']/i;
const HEIGHT_REVERSED =
  /<meta\s+content=["'](\d+)["']\s+name=["']demo-height["']/i;

const demos: Record<string, Demo> = {};
for (const [path, html] of Object.entries(modules)) {
  const id = path.split('/').pop()?.replace(/\.html$/, '');
  if (!id) continue;

  const match = HEIGHT.exec(html) ?? HEIGHT_REVERSED.exec(html);
  const height = match ? Number(match[1]) : undefined;

  demos[id] = { html, height: Number.isFinite(height) ? height : undefined };
}

/** Returns the demo for an id, or undefined when no file exists. */
export function getDemo(id: string): Demo | undefined {
  return demos[id];
}

/** Lists every available demo id, sorted. */
export function demoIds(): string[] {
  return Object.keys(demos).sort();
}
