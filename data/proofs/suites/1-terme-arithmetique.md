---
id: su-dem-1
level: bases
skill: su-dem
sheet: arithmetique-terme
---

# Le terme de rang n d’une suite arithmétique

## Statement

Soit $u$ une suite arithmétique de raison $r$. Montrer que $u_n = u_0 + nr$, pour tout entier $n ≥ 1$.

## Steps

1. Par définition, chaque terme est égal au précédent, augmenté de $r$.
2. On écrit les $n$ égalités : $u_1 = u_0 + r$, puis $u_2 = u_1 + r$, et ainsi de suite jusqu’à $u_n = u_(n-1) + r$.
3. On ajoute toutes ces égalités, membre à membre.
4. Les termes $u_1$, $u_2$, …, $u_(n-1)$ sont des deux côtés : ils s’éliminent.
5. Il reste $u_n$ à gauche. À droite, il reste $u_0$ et $n$ fois $r$ : $u_n = u_0 + nr$.

## Extra

- On multiplie toutes ces égalités, membre à membre.

## Comment

L’étape en trop sert pour les suites géométriques. Cette démonstration est au programme.
