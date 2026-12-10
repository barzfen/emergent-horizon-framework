# Can short residue windows reveal Shor’s halfway split?

30 November 2026

**Status.** Exact arithmetic examples and a bounded negative computational result. On 513 held-out semiprimes, a model using 32 modular residues did about as well as chance at identifying which of two matched bases would split the signs at the halfway point.

## The question

For a base $a$ coprime to an odd composite $N$, let $r$ be its multiplicative order. If $r$ is even, then $x=a^{r/2}\bmod N$ satisfies $x^2\equiv1\pmod N$. When $x$ is a nontrivial square root of 1, its signs differ on the prime-power factors of $N$, and the gcds of $x-1$ and $x+1$ with $N$ split the factors. Shor’s algorithm obtains the order using a quantum routine. This probe asks the narrower classical question of whether short binary summaries of the residues can predict the halfway sign split. [Shor, *Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer*, SIAM Journal on Computing (1997)](https://doi.org/10.1137/S0097539795293172)

Muse’s exploratory run-count test motivated the question. Concatenating fixed-width residues and counting runs gives a count of transitions inside residues plus transitions across joins. Permuting the residues holds the first term fixed, so the statistic sees the order only through the last bit of one residue and the first bit of the next. The experiment below adds lagged bit comparisons and fixes the starting exponent independently of the candidate’s period.

## What the arithmetic already tells us

Modulo 65, both 27 and 57 have order 4.

| Base | Halfway residue | Sign modulo 5 | Sign modulo 13 |
| ---: | ---: | ---: | ---: |
| 27 | 14 | −1 | +1 |
| 57 | 64 | −1 | −1 |

Let $r_i$ be the order on the $i$th odd prime-power factor of $N$. The global order is their least common multiple. For even $r$, the halfway residue is $-1$ on exactly those factors for which $v_2(r_i)=v_2(r)$, where $v_2$ counts factors of 2. On the others it is $+1$. Indeed, $r_i$ divides $r/2$ in the second case. In the first, the halfway residue squares to 1 and differs from 1, so it must be $-1$ on that odd prime power.

For a **Blum modulus**, the product of two distinct primes each congruent to 3 modulo 4, the Jacobi symbol gives an exact shortcut for **predicting the split**. On each prime, a quadratic residue belongs to the odd-order subgroup, and a nonsquare has even order with exactly one factor of 2. Thus, among even-order bases, the signs split exactly when the Jacobi symbol is $-1$. The symbol is computable from $a$ and $N$. The guarantee requires knowing that $N$ belongs to this family. Finding the halfway exponent is still a separate task.

The Jacobi rule does not extend unchanged to general odd semiprimes. Modulo 15, bases 11 and 14 both have order 2 and Jacobi symbol $-1$. The halfway residue 11 has signs $(-1,+1)$ modulo 3 and 5, while 14 has signs $(-1,-1)$.

## Matched-pair experiment

1. Sample 2,700 distinct products of two primes in the range 131–920. Draw 128 distinct coprime bases per modulus. Use the known prime factors to compute orders and labels for the benchmark.
2. Keep bases of even order $r\ge64$. Exclude a base if either $\gcd(a^j-1,N)$ or $\gcd(a^j+1,N)$ exposes a proper factor at any $1\le j\le32$. For each eligible modulus, select one pair with the same exact order and Jacobi symbol and opposite halfway outcomes.
3. For each base, read 32 residues from exponent 65,537 onward. The predictor gets differences between the two bases’ summary features. Labels and exact orders are used to build the benchmark and score predictions. The features use only residue windows and their bit width.
4. Train a regularized linear ranker on 951 moduli and evaluate on the remaining 513. The narrow model uses bit density and transition rates inside residues and across joins. The richer model also uses bit-plane statistics and Hamming-distance summaries at lags 1, 2, 3, 4, 8, 12 and 16. The shuffle control refits the richer model after permuting residues independently in each window.

| Held-out readout | Correct / 513 | Accuracy |
| --- | ---: | ---: |
| Run features | 259 | 50.49% |
| All features in orbit order | 249 | 48.54% |
| All features in shuffled order | 255 | 49.71% |

A total of 1,784 moduli had a matched pair before the gcd filter and 1,464 had one afterward. The arithmetic check also agreed with the Blum-modulus rule on all 70,335 sampled even-order bases in that family.

**Interpretation.** The tested short-window summaries gave no reliable evidence of a signal beyond the matched arithmetic controls. The order-known matching makes this a diagnostic experiment, with a deliberately balanced test set. One seed, small semiprimes, and one linear model limit the conclusion. These results leave other observables and larger inputs open. The exact Jacobi observation is an application of standard number theory.

## Reproduce

Run `python3 midpoint_split.py` in this directory with Python 3.10 or later. The script uses the standard library. The table records the original JavaScript experiment at seed 902131. The Python reproduction keeps that draw order and the same feature and training rules. The original counts were verified from the JavaScript run. This Python port has yet to be executed.

The question came from Barz’s comparison of EHF run statistics with modular period finding. Muse contributed the initial run-count experiment. Codex assisted with the matched-pair design, computation, and write-up.
