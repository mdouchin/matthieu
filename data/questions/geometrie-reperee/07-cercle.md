---
skill: gr-cer
sheet: gr-cercle
---

# Équation d’un cercle

## gr-cer-01

- level: bases
- draw: a = -7..7 ; b = -7..7 ; r = 2..9
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b)
- question: Donnez une équation du cercle de centre $Ω({a} ; {b})$ et de rayon ${r}$.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {r^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {r}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {r^2}
- wrong: (x - {b})^2 + (y - {a})^2 = {r^2}
- hint: $(x - a)^2 + (y - b)^2 = r^2$.
- solution: On remplace $a$ par ${a}$, $b$ par ${b}$ et $r$ par ${r}$.
- solution: $(x - {a})^2 + (y - {b})^2 = {r^2}$

## gr-cer-02

- level: bases
- draw: a = -7..7 ; b = -7..7 ; r = 2..9
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b)
- question: Quel est le centre du cercle d’équation $(x - {a})^2 + (y - {b})^2 = {r^2}$ ?
- expect: point
- answer: ({a} ; {b})
- wrong: ({-a} ; {-b})
- wrong: ({b} ; {a})
- wrong: ({a} ; {-b})
- hint: L’équation est $(x - a)^2 + (y - b)^2 = r^2$ : regardez les signes.
- solution: $(x - a)^2 + (y - b)^2 = r^2$ : le centre est $(a ; b)$.
- solution: Ici, le centre est $({a} ; {b})$.

## gr-cer-03

- level: bases
- draw: a = -7..7 ; b = -7..7 ; r = 2..9 ; k = 2..30 ; t = 0 | 1
- where: a ≠ 0 ; b ≠ 0 ; isSquare(k) = 0
- question: Quel est le rayon du cercle d’équation $(x - {a})^2 + (y - {b})^2 = {if: t = 0 | {r^2} | {k}}$ ? Donnez la valeur exacte.
- expect: number
- answer: {if: t = 0 | {r} | {root: k}}
- wrong: {if: t = 0 | {r^2} | {k}}
- wrong: {if: t = 0 | {r^2/2} | {k/2}}
- wrong: {if: t = 0 | {2*r} | {k^2}}
- hint: Le nombre de droite est $r^2$.
- solution: {if: t = 0 | $r^2 = {r^2}$, donc $r = {r}$. | $r^2 = {k}$, donc $r = {root: k}$.}

## gr-cer-04

- level: methodes
- draw: a = -4..4 ; b = -4..4 ; p = -5..5 ; q = -5..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; a + p ≠ 0 ; b + q ≠ 0
- question: Donnez une équation du cercle de centre $Ω({a} ; {b})$ qui passe par $A({a + p} ; {b + q})$.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {p^2 + q^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {(p^2 + q^2)^2}
- wrong: (x - {a + p})^2 + (y - {b + q})^2 = {p^2 + q^2}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {p^2 + q^2}
- hint: $r^2 = ΩA^2$.
- solution: Le rayon est $ΩA$, avec $vec(ΩA)({p} ; {q})$.
- solution: $r^2 = ({p})^2 + ({q})^2 = {p^2 + q^2}$
- solution: $(x - {a})^2 + (y - {b})^2 = {p^2 + q^2}$

## gr-cer-05

- level: methodes
- draw: a = -4..4 ; b = -4..4 ; p = -4..4 ; q = -4..4 ; t = -1 | 0 | 1
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; p^2 + q^2 > 4 ; a + p ≠ 0 ; b + q ≠ 0
- let: k = p^2 + q^2 - 2*t
- question: Où se trouve le point $A({a + p} ; {b + q})$ par rapport au cercle d’équation $(x - {a})^2 + (y - {b})^2 = {k}$ ?
- expect: choice
- answer: {if: t = 0 | sur le cercle | {if: t > 0 | à l’extérieur | à l’intérieur}}
- wrong: {if: t = 0 | à l’intérieur | sur le cercle}
- wrong: {if: t > 0 | à l’intérieur | à l’extérieur}
- hint: Calculez le membre de gauche avec les coordonnées de $A$.
- solution: $({a + p} - ({a}))^2 + ({b + q} - ({b}))^2 = {p^2} + {q^2} = {p^2 + q^2}$
- solution: On compare avec $r^2 = {k}$. {if: t = 0 | C’est égal : $A$ est sur le cercle. | {if: t > 0 | C’est plus grand : $A$ est à l’extérieur. | C’est plus petit : $A$ est à l’intérieur.}}

## gr-cer-06

- level: methodes
- draw: a = -5..5 ; b = -5..5 ; h = 1..6
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ h
- question: Le cercle d’équation $(x - {a})^2 + (y - {b})^2 = {h^2 + b^2}$ coupe l’axe des abscisses en deux points. Quelles sont leurs abscisses ?
- expect: set
- answer: {a - h} ; {a + h}
- wrong: {-a - h} ; {-a + h}
- wrong: {-h} ; {h}
- wrong: {a + h}
- hint: Sur l’axe des abscisses, $y = 0$.
- solution: Avec $y = 0$ : $(x - {a})^2 + {b^2} = {h^2 + b^2}$
- solution: $(x - {a})^2 = {h^2}$
- solution: $x - {a} = {-h}$ ou $x - {a} = {h}$
- solution: $x = {a - h}$ ou $x = {a + h}$

## gr-cer-07

- level: defis
- draw: a = -5..5 ; b = -6..6 ; t = 0 | 1
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b)
- question: Un cercle de centre $Ω({a} ; {b})$ touche l’axe des {if: t = 0 | abscisses | ordonnées} en un seul point. Donnez son équation.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {if: t = 0 | {b^2} | {a^2}}
- wrong: (x - {a})^2 + (y - {b})^2 = {if: t = 0 | {a^2} | {b^2}}
- wrong: (x - {a})^2 + (y - {b})^2 = {a^2 + b^2}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {if: t = 0 | {b^2} | {a^2}}
- hint: Le rayon est la distance du centre à cet axe.
- solution: Le rayon est la distance de $Ω$ à l’axe des {if: t = 0 | abscisses : ${abs(b)}$ | ordonnées : ${abs(a)}$}.
- solution: $(x - {a})^2 + (y - {b})^2 = {if: t = 0 | {b^2} | {a^2}}$

