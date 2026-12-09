"""Blind local readout on a reduced staggered zigzag field."""
import numpy as np

sites = np.arange(81)
stagger = (-1.0) ** sites


def walls(window):
    phase = np.sign(window)
    return np.flatnonzero(phase[:-1] != phase[1:])


def classify(crops):
    hits = [walls(crop) for crop in crops]
    if any(len(hit) != 1 for hit in hits):
        return "multiple or missing walls"
    return "single wall at sampled frames; identity unresolved"


def force(field):
    acceleration = np.zeros_like(field)
    core = field[1:-1]
    acceleration[1:-1] = np.diff(field, 2) + core - core**3
    return acceleration


def moving_trial():
    speed = 0.35
    width = np.sqrt(2 * (1 - speed**2))
    field = np.tanh((sites - 32.25) / width)
    velocity = -speed * (1 - field**2) / width
    velocity[[0, -1]] = 0
    errors = []
    positions = []
    left = 28  # initial acquisition window, nine sites
    dt = 0.02
    for step in range(2001):
        if step % 25 == 0:
            crop = (field * stagger)[left:left + 9]
            local = walls(crop * (-1.0)**np.arange(len(crop)))
            assert len(local) == 1
            bond = left + int(local[0])
            truth, = walls(field)
            centre = truth - field[truth] / (field[truth + 1] - field[truth])
            positions.append(centre)
            errors.append(abs(bond + 0.5 - centre))
            left = bond - 4
        velocity += 0.5 * dt * force(field)
        field += dt * velocity
        velocity += 0.5 * dt * force(field)
    print("frames, start, end, max bond-centre error:", len(errors),
          *(round(v, 3) for v in (positions[0], positions[-1], max(errors))))


def crop(bonds):
    phase = np.ones(len(sites))
    for bond in bonds:
        phase[bond + 1:] *= -1
    return (phase * stagger)[28:37] * (-1.0)**np.arange(9)


if __name__ == "__main__":
    moving_trial()
    move = [crop([31]), crop([32]), crop([33])]
    replace = [crop([31]), crop([31, 32, 33]), crop([33])]
    assert all(np.array_equal(a, b) for a, b in zip(move[::2], replace[::2]))
    for frames in (move, replace, replace[::2]):
        print(classify(frames))
