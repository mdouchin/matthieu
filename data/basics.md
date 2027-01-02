---
id: bases
---

# À savoir avant de commencer

## Nombres

Les carrés à savoir par cœur :

grid: $n$ ; 1 ; 2 ; 3 ; 4 ; 5 | $n^2$ ; 1 ; 4 ; 9 ; 16 ; 25

grid: $n$ ; 6 ; 7 ; 8 ; 9 ; 10 | $n^2$ ; 36 ; 49 ; 64 ; 81 ; 100

grid: $n$ ; 11 ; 12 ; 13 ; 14 ; 15 | $n^2$ ; 121 ; 144 ; 169 ; 196 ; 225

Les premiers cubes :

grid: $n$ ; 1 ; 2 ; 3 ; 4 ; 5 | $n^3$ ; 1 ; 8 ; 27 ; 64 ; 125

Un *nombre premier* a exactement deux diviseurs : 1 et lui-même. Jusqu’à 50, ce sont :

2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43 et 47.

Un nombre entier est divisible…

- par 2 s’il finit par 0, 2, 4, 6 ou 8 ;
- par 5 s’il finit par 0 ou 5 ;
- par 3 si la somme de ses chiffres est divisible par 3 : pour 84, $8 + 4 = 12$ ;
- par 9 si la somme de ses chiffres est divisible par 9 : pour 126, $1 + 2 + 6 = 9$.

## Puissances

| Cas | Exemple |
|---|---|
| $a^1 = a$ | $7^1 = 7$ |
| $a^0 = 1$, si $a ≠ 0$ | $7^0 = 1$ |
| $a^(-1) = 1/a$, si $a ≠ 0$ | $7^(-1) = 1/7$ |
| $a^(-n) = 1/a^n$ | $2^(-3) = 1/8$ |
| $a^m × a^n = a^(m + n)$ | $2^3 × 2^4 = 2^7$ |
| $a^m/a^n = a^(m - n)$ | $2^5/2^3 = 2^2$ |
| $(a^m)^n = a^(mn)$ | $(2^3)^2 = 2^6$ |
| $(ab)^n = a^n b^n$ | $(2x)^3 = 8x^3$ |

Pourquoi $a^0 = 1$ ? Quand l’exposant baisse de 1, on divise par $a$ : $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, donc $2^0 = 1$.

- $10^3 = 1000$ : trois zéros. $10^(-3) = 0,001$ : trois chiffres après la virgule.
- Un nombre négatif a un carré positif : $(-1)^2 = 1$. Son cube est négatif : $(-1)^3 = -1$.

## Fractions et racines

| Calcul | Exemple |
|---|---|
| Même dénominateur pour ajouter | $1/2 + 1/3 = 3/6 + 2/6 = 5/6$ |
| Haut par haut, bas par bas | $2/3 × 5/7 = 10/21$ |
| Diviser, c’est multiplier par l’inverse | $4/(2/3) = 4 × 3/2 = 6$ |
| Un entier est une fraction | $4 = 4/1$ |
| On simplifie par un facteur commun | $12/18 = 2/3$ |

La racine de 49 est le nombre *positif* dont le carré est 49 : $√49 = 7$. Une racine carrée n’est jamais négative.

- Pour $a ≥ 0$ et $b ≥ 0$ : $√a × √b = √(ab)$. Par exemple, $√12 = √4 × √3 = 2√3$.
- $(√a)^2 = a$ si $a ≥ 0$.
- À reconnaître : $√2 ≈ 1,41$, $√3 ≈ 1,73$ et $π ≈ 3,14$.

## Proportionnalité

Deux grandeurs sont *proportionnelles* si l’on passe de l’une à l’autre en multipliant toujours par le même nombre.

grid: Stylos ; 3 ; 5 | Prix (€) ; 6 ; $x$

Le *produit en croix* donne le nombre qui manque : $3 × x = 5 × 6$, donc $x = (5 × 6)/3 = 10$.

- Dans une égalité de fractions, $a/b = c/d$ équivaut à $a × d = b × c$.
- Prendre 15 % d’un nombre, c’est le multiplier par $15/100 = 0,15$.
- Part en pourcentage : $(partie)/(total) × 100$.
- Vitesse : $v = d/t$, donc $d = v × t$ et $t = d/v$.

## Aires et périmètres

