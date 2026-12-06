#!/usr/bin/env python3
"""Exact D=2 short-boundary audit; standard library only."""
from fractions import Fraction as F
from math import prod


def short_start(word):
    """Unique left edge of a 1-run of length 2 or 3, or None.

    Test only the cyclic windows 0110 and 01110. "Left" is a coordinate
    convention; the presence/absence of the run is reflection invariant.
    """
    n = len(word)
    doubled = word + word[:4]
    starts = [
        (i + 1) % n for i in range(n)
        if doubled[i:i + 4] == "0110" or doubled[i:i + 5] == "01110"
    ]
    assert len(starts) <= 1   # D=2
    return starts[0] if starts else None


def walls(word):
    return sum(a != b for a, b in zip(word, word[1:] + word[:1]))


def legal(word):
    return walls(word) == 2 and not any(
        shape in word + word[:2] for shape in ("010", "101")
    )


def reverse_at(word, slot, width):
    rotated = word[slot:] + word[:slot]
    changed = rotated[:width][::-1] + rotated[width:]
    return changed[-slot:] + changed[:-slot] if slot else changed


def literal_checks():
    # Fixed-size WHEELER benchmark in the 2-one sector and the extension
    # to length-four moves. No label is read; indices identify slots only.
    count = 0
    for n in range(10, 23):
        for k in range(2, 6):
            base = "1" * k + "0" * (n - k)
            for shift in range(n):
                word = base[shift:] + base[:shift]
                start = short_start(word)
                assert (start is not None) == (k <= 3)
                for width in (3, 4):
                    targets = []
                    for slot in range(n):
                        new = reverse_at(word, slot, width)
                        if legal(new) and new != word:
                            targets.append(short_start(new))
                    expect = [] if k >= width else [
                        (start - (width - k)) % n,
                        (start + (width - k)) % n,
                    ]
                    assert sorted(targets) == sorted(expect), (n, k, width, word)
                if k == 2:
                    # Length-3 edges are +/-1 on the n possible positions,
                    # hence the labelled-slot component is a cycle C_n.
                    assert start == (-shift) % n
                insertions = [
                    word[:i] + bit + word[i:]
                    for i in range(n) for bit in "01"
                    if legal(word[:i] + bit + word[i:])
                ]
                assert len(insertions) == n + 2
                assert sum(new.count("1") == k + 1 for new in insertions) == k + 1
                count += 1
    return count


def rising(x, t):
    return prod(range(x, x + t))


def alive_formula(n0, t):
    # Seed has two ones. At most one 1-insertion can occur before loss.
    p0 = F(rising(n0 - 1, t), rising(n0 + 2, t))
    p1 = p0 * F(3 * t, n0 + t - 2)
    return p0 + p1


def propagate(n0, steps, scheduler):
    # Keep live states only. Once the 1-run reaches four, it cannot shrink.
    state = {(2, False): F(1)}
    results = []
    for t in range(1, steps + 1):
        nxt = {}
        before = n0 + t - 1
        for (k, moved), weight in state.items():
            p1 = F(k + 1, before + 2)
            for knew, prob in ((k, 1 - p1), (k + 1, p1)):
                if knew > 3:
                    continue
                jump = {"growth only": F(0), "one attempt": F(2, before + 1),
                        "legal only": F(1)}[scheduler]
                for moved_after, factor in ((moved, 1 - jump), (True, jump)):
                    key = (knew, moved_after)
                    nxt[key] = nxt.get(key, F(0)) + weight * prob * factor
        state = nxt
        alive = sum(state.values(), F(0))
        assert alive == alive_formula(n0, t)
        both = sum((v for (_, moved), v in state.items() if moved), F(0))
        results.append((alive, both))
    return results


if __name__ == "__main__":
    print(f"{literal_checks()} literal word cases passed (every slot tested)")
    n0 = 16
    curves = {r: propagate(n0, 256, r) for r in
              ("growth only", "one attempt", "legal only")}
    print("steps | short (%) | short and moved (%) [growth only / one attempt / legal only]")
    for t in (1, 8, 16, 32, 64, 256):
        print(f"{t:5d} | {100*float(curves['one attempt'][t-1][0]):9.5f} | " +
              " / ".join(f"{100*float(c[t-1][1]):.5f}" for c in curves.values()))
    print("Doubling (n0 -> 2*n0); survival tends to 31.25%:")
    for n in (16, 64, 256, 1024):
        print(n, f"{100*float(alive_formula(n, n)):.5f}%")