## gr-cer-08

- level: defis
- draw: a = -5..5 ; b = -5..5 ; p = 1..5 ; q = 1..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ q ; b + q ≠ 0 ; a + p ≠ 0 ; b ≠ q
- question: Le point $A({a + p} ; m)$ est sur le cercle d’équation $(x - {a})^2 + (y - {b})^2 = {p^2 + q^2}$. Quelles sont les valeurs possibles de $m$ ?
- expect: set
- answer: {b - q} ; {b + q}
- wrong: {b + q}
- wrong: {-q} ; {q}
- wrong: {-b - q} ; {-b + q}
- hint: Remplacez $x$ et $y$, puis isolez $(m - {b})^2$.
- solution: $({a + p} - ({a}))^2 + (m - {b})^2 = {p^2 + q^2}$
- solution: $(m - {b})^2 = {p^2 + q^2} - {p^2} = {q^2}$
- solution: $m - {b} = {-q}$ ou $m - {b} = {q}$
- solution: $m = {b - q}$ ou $m = {b + q}$

## gr-cer-09

- level: defis
- draw: k = -4..4 ; p = 1..4 ; q = 1..4
- where: k ≠ 0 ; p ≠ q ; k + p ≠ 0 ; k - q ≠ 0 ; k + q ≠ 0
- question: Un cercle passe par $A({k + p} ; {q})$ et $B({k + q} ; {p})$. Son centre $Ω(x ; 0)$ est sur l’axe des abscisses. Donnez son équation.
- expect: equation
- answer: (x - {k})^2 + y^2 = {p^2 + q^2}
- wrong: (x - {-k})^2 + y^2 = {p^2 + q^2}
- wrong: x^2 + (y - {k})^2 = {p^2 + q^2}
- wrong: (x - {k})^2 + y^2 = {p + q}
- hint: Écrivez que $ΩA^2 = ΩB^2$ pour trouver $x$.
- solution: $ΩA^2 = ΩB^2$ s’écrit $({k + p} - x)^2 + {q^2} = ({k + q} - x)^2 + {p^2}$.
- solution: On développe : ${(k + p)^2 + q^2} - {2*(k + p)}x + x^2 = {(k + q)^2 + p^2} - {2*(k + q)}x + x^2$.
- solution: ${2*(q - p)}x = {2*k*(q - p)}$, donc $x = {k}$.
- solution: $r^2 = ({k + p} - ({k}))^2 + {q}^2 = {p^2 + q^2}$
- solution: $(x - {k})^2 + y^2 = {p^2 + q^2}$
