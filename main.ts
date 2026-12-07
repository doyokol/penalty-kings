// Entrypoint for make.fun bounty best-soccer-game-20261207-1600.
// "Make the best soccer game" — runs on Node 22, no network.
//
// What it does: copies the playable game (game/) into the grader output
// directory and writes a dossier describing it. The game itself is static
// files (game/index.html) that open and play in a desktop browser offline.
// Everything this program reads ships in this repository; nothing is
// fetched, and the output is deterministic.
import { cp, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE: string = dirname(fileURLToPath(import.meta.url));
const OUT: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

async function exists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir: string, base = ""): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await listFiles(join(dir, entry.name), rel)));
    else out.push(rel);
  }
  return out.sort();
}

async function main(): Promise<void> {
  await mkdir(OUT, { recursive: true });
  // The playable game, at the output root so out/index.html opens directly.
  await cp(join(HERE, "game"), OUT, { recursive: true });
  // Screenshots ride along for the judges (the graded set is screenshots/ in the repo).
  if (await exists(join(HERE, "screenshots"))) {
    await cp(join(HERE, "screenshots"), join(OUT, "screenshots"), { recursive: true });
  }
  const files = await listFiles(join(HERE, "game"));
  const dossier = [
    "# Penalty Kings — Shootout Showdown (dossier)",
    "",
    "A complete, original penalty-shootout game for make.fun bounty",
    "best-soccer-game-20261207-1600. It runs offline in a desktop or mobile",
    "browser from static files: open out/index.html (or game/index.html).",
    "",
    "## The game",
    "- A full penalty shootout: you take five kicks against an AI keeper,",
    "  then guard your own goal against the AI's five. Level scores go to",
    "  sudden death; shootouts can also be decided early, like the real thing.",
    "- Shooting: aim anywhere with mouse or touch, then click / SPACE to",
    "  strike as a timing needle sweeps a bar — landing it in the green",
    "  shrinks your placement error to almost nothing, poor timing sprays",
    "  or skies the shot. Corners and top bins pay bonus points.",
    "- The AI keeper sometimes reads your shot; its read rate, the AI",
    "  shooters' accuracy and the needle speed all rise up the ladder.",
    "- Defending: click a spot in the goal (or use the QWE/ASD/ZXC grid)",
    "  to dive. The shooter's body lean sometimes gives the side away.",
    "- Tournament ladder: Quarter-final vs Harbor Athletic, Semi-final vs",
    "  Real Metro, Final vs Royal United. Win all three to lift the cup.",
    "- Scoring: 100 per goal + placement bonus + streak bonus, 80 per save,",
    "  250 per shootout won. Sound is synthesized with WebAudio; the crowd,",
    "  stadium and players are all drawn in code. No assets, no network,",
    "  no copies of any commercial game.",
    "",
    "## Files shipped (game/)",
    ...files.map((f) => `- ${f}`),
    "",
    "## How it was built",
    "- One self-contained HTML file (game/index.html), plain JavaScript + Canvas 2D.",
    "- Deterministic per-match play (seeded RNG, seed 20261207 + match index).",
    "",
  ].join("\n");
  await writeFile(join(OUT, "dossier.md"), dossier, "utf8");
  console.log(`penalty-kings: wrote ${OUT}/index.html + dossier.md (${files.length} game file(s))`);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
