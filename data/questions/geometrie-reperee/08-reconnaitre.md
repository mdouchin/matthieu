---
skill: gr-rec
sheet: gr-reconnaitre
---

# Centre et rayon

## gr-rec-01

- level: bases
- draw: a = -7..7
- where: a ≠ 0 ; abs(a) ≠ 1 ; abs(a) ≠ 2
- question: Quelle écriture est égale à $x^2 + {-2*a}x$ ?
- expect: choice
- answer: $(x - {a})^2 - {a^2}$
- wrong: $(x - {a})^2 + {a^2}$
- wrong: $(x - {2*a})^2 - {4*a^2}$
- wrong: $(x - {a})^2$
- hint: Prenez la moitié de ${-2*a}$.
- solution: $(x - {a})^2 = x^2 + {-2*a}x + {a^2}$
- solution: On soustrait ${a^2}$ : $x^2 + {-2*a}x = (x - {a})^2 - {a^2}$.

## gr-rec-02

- level: bases
- draw: a = -6..6 ; b = -6..6 ; t = -1 | 0 | 1 ; r = 2..6
- where: a ≠ 0 ; b ≠ 0
- question: Quel est l’ensemble des points tels que $(x - {a})^2 + (y - {b})^2 = {t*r^2}$ ?
- expect: choice
- answer: {if: t > 0 | le cercle de centre $({a} ; {b})$ et de rayon ${r}$ | {if: t = 0 | le point $({a} ; {b})$ | aucun point}}
- wrong: {if: t > 0 | le cercle de centre $({-a} ; {-b})$ et de rayon ${r}$ | le cercle de centre $({a} ; {b})$ et de rayon ${r}$}
- wrong: {if: t > 0 | le cercle de centre $({a} ; {b})$ et de rayon ${r^2}$ | {if: t = 0 | aucun point | le point $({a} ; {b})$}}
- hint: Une somme de deux carrés est positive ou nulle.
- solution: {if: t > 0 | $r^2 = {r^2}$ est positif : c’est un cercle, de rayon ${r}$. | {if: t = 0 | Une somme de deux carrés est nulle seulement si chaque carré est nul : $x = {a}$ et $y = {b}$. | Une somme de deux carrés n’est jamais négative : aucun point ne convient.}}

## gr-rec-03

- level: bases
- draw: a = -7..7 ; b = -7..7 ; c = -9..9
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b) ; c < a^2 + b^2 ; c ≠ 0
- question: Le cercle d’équation $x^2 + y^2 + {-2*a}x + {-2*b}y + {c} = 0$ a pour centre $Ω$. Quelles sont ses coordonnées ?
- expect: point
- answer: ({a} ; {b})
- wrong: ({-a} ; {-b})
- wrong: ({-2*a} ; {-2*b})
- wrong: ({2*a} ; {2*b})
- hint: Prenez la moitié de chaque nombre, et changez les signes.
- solution: $x^2 + {-2*a}x = (x - {a})^2 - {a^2}$
- solution: $y^2 + {-2*b}y = (y - {b})^2 - {b^2}$
- solution: Le centre est $Ω({a} ; {b})$.

## gr-rec-04

- level: methodes
- draw: a = -5..5 ; b = -5..5 ; r = 1..7
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b) ; a^2 + b^2 ≠ r^2
- question: Quel est le rayon du cercle d’équation $x^2 + y^2 + {-2*a}x + {-2*b}y + {a^2 + b^2 - r^2} = 0$ ?
- expect: number
- answer: {r}
- wrong: {r^2}
- wrong: {abs(a^2 + b^2 - r^2)}
- wrong: {a^2 + b^2}
- hint: Mettez $x$, puis $y$, sous forme canonique.
- solution: $(x - {a})^2 - {a^2} + (y - {b})^2 - {b^2} + ({a^2 + b^2 - r^2}) = 0$
- solution: $(x - {a})^2 + (y - {b})^2 = {r^2}$
- solution: Le rayon est $√{r^2} = {r}$.

## gr-rec-05

