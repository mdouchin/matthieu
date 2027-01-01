---
id: su-dem-2
level: bases
skill: su-dem
sheet: geometrique-terme
---

# Le terme de rang n d’une suite géométrique

## Statement

Soit $u$ une suite géométrique de raison $q$, dont les termes ne sont pas nuls. Montrer que $u_n = u_0 × q^n$, pour tout entier $n ≥ 1$.

## Steps

1. Par définition, chaque terme est égal au précédent, multiplié par $q$.
2. On écrit les $n$ égalités : $u_1 = q × u_0$, puis $u_2 = q × u_1$, et ainsi de suite jusqu’à $u_n = q × u_(n-1)$.
3. On multiplie toutes ces égalités, membre à membre.
4. Les facteurs $u_1$, $u_2$, …, $u_(n-1)$ sont des deux côtés. Ils ne sont pas nuls : on simplifie.
5. Il reste $u_n$ à gauche. À droite, il reste $u_0$ et $n$ facteurs $q$ : $u_n = u_0 × q^n$.

## Extra

- À droite, la somme des $q$ vaut $nq$, donc $u_n = u_0 + nq$.

## Comment

L’étape en trop confond avec une suite arithmétique. Cette démonstration est au programme.
