---
id: ps-dem-2
level: methodes
skill: ps-dem
sheet: ps-cercle
---

# Le cercle de diamètre [AB]

## Statement

$A$ et $B$ sont deux points distincts. Montrer que l’ensemble des points $M$ tels que $vec(MA) • vec(MB) = 0$ est le cercle de diamètre $[AB]$.

## Steps

1. Soit $I$ le milieu de $[AB]$ : $vec(IB) = -vec(IA)$.
2. Relation de Chasles : $vec(MA) • vec(MB) = (vec(MI) + vec(IA)) • (vec(MI) + vec(IB)) = (vec(MI) + vec(IA)) • (vec(MI) - vec(IA))$.
3. Identité remarquable : $vec(MA) • vec(MB) = MI^2 - IA^2$.
4. Donc $vec(MA) • vec(MB) = 0$ équivaut à $MI^2 = IA^2$, c’est-à-dire à $MI = IA$.
5. C’est l’ensemble des points à la distance $IA$ de $I$ : le cercle de centre $I$ et de rayon $IA$, donc de diamètre $[AB]$.

## Extra

- Le triangle $MAB$ est isocèle en $M$, donc $MA = MB$.

## Comment

C’est une démonstration au programme. L’étape clé est de passer par le milieu $I$ : les termes du milieu s’éliminent.
