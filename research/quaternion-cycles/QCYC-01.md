# QCYC-01 — Quaternion moves under a Hamiltonian restriction

**Status:** Exact finite algebraic toy model. Quaternions are supplied, not reconstructed from EHF; this is not a result about spatial dimensions, spin, or particles.

Inspired by Barz's proposal to combine Hamilton's quaternion algebra with a graph Hamiltonian-cycle restriction. For historical context see [Hamilton's own October 1843 account](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/ResQuat/ResQuat.pdf#page=73).

## State and moves

Use the eight-element quaternion group Q8 = {1,-1,i,-i,j,-j,k,-k}. Multiplication is associative, i*i=j*j=k*k=-1, ij=k and ji=-k, with cyclic counterparts. Select right multiplication by one of i,j,k as a directed move (the positive generator at every state). The observer identifies q and -q, leaving four equivalence classes [1], [i], [j], [k]. Their quotient graph is K4: each generator exchanges two pairs of classes. A Hamiltonian tour visits each class exactly once before returning to its starting class.

## Closure at two observational resolutions

At the four-class level every tour rooted at [1] uses two distinct generators alternately: x,y,x,y. There are six directed tours (three undirected class tours). For distinct pure quaternion units, x*y=-y*x, so xyxy=(xy)^2=-1. Each directed tour therefore returns to the initial class with the opposite quaternion sign. Repeating the identical four moves lifts the return to a genuine eight-state Hamiltonian cycle.

Example: using i,j,i,j gives 1 -> i -> k -> j -> -1; repeating gives -1 -> -i -> -k -> -j -> 1. The four-class observer sees one four-step lap repeated, while the full group state visits all eight states before closing.

Exhaustive enumeration confirms all six tours lift in this way, even if each of the three generators is assigned a fixed sign globally (8 sign assignments checked). The full directed Q8 graph has 30 rooted Hamiltonian sequences under the positive-generator rule; this is a count of directed cycles up to rotation, not all of them necessarily obtained by twice repeating a class tour.

## Control: exact inverse on the reverse edge

The positive-generator rule is deliberate: crossing back with the same positive generator is not its inverse. Instead require each reverse traversal of a quotient edge to multiply by the exact inverse of its forward step. Each of the six undirected edges has two choices for its forward sign. Across all 64 such assignments, 16 have no sign-flipping class Hamiltonian tours and 48 have exactly two of the three undirected tours sign-flipping. This confirms that universal sign-flipping four-lap closure is **not a consequence of the Hamiltonian restriction alone**; it depends on how the moves are supplied.

## Interpretation and next question

This shows the interaction between closure and comparison resolution in the smallest finite quaternion example. It is an illustration of a supplied group and readout, not an EHF derivation of spinorial or quantum behaviour. The physical dimension question remains open. The next useful controlled question is whether native EHF reversal histories supply transformations with the same noncommuting composition and sign memory, without assigning quaternion units in advance.

Reproduce: `node research/quaternion-cycles/verify-qcyc-01.cjs` (no dependencies).
