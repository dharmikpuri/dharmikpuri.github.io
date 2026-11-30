// Next's static export writes the RSC segment files of nested routes as folders
// (work/trellis/__next.work/$d$slug/__PAGE__.txt), while the client asks for one dotted name
// (work/trellis/__next.work.$d$slug.__PAGE__.txt). Without a copy at the dotted name, client-side
// navigation to a case study logs a 404 and falls back to the full payload. Runs after `next build`.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(full, dir);
    else walk(full);
  }
}

// Every file under a "__next.*" folder gets a sibling copy whose path segments are joined with dots.
function flatten(root, parent) {
  const visit = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) visit(full);
      else {
        const dotted = join(parent, relative(parent, full).split(sep).join("."));
        if (!existsSync(dotted)) {
          copyFileSync(full, dotted);
          copied++;
        }
      }
    }
  };
  visit(root);
}

if (existsSync(OUT)) walk(OUT);
console.log(`flatten-segments: ${copied} segment file(s) copied to dotted names`);
