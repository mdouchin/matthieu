---
id: tr-dem-6
level: defis
skill: tr-dem
sheet: fonctions-cos-sin
---

# Le sinus est plus petit que l’angle

## Statement

Montrer que $sin(x) ≤ x$ pour tout réel $x ≥ 0$.

## Steps

1. On commence par $0 ≤ x ≤ π/2$. Soit $M$ le point associé à $x$, et $N$ son symétrique par rapport à l’axe horizontal.
2. $M$ et $N$ ont la même abscisse, et pour ordonnées $sin(x)$ et $-sin(x)$ : $MN = 2sin(x)$.
3. L’arc qui va de $N$ à $M$ en passant par $I$ mesure $x + x = 2x$.
4. Le segment est le plus court chemin entre deux points : $2sin(x) ≤ 2x$.
5. Donc $sin(x) ≤ x$ sur $[0 ; π/2]$.
6. Il reste le cas $x > π/2$. Alors $x > 1$, car $π/2 ≈ 1,57$.
7. Comme $sin(x) ≤ 1$, on a encore $sin(x) ≤ x$ : c’est vrai pour tout $x ≥ 0$.

## Extra

- Le sinus est croissant sur $[0 ; +∞[$, donc $sin(x) ≤ x$.

## Comment

On compare une corde et son arc. C’est aussi pour cela que le périmètre d’un polygone dessiné dans un cercle est plus petit que celui du cercle.