plan: 12 3.5 | shape: 0,0.5 2.5,0.5 2.5,3 0,3 | label: 1.25,3 s c | shape: 4,1 7.5,1 7.5,3 4,3 | label: 5.75,3 s L | label: 7.5,2 e l | shape: 9,3 12,3 10,0.5 | dash: 10,0.5 10,3 | label: 10,2 e h | label: 10.5,3 s b

| Figure | Aire | Périmètre |
|---|---|---|
| Carré | $c^2$ | $4c$ |
| Rectangle | $L × l$ | $2(L + l)$ |
| Triangle | $(b × h)/2$ | somme des trois côtés |
| Disque | $πr^2$ | $2πr$ |

plan: 9 3 | round: 1.5,1.5 1.5 | line: 1.5,1.5 3,1.5 | point: 1.5,1.5 w O | label: 2.25,1.5 n r | shape: 5,0.5 7.8,0.5 9,2.5 6.2,2.5 | dash: 6.2,0.5 6.2,2.5 | label: 6.2,1.5 e h | label: 7.6,2.5 s b

L’aire d’un parallélogramme est $b × h$. La hauteur $h$ est toujours *perpendiculaire* au côté $b$.

## Triangles et angles

- La somme des angles d’un triangle est 180°.
- Triangle équilatéral : trois angles de 60°. Triangle rectangle isocèle : 90°, 45° et 45°.

plan: 9.2 4.5 | shape: 0.5,4 7.5,4 7.5,0.5 | right: 7.5,4 0.5,4 7.5,0.5 | angle: 0.5,4 7.5,4 7.5,0.5 x | label: 4,4 s adjacent | label: 8.45,2.25 c opposé | label: 3.7,2 nw hypoténuse

Dans un triangle *rectangle* :

- Théorème de Pythagore : le carré de l’hypoténuse est la somme des carrés des deux autres côtés. Avec 3 et 4 : $3^2 + 4^2 = 25 = 5^2$.
- $cos(x)$ : adjacent sur hypoténuse. $sin(x)$ : opposé sur hypoténuse. Tangente : opposé sur adjacent.

plan: 8 4.5 | shape: 4,0.5 0.5,4 7.5,4 | line: 2.25,2.25 5.75,2.25 | label: 4,0.5 n A | label: 2.25,2.25 w M | label: 5.75,2.25 e N | label: 0.5,4 w B | label: 7.5,4 e C

Théorème de Thalès : si $(MN)$ est parallèle à $(BC)$, alors $(AM)/(AB) = (AN)/(AC) = (MN)/(BC)$.

## Volumes et unités

| Solide | Volume |
|---|---|
| Cube d’arête $c$ | $c^3$ |
| Pavé droit | $L × l × h$ |
| Prisme, cylindre | $B × h$ |
| Pyramide, cône | $(B × h)/3$ |
| Boule de rayon $r$ | $4/3 πr^3$ |

$B$ est l’aire de la base, et $h$ la hauteur.

- 1 h = 60 min = 3600 s. Une demi-heure s’écrit 0,5 h, et non 0,30 h.
- 1 m = 100 cm, mais 1 m² = 10 000 cm², et 1 m³ = 1 000 000 cm³.
- 1 L = 1 dm³, et 1 m³ = 1000 L.
- Des km/h aux m/s, on divise par 3,6 : 36 km/h, c’est 10 m/s.

## Les pièges

| On croit | En fait |
|---|---|
| $-3^2 = 9$ | $-3^2 = -9$, mais $(-3)^2 = 9$ |
| $(2x)^2 = 2x^2$ | $(2x)^2 = 4x^2$ |
| $√(9 + 16) = 3 + 4$ | $√(9 + 16) = √25 = 5$ |
| $(a + b)^2 = a^2 + b^2$ | il manque $2ab$ : $(1 + 2)^2 = 9$, et $1^2 + 2^2 = 5$ |
| $7^0 = 0$ | $7^0 = 1$ |
| $1/2 + 1/3 = 2/5$ | $1/2 + 1/3 = 5/6$ |
| $1/3 = 0,33$ | $1/3 ≈ 0,33$ : les 3 ne s’arrêtent jamais |

- $0/5 = 0$, mais $5/0$ n’existe pas : on ne divise jamais par 0.
- 1 n’est pas un nombre premier, et 2 est le seul qui soit pair.
- Un carré peut être plus petit que le nombre : $0,5^2 = 0,25$.
- Plus 10 %, puis moins 10 % : on ne revient pas au départ. 100 devient 110, puis 99.
- Quand on multiplie une inégalité par un nombre négatif, elle change de sens : $2 < 3$, mais $-2 > -3$.
