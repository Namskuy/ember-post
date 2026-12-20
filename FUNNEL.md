# Funnel — EMBER POST (best-flight-game-20261220-1200)

Bismillah. Free campaign, $100 top 50, deadline 19:00 WIB 21 Dec 2026.
Verified live via API before building: status open, entry fee null /
0.00, pot $100, paidPlaces 50, 615 submissions at first check.
Antigravity quota is exhausted until about 22 Dec, so no Antigravity
verdict is claimed; selection was judged against the brief, the
winner-pattern playbook and yesterday's entry as control.

## Beat-yesterday dimension (concrete)

Yesterday (LANTERN MAIL RUN, edition 20261219) first shipped blank —
a whitespace minify turned a ternary into a syntax error — and its
fixed v3 still ranked R3 11,860/11,862. EMBER POST beats it on:

1. **It boots, proven on the submitted file itself.** No minify at
   all; the exact `bot/game/index.html` was syntax-checked
   (`node --check` on the extracted script, zero optional-chain
   tokens) and real-rendered headlessly: 0 page errors, 54–58 fps.
2. **Route depth visible in every screenshot.** Seven villages
   (Emberwick → Dawnspire) each with its own cargo, a Dawn Route
   Ledger with lit/current/upcoming states, forecast and delivery
   log — yesterday had five villages and a thinner ledger.
3. **Denser, all-live cockpit (Dani's direction).** Airspeed,
   altitude, attitude, vertical-speed and engine-temperature dials;
   OAT, RPM, oil psi, battery volts, ice %; sweeping radar with
   village/ring/thermal/bird blips and range label; compass tape
   with heading; fuel/hull/throttle bars plus a throttle lever;
   seven status lights (ENG/FUEL/ICE/LIFT/STALL/MAIL/GUST) wired to
   real state; annunciator with ETA, endurance, wind, combo timer.
4. **Challenge density with readable verbs.** Gust fronts shove the
   plane, icing above 620 m drags speed, stall below 84 kt sinks,
   combo decays in 6 s, thermals lift and cut fuel burn, and the
   drop predictor's landing X turns green only inside the real drop
   window. Levels raise wind and ice every two deliveries.
5. **Living dawn valley.** Layered ridges, winding river with moving
   reflection dashes, field patches, slope hamlets with chimney
   smoke, pine forest parallax, destination village with string
   lights and a lantern runway ahead, birds, snow, clouds, gust
   streaks, lantern flicker — ambient life well above three.

Identity: cream/vermilion mail plane with envelope emblem, mail
sack, hanging lantern, nav lights and pilot scarf, following the
sprite direction Dani rated layak on 19 Dec, redrawn layered for
this edition. One original twist vs yesterday: the route itself is
the progression — each delivery lights a village in the ledger and
on the valley, and the sky brightens toward dawn as the route
completes, so the screenshots literally show where you are flying.

## Gates G1–G8 (GAME-DESIGN-QUALITY)

- G1 contract: indigo→rose→amber dawn, cream/vermilion plane focal
  left-of-center, gold = reward (rings/thermals/lanterns), green =
  radar/drop-ok, red = danger; light from low sun + moon; HUD top,
  ledger right, cockpit bottom, scene center readable.
- G2 sprite: layered plane (gradient fuselage, stripe, envelope
  emblem, mail sack, ribbed wing, struts, gear, glass cockpit,
  scarf, prop blur, exhaust, nav lights, hanging lantern).
- G3 lighting: one dawn source; warm glows on lanterns/windows,
  cool blue shadows; plane separates from sky by value.
- G4 depth: sky/stars/moon/sun → ridges → valley+river+hamlets →
  village/runway → foreground pines → cockpit frame.
- G5 feel/ambient: bob/bank/pitch easing, prop blur, exhaust,
  snow, birds, gust streaks, river dashes, smoke, string lights,
  burst particles, procedural SFX (engine, ring, drop, delivery,
  level, stall, gust).
- G6 screenshots = poster: menu route map with all 7 villages,
  gameplay gust + annunciator + ring + thermal + village ahead,
  delivery parachute moment, level-up icing heights with ledger
  progress. Real renders only, no composite.
- G7 iterations: 4 render rounds — (1) menu blank from a negative
  smoke radius, village hidden behind ledger, thermal scaffolding,
  UFO clouds; (2) route labels colliding, tent roofs, staging ran
  past the delivery moment; (3) ledger overflow, negative wind,
  identical ETA; (4) parachute hidden behind village, menu label
  collision. Each fixed and re-rendered.
- G8 verifier: builder self-check against the checklist; the kit
  check and grader-sim are the independent gates before submit.

## Evidence

- screenshots/1-menu.jpg, 2-gameplay.jpg, 3-delivery.jpg,
  4-levelup.jpg — real renders of bot/game/index.html via
  puppeteer-core + Chromium (tools/real-render pipeline), each
  1280×720 and under 256 KiB.
- Harness on the submitted file: mode play, 9 rings, 6 thermals,
  deliver() advances route and level, drop() spawns parachute mail,
  FPS 54 headless, ERRORS [].
