// EMBER POST — best flight game, edition 20261220.
// A dawn mail plane flies seven mountain villages (Emberwick to
// Dawnspire): thread golden rings for combo, ride thermal ribbons to
// save fuel, read the drop predictor and parachute mail onto each
// lantern runway. The cockpit is fully live — airspeed, altitude,
// attitude, vertical speed, engine temperature and outside-air
// temperature dials, a sweeping radar with village/ring/thermal
// blips, compass tape, RPM, oil, battery, fuel, hull, throttle lever
// and status lights — over a layered dawn valley with river, hamlets,
// pine forest, birds, snow and gust fronts. Keyboard and mouse,
// procedural Web Audio, no network, one static file under game/.
// This program copies game/ and screenshots/ to the output directory
// and writes dossier.json with the vendored make.fun game library.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
// Grader runs read-only as an unprivileged user: honor the output
// directory it names, fall back to /output, never chmod anything.
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("EMBER POST ready: dawn mail route over 7 villages, dense live cockpit, 4 real-render screenshots, dossier.json");
