# Defect probe 35: can a compact move repeat?

**Animation:** [The kink moves, the anchors stay (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-35-the-kink-moves-the-anchors-stay.mp4). This companion clip replays watcher trial 184334 from the original run, not the fresh benchmark below. It shows a single compact translation.

https://github.com/user-attachments/assets/40488414-4333-4ffa-b081-203b300420bc

**Result:** Compact translation is possible on the fixed 36-site ring, but none of the sampled endpoints repeated it reliably under the ordinary rules. This closes out this watcher configuration, not the question of whether other EHF dynamics can sustain transport.

## Why we ran this

The original watcher flagged 331 of 186,256 trials. An audit found a strict compact translation somewhere in 124 of those traces, but no trace showed two qualifying translations in the same direction. Of the 124, 118 were shape-only matches and six also matched the local move menu. Those six reduced to four distinct directed endpoints, none with a second compact same-direction route. An exact search from the earliest endpoint in each of those 124 traces found a second route in 15 cases. In one case (145721), a third shift was reachable, yet the two follow-on shifts together had probability about 1.5 × 10⁻¹² within 40 moves. Even identical centred colour windows along that route hid different legal move menus. This distinguished a route through a particular arrangement from a kink reliably recreating the conditions needed to move again.

Changing the graph could open routes, but did not establish repeatability. A single added chord shortened the 145721 route but did not improve the other tested checkpoints within the short horizon. Paired chords opened four new routes within 12 moves in a fresh control; two needed both chords. A label-free local screen found only three of six successful chord pairs in its test, so we did not use it as a deciding filter. These are earlier diagnostics, separate from the reproducible fresh benchmark below; the original private watcher export is not needed.

## Fresh benchmark

- Use the unchanged [Probe 33](PROBE-33.md) fixed 36-site radius-six host, with uniform choices among legal four- and five-site reversals. Replay seeds 1,000,001 through 1,186,256 for up to 128 moves per trial using the original watcher RNG. No growth, added chords or move weights.
- Look for restoration of the exact ordered three-run shape at least three slots but less than half a ring away, with width at most eight throughout and two exterior anchor vertices left in the same slots in every observed frame, outside the kink footprint. Vertex identities verify motion against the background; they do not choose moves.
- Keep the first and strongest qualifying checkpoint per hit (duplicate selections count once). The watcher ranks matches by shape, centred local move signature and the full local induced chord pattern. The signature uses colours and legal reversals whose two replacement links lie in a window extending four slots on either side of the kink; a signature match must include a compact move. These ranks are not conserved identities.
- At each retained endpoint, enumerate compact reachable histories by vertex order, phase, displacement and surviving anchor set. The repeat must restore the exact ordered shape and advance at least three slots but less than half a ring in the **same** direction without widening or running out of anchors. Compute first-passage probability within 24 reversals. The denominator includes every legal move; failures are not removed and probabilities are not renormalised.
- Decision bar set before the fresh run: at least 1% within 24 moves at more than one distinct directed endpoint.

| Measurement | Count or result |
| --- | ---: |
| Fresh trials | 186,256 |
| Old-style watcher flags in the fresh run | 353 |
| Trial hits with a qualifying translation | 223 |
| Trials with a matching local move signature | 3 |
| Trials with a matching full chord window | 0 |
| Retained checkpoint cases | 152 |
| Distinct directed endpoints | 150 |
| Endpoints with a legal compact repeat route | 19 |
| Endpoints with a compact repeat route within 24 moves | 17 |
| Unresolved searches | 0 |
| Endpoints meeting the 1% bar | 0 |

The best endpoint was trial **1006490**, first leg at ticks **25–47**, a shape-only match. Its shortest repeat moved the boundary from slot 11 to slot 8 in 10 moves. The probability of repeating by move 24 was **0.022765%**, about 1 in 4,400. All three matching-local-menu cases were dead ends for a second qualifying shift. A separate forward probability calculation cross-checked the top three probabilities.

## What this rules out

A legal route is not evidence of likely motion, and a matching visible shape or even a matching one-step move menu is not evidence of a self-resetting kink. The test justifies pausing *this fixed host and watcher protocol*. It is not an exhaustive search of all initial states or graph rules. It neither rules out persistent excitations elsewhere in EHF nor supplies evidence for physical particles.

## Reproduce

From this directory, run `node probe35.cjs` (tested with Node.js 24). It reads the neighbouring `probe33.js`, checks the benchmark totals, and prints the aggregate results and forward cross-check as JSON. It does not require any packages, watcher database, prior export or network access. Compare against [the saved summary](probe35-summary.json); the last digits of floating-point probabilities are not material.
