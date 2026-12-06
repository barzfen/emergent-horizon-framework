# Defect probe 05: a centre can bind the position without stabilising the defect

**Status:** Positive control in an effective model; not a derivation of atomic shells from EHF. The collective motion in [Probe 04](PROBE-04.md) motivates a mobile coordinate. Its effective two-dimensional hopping, external centre, and coherent dynamics are new assumptions, not outcomes of the ring reversals.

## Setup

Represent the position of the pair by a site on a square grid. Use graph distance `r=|x|+|y|` from the centre, with free walks on nearest-neighbour edges. Compare no potential with the smooth-in-graph-distance attraction `V(r)=-1/(1+r)`. No preferred nonzero radius, concentric tracks, or shell transitions are supplied. The pair's internal shape is held fixed in this positional benchmark.

- **Classical control:** the equilibrium of a nearest-neighbour Metropolis walk with walls reflecting rejected off-grid proposals, with weights `exp(-V)` at inverse temperature 1.
- **Coherent control:** the discrete Schrödinger operator `H=L+V`, where `L=4I-A` on the square with zero amplitude outside (Dirichlet walls) and hopping strength 1. Measure the ground state's position probabilities. This is not a simulation of capture from an initial position.

The near-centre observable is probability at graph distance at most three, held fixed when the box grows. The classical and coherent rows use the same geometry and potential, but different, explicitly supplied dynamics and observables.

## Box-size test

| Grid side | Classical, attractive centre | Coherent, no centre | Coherent, attractive centre | Attractive ground energy |
| ---: | ---: | ---: | ---: | ---: |
| 17 | 10.851% | 27.191% | 62.345% | -0.19692118 |
| 33 | 3.057% | 8.349% | 59.907% | -0.19940069 |
| 65 | 0.816% | 2.274% | 59.896% | -0.19940560 |
| 129 | 0.211% | 0.590% | 59.896% | -0.19940560 |

With no attractive term, the classical equilibrium is uniform; the corresponding probabilities are 8.651%, 2.296%, 0.592%, and 0.150%. The bounded attraction multiplies classical near-site weights by at most a fixed factor, while the denominator grows with area, so no normalisable infinite-grid Gibbs equilibrium exists in this control. This does not exclude long residence near the centre on finite timescales.

The free coherent ground-state energy tends to the infinite-grid band edge, 0. Its apparent clustering in a small box vanishes. With the centre, the ground energy stays negative, and the root-mean-square graph distance stabilises at about 4.162 sites rather than growing with the box. All finite ground states were checked against the eigenvalue residual, and the free energies against the exact Dirichlet formula.

## Infinite-grid binding certificate

The free spectrum is `[0,8]` by Fourier transformation. Since `V` tends to zero, its multiplication operator is compact (it is the norm limit of finitely supported potentials). Thus the bottom of the essential spectrum stays at zero. A finite-support trial with negative Rayleigh quotient certifies a discrete bound mode below it without reference to the box walls.

For the even trial use the product of hats `(9-|x|)_+(9-|y|)_+`, with quotient about **-0.171166**. For an odd trial use `x(25-|x|)_+(25-|y|)_+`, with quotient about **-0.037832**. Swapping coordinates gives a third trial. The code computes the quotient signs with exact rational arithmetic, including all outward edges from the supports. Reflection parity makes the trials orthogonal and the Hamiltonian form has zero cross terms, so the min–max principle gives at least three bound modes counting multiplicity. This is not a hydrogen level pattern; distinct energies, degeneracies, and radial nodes have not been mapped to atomic shells.

## Positional binding is not survival

If this positional model and the internal six-run growth model are combined without coupling, their transition rules factor. Adding the centre changes the location readout but leaves the original shape survival exactly as in Probe 04 (for example, roughly **0.54%** through doubling with one reversal attempt per insertion). The centre did not rescue an actual kink here; the positive result is a centre-bound positional mode in an imposed effective theory. Existence of a coherent bound mode also does not mean a pair released far away will be captured by it.

Next, derive a centre-dependent change in the allowed reversals or growth from an explicit shared graph rule. Test both compactness and position together against the uncoupled control. Do not identify a shell merely because a finite box has discrete levels.

## Reproduce

With NumPy and SciPy installed, run from the repository root:

```sh
OPENBLAS_NUM_THREADS=1 python3 research/particle-like-defects/probe05.py
```
