#!/usr/bin/env python3
"""A prescribed centre: classical and coherent transport controls."""
from fractions import Fraction as F
from math import sqrt

import numpy as np
from scipy.sparse import diags, eye, kron
from scipy.sparse.linalg import eigsh

RADII = (8, 16, 32, 64)
NEAR = 3


def certificate(radius, odd):
    # Unnormalised trial, supported in [-R,R]^2. For odd=True multiply
    # by x, so the trial is odd in x and even in y.
    def amp(x, y):
        a = max(radius+1-abs(x), 0)*max(radius+1-abs(y), 0)
        return a*x if odd else a
    kinetic, potential, norm = 0, F(0), 0
    for x in range(-radius-1, radius+2):
        for y in range(-radius-1, radius+2):
            a = amp(x, y)
            kinetic += (a-amp(x+1,y))**2+(a-amp(x,y+1))**2
            potential -= F(a*a, 1+abs(x)+abs(y))
            norm += a*a
    return (kinetic+potential)/norm


def metrics(p, r):
    return float(p[r<=NEAR].sum()), sqrt(float(np.dot(p, r*r)))


def boxes():
    for radius in RADII:
        length = 2*radius+1
        x = np.arange(-radius, radius+1)
        r = (np.abs(x[:,None])+np.abs(x[None,:])).ravel()
        one_d = diags((-np.ones(length-1), 2*np.ones(length), -np.ones(length-1)),
                      (-1, 0, 1), format="csr")
        ident = eye(length, format="csr")
        kinetic = kron(one_d,ident,format="csr")+kron(ident,one_d,format="csr")
        for centre in (False, True):
            v = -1/(1+r) if centre else np.zeros_like(r, dtype=float)
            classical = np.exp(-v)
            classical /= classical.sum()
            h = kinetic+diags(v, format="csr")
            e, psi = eigsh(h, k=1, which="SA", tol=1e-11,
                           v0=np.random.default_rng(122).normal(size=len(r)))
            assert np.linalg.norm(h@psi[:,0]-e[0]*psi[:,0]) < 1e-8
            if not centre:
                assert abs(e[0]-(4-4*np.cos(np.pi/(length+1)))) < 1e-9
            coherent = psi[:,0]**2
            print(f"R={radius:2d} centre={int(centre)} "
                  f"thermal={metrics(classical,r)} coherent={metrics(coherent,r)} "
                  f"E0={e[0]:+.10f}")


if __name__ == "__main__":
    even, odd = certificate(8, False), certificate(24, True)
    assert even < 0 and odd < 0
    print("Exact-sign Rayleigh quotients from finite supported trials")
    print("even, ground trial", float(even))
    print("odd, orthogonal trial", float(odd))
    boxes()
