// Curated runnable demos: one self-contained HTML document per demo lives in
// `src/demos/`, and a post names it in frontmatter. Demos are loaded at build
// time as raw text, so no Markdown processing is involved.

const modules = import.meta.glob('../demos/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const demos: Record<string, string> = {};
for (const [path, html] of Object.entries(modules)) {
  const id = path.split('/').pop()?.replace(/\.html$/, '');
  if (id) {
    demos[id] = html;
  }
}

/** Returns the demo document for an id, or undefined when no file exists. */
export function getDemo(id: string): string | undefined {
  return demos[id];
}

/** Lists every available demo id, sorted. */
export function demoIds(): string[] {
  return Object.keys(demos).sort();
}
