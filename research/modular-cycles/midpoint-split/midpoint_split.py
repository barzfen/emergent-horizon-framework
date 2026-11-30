"""Reproduce the seed-902131 matched-pair halfway-sign experiment (Python 3.10+)."""

from itertools import combinations
from math import exp, gcd, isqrt, lcm, sqrt

WINDOW = 32
START_EXPONENT = 65537
MODULUS_COUNT = 2700
BASES_PER_MODULUS = 128
SEED = 902131


class Sampler:
    """Match the original experiment's random draw and shuffle order."""

    def __init__(self, seed):
        self.state = seed

    def index(self, size):
        self.state = (1664525 * self.state + 1013904223) & 0xFFFFFFFF
        return (self.state * size) >> 32

    def shuffled(self, values):
        result = list(values)
        for i in range(len(result) - 1, 0, -1):
            j = self.index(i + 1)
            result[i], result[j] = result[j], result[i]
        return result


def prime_divisors(value):
    candidate = 2
    while candidate * candidate <= value:
        if value % candidate == 0:
            yield candidate
            while value % candidate == 0:
                value //= candidate
        candidate += 1
    if value > 1:
        yield value


def order(base, modulus, multiple, divisors):
    result = multiple
    for prime in divisors:
        while result % prime == 0 and pow(base, result // prime, modulus) == 1:
            result //= prime
    return result


def jacobi(a, n):
    sign = 1
    a %= n
    while a:
        while a % 2 == 0:
            a //= 2
            if n % 8 in (3, 5):
                sign = -sign
        a, n = n, a
        if a % 4 == n % 4 == 3:
            sign = -sign
        a %= n
    return sign if n == 1 else 0


def exposes_factor(base, modulus):
    residue = 1
    for _ in range(WINDOW):
        residue = residue * base % modulus
        if any(1 < gcd(residue + sign, modulus) < modulus for sign in (-1, 1)):
            return True
    return False


def residue_window(base, modulus):
    residue = pow(base, START_EXPONENT, modulus)
    result = []
    for _ in range(WINDOW):
        result.append(residue)
        residue = residue * base % modulus
    return result


def features(values, width):
    size = len(values)
    internal_mask = (1 << (width - 1)) - 1
    joins = sum((a & 1) ^ (b >> (width - 1)) for a, b in zip(values, values[1:]))
    result = [
        sum(a.bit_count() for a in values) / (size * width),
        sum(((a ^ (a >> 1)) & internal_mask).bit_count() for a in values)
        / (size * (width - 1)),
        joins / (size - 1),
    ]
    middle = width // 2
    lower_mask = (1 << middle) - 1
    for lag in (1, 2, 3, 4, 8, 12, 16):
        distance_sum = square_sum = lower = upper = 0
        for a, b in zip(values, values[lag:]):
            delta = a ^ b
            distance = delta.bit_count() / width
            distance_sum += distance
            square_sum += distance * distance
            lower += (delta & lower_mask).bit_count()
            upper += (delta >> middle).bit_count()
        count = size - lag
        mean = distance_sum / count
        result.extend([
            mean,
            square_sum / count - mean ** 2,
            lower / count / middle,
            upper / count / (width - middle),
        ])
    for bit in (0, 1, 2, middle, width - 1):
        bit_plane = [(a >> bit) & 1 for a in values]
        flips = sum(a ^ b for a, b in zip(bit_plane, bit_plane[1:]))
        result.extend([sum(bit_plane) / size, flips / (size - 1)])
    return result


def feature_difference(windows, width):
    synchronized, split = (features(window, width) for window in windows)
    return [b - a for a, b in zip(synchronized, split)]


def collect_pairs():
    sampler = Sampler(SEED)
    primes = [
        candidate for candidate in range(131, 921)
        if all(candidate % k for k in range(2, isqrt(candidate) + 1))
    ]
    moduli = sampler.shuffled(combinations(primes, 2))[:MODULUS_COUNT]
    ordered_rows = []
    shuffled_rows = []
    blum_count = blum_splits = unfiltered_pairs = 0
    for p, q in moduli:
        modulus = p * q
        multiple = lcm(p - 1, q - 1)
        divisors = tuple(prime_divisors(multiple))
        bases = {}
        while len(bases) < BASES_PER_MODULUS:
            base = 2 + sampler.index(modulus - 3)
            if gcd(base, modulus) == 1:
                bases[base] = None

        unfiltered = set()
        groups = {}
        for base in bases:
            period = order(base, modulus, multiple, divisors)
            if period % 2:
                continue
            midpoint = pow(base, period // 2, modulus)
            splits = midpoint != modulus - 1
            symbol = jacobi(base, modulus)
            if p % 4 == q % 4 == 3:
                blum_count += 1
                blum_splits += splits
                assert splits == (symbol == -1)
            if period < 2 * WINDOW:
                continue
            key = (period, symbol)
            unfiltered.add((key, splits))
            if not exposes_factor(base, modulus):
                groups.setdefault(key, ([], []))[splits].append(base)

        unfiltered_pairs += any(
            splits and (key, False) in unfiltered for key, splits in unfiltered
        )
        candidates = [pair for pair in groups.values() if all(pair)]
        if not candidates:
            continue
        pair = candidates[sampler.index(len(candidates))]
        windows = [residue_window(bucket[sampler.index(len(bucket))], modulus) for bucket in pair]
        width = modulus.bit_length()
        ordered_rows.append(feature_difference(windows, width))
        shuffled_rows.append(feature_difference([sampler.shuffled(w) for w in windows], width))
    print(f"Sampled moduli: {len(moduli)}")
    print(f"Moduli with a matched pair before the gcd filter: {unfiltered_pairs}")
    print(f"Even-order bases checked for the Blum-modulus rule: {blum_count} ({blum_splits} splits)")
    return ordered_rows, shuffled_rows


def ranker_score(rows, feature_count):
    cut = len(rows) * 65 // 100
    train = [row[:feature_count] for row in rows[:cut]]
    test = [row[:feature_count] for row in rows[cut:]]
    scales = [
        sqrt(sum(row[j] ** 2 for row in train) / len(train)) or 1.0
        for j in range(feature_count)
    ]
    train = [[value / scale for value, scale in zip(row, scales)] for row in train]
    weights = [0.0] * feature_count
    for _ in range(220):
        gradient = [-0.08 * weight for weight in weights]
        for row in train:
            margin = sum(weight * value for weight, value in zip(weights, row))
            coefficient = 1 / (1 + exp(margin)) / len(train)
            for j, value in enumerate(row):
                gradient[j] += coefficient * value
        weights = [weight + 0.25 * grad for weight, grad in zip(weights, gradient)]
    margins = [
        sum(value / scale * weight for value, scale, weight in zip(row, scales, weights))
        for row in test
    ]
    wins = sum(margin > 1e-12 for margin in margins)
    ties = sum(abs(margin) <= 1e-12 for margin in margins)
    return wins, ties, len(test)


def main():
    assert pow(27, 2, 65) == 14 and pow(57, 2, 65) == 64
    assert pow(27, 4, 65) == pow(57, 4, 65) == 1
    assert jacobi(11, 15) == jacobi(14, 15) == -1
    ordered, shuffled = collect_pairs()
    full_width = len(ordered[0])
    cut = len(ordered) * 65 // 100
    print(f"Matched moduli: {len(ordered)} ({cut} training, {len(ordered) - cut} held out)")
    for title, rows, count in (
        ("Run features", ordered, 3),
        ("All ordered features", ordered, full_width),
        ("All shuffled features", shuffled, full_width),
    ):
        wins, ties, total = ranker_score(rows, count)
        print(f"{title}: {wins}/{total} wins, {ties} ties, {(wins + 0.5 * ties) / total:.2%}")


if __name__ == "__main__":
    main()