- level: methodes
- draw: a = -5..5 ; b = -5..5 ; k = -9 | -4 | 0 | 4 | 9 | 16
- where: a ≠ 0 ; b ≠ 0 ; a^2 + b^2 ≠ k
- question: Quel est l’ensemble des points tels que $x^2 + y^2 + {-2*a}x + {-2*b}y + {a^2 + b^2 - k} = 0$ ?
- expect: choice
- answer: {if: k > 0 | un cercle | {if: k = 0 | un seul point | aucun point}}
- wrong: {if: k > 0 | un seul point | un cercle}
- wrong: {if: k < 0 | un seul point | aucun point}
- hint: Arrivez à $(x - a)^2 + (y - b)^2 = k$, puis regardez le signe de $k$.
- solution: $(x - {a})^2 - {a^2} + (y - {b})^2 - {b^2} + ({a^2 + b^2 - k}) = 0$
- solution: $(x - {a})^2 + (y - {b})^2 = {k}$
- solution: {if: k > 0 | Le nombre de droite est positif : c’est un cercle. | {if: k = 0 | Le nombre de droite est nul : c’est le point $({a} ; {b})$. | Le nombre de droite est négatif : aucun point.}}

## gr-rec-06

- level: methodes
- draw: a = -6..6 ; b = -6..6 ; c = -9..9
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b) ; a^2 + b^2 - c > 1 ; isSquare(a^2 + b^2 - c) = 0 ; c ≠ 0
- question: Quel est le rayon du cercle d’équation $x^2 + y^2 + {-2*a}x + {-2*b}y + {c} = 0$ ? Donnez la valeur exacte.
- expect: number
- answer: {root: a^2 + b^2 - c}
- wrong: {a^2 + b^2 - c}
- wrong: {root: a^2 + b^2}
- wrong: {root: 4*a^2 + 4*b^2}
- hint: Mettez $x$, puis $y$, sous forme canonique.
- solution: $(x - {a})^2 - {a^2} + (y - {b})^2 - {b^2} + ({c}) = 0$
- solution: $(x - {a})^2 + (y - {b})^2 = {a^2 + b^2 - c}$
- solution: $r^2 = {a^2 + b^2 - c}$, donc $r = {root: a^2 + b^2 - c}$.

## gr-rec-07

- level: defis
- draw: a = -5..5 ; b = -5..5 ; r = 2..6
- where: a ≠ 0 ; b ≠ 0
- question: Pour quelle valeur de $c$ l’équation $x^2 + y^2 + {-2*a}x + {-2*b}y + c = 0$ est-elle celle d’un cercle de rayon ${r}$ ?
- expect: number
- answer: {a^2 + b^2 - r^2}
- wrong: {r^2 - a^2 - b^2}
- wrong: {a^2 + b^2 + r^2}
- wrong: {r^2}
- hint: Écrivez $r^2$ en fonction de $c$.
- solution: $(x - {a})^2 + (y - {b})^2 = {a^2 + b^2} - c$
- solution: On veut ${a^2 + b^2} - c = {r}^2 = {r^2}$.
- solution: $c = {a^2 + b^2} - {r^2} = {a^2 + b^2 - r^2}$

## gr-rec-08

- level: defis
- draw: a = -5..5 ; b = -5..5 ; r = 1..6 ; k = 2 | 3 | 4
- where: a ≠ 0 ; b ≠ 0 ; a^2 + b^2 ≠ r^2 ; k*(a^2 + b^2 - r^2) < 90 ; abs(a) ≠ abs(b)
- question: Quel est le rayon du cercle d’équation ${k}x^2 + {k}y^2 + {-2*a*k}x + {-2*b*k}y + {k*(a^2 + b^2 - r^2)} = 0$ ?
- expect: number
- answer: {r}
- wrong: {k*r}
- wrong: {r^2}
- wrong: {k*r^2}
- hint: Divisez d’abord toute l’équation par ${k}$.
- solution: On divise par ${k}$ : $x^2 + y^2 + {-2*a}x + {-2*b}y + {a^2 + b^2 - r^2} = 0$.
- solution: $(x - {a})^2 - {a^2} + (y - {b})^2 - {b^2} + ({a^2 + b^2 - r^2}) = 0$
- solution: $(x - {a})^2 + (y - {b})^2 = {r^2}$, donc $r = {r}$.

## gr-rec-09

- level: defis
- draw: h = 1..6 ; b = 1..6
- where: h ≠ b
- let: c = h^2 + b^2
- question: Pour quelles valeurs de $m$ l’équation $x^2 + y^2 - 2mx + {-2*b}y + {c} = 0$ donne-t-elle un seul point ?
- expect: set
- answer: {-h} ; {h}
- wrong: {h}
- wrong: {h^2}
- wrong: {-b} ; {b}
- hint: $x^2 - 2mx = (x - m)^2 - m^2$.
- solution: $(x - m)^2 - m^2 + (y - {b})^2 - {b^2} + {c} = 0$
- solution: $(x - m)^2 + (y - {b})^2 = m^2 - {c - b^2}$
- solution: C’est un seul point quand $m^2 - {h^2} = 0$.
- solution: $m = {-h}$ ou $m = {h}$
