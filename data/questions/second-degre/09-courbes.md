---
skill: sd-cou
sheet: parabole
---

# Lire une courbe

## sd-cou-01

- level: bases
- draw: a = 1 | -1 ; m = -2..2 ; d = 1 | 2
- where: m ≠ 0
- let: k = -a*d^2 ; r = m - d ; s = m + d
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5 | numbers
- question: Lisez sur la courbe les solutions de $f(x) = 0$.
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {m} ; {k}
- wrong: {k}
- hint: Où la courbe coupe-t-elle l’axe horizontal ?
- solution: La courbe coupe l’axe des abscisses en ${r}$ et en ${s}$ : ce sont les racines de $f$.

## sd-cou-02

- level: bases
- draw: a = 1 | -1 | 1/2 | -1/2 ; m = -3..3 ; k = -3..3
- where: m ≠ 0 ; k ≠ 0 ; m ≠ k ; a * k < 3
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5 | numbers
- question: Quel est le {if: a > 0 | minimum | maximum} de $f$ ?
- expect: number
- answer: {k}
- wrong: {m}
- wrong: {-k}
- wrong: {-m}
- hint: C’est une valeur de $f(x)$ : elle se lit sur l’axe vertical.
- solution: Le sommet a pour coordonnées $({m} ; {k})$. Le {if: a > 0 | minimum | maximum} est ${k}$, atteint pour $x = {m}$.

## sd-cou-03

- level: bases
- draw: a = 1 | -1 ; m = -2 | -1 | 1 | 2 ; k = -4..4
- where: k ≠ 0 ; abs(a*m^2 + k) ≤ 4 ; a*m^2 + k ≠ 0
- let: c = a*m^2 + k
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5 | numbers
- question: On sait que $f(x) = ax^2 + bx + c$. Lisez la valeur de $c$ sur la courbe.
- expect: number
- answer: {c}
- wrong: {k}
- wrong: {m}
- wrong: {-c}
- hint: $f(0) = c$.
- solution: $c = f(0)$ : c’est l’ordonnée du point où la courbe coupe l’axe vertical, soit ${c}$.

## sd-cou-04

- level: methodes
- draw: a = 1 | -1 ; m = -2..2 ; k = -3..3
- let: v = a*k
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5
- question: La courbe représente $f(x) = ax^2 + bx + c$. Que peut-on dire de $a$ et du discriminant $Δ$ ?
- expect: choice
- answer: ${if: a > 0 | a > 0 | a < 0}$ et ${if: v < 0 | Δ > 0 | {if: v = 0 | Δ = 0 | Δ < 0}}$
- wrong: ${if: a > 0 | a < 0 | a > 0}$ et ${if: v < 0 | Δ > 0 | {if: v = 0 | Δ = 0 | Δ < 0}}$
- wrong: ${if: a > 0 | a > 0 | a < 0}$ et ${if: v < 0 | Δ < 0 | {if: v = 0 | Δ > 0 | Δ > 0}}$
- wrong: ${if: a > 0 | a < 0 | a > 0}$ et ${if: v < 0 | Δ < 0 | {if: v = 0 | Δ > 0 | Δ > 0}}$
- hint: $a$ donne le sens de la parabole, $Δ$ le nombre de points sur l’axe horizontal.
- solution: La parabole est tournée vers le {if: a > 0 | haut : $a > 0$ | bas : $a < 0$}. Elle {if: v < 0 | coupe l’axe des abscisses en deux points : $Δ > 0$ | {if: v = 0 | touche l’axe des abscisses en un seul point : $Δ = 0$ | ne coupe pas l’axe des abscisses : $Δ < 0$}}.

## sd-cou-05

- level: methodes
- draw: a = 1 | -1 ; m = -2..2 ; d = 1 | 2 ; n = 0 | 1
- where: m ≠ 0
- let: k = -a*d^2 ; r = m - d ; s = m + d ; v = a*(1-2*n)
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5 | numbers
- question: Résolvez graphiquement $f(x) {if: n = 0 | > | <} 0$.
- expect: interval
- answer: {if: v > 0 | ]-∞ ; {r}[ ∪ ]{s} ; +∞[ | ]{r} ; {s}[}
- wrong: {if: v > 0 | ]{r} ; {s}[ | ]-∞ ; {r}[ ∪ ]{s} ; +∞[}
- wrong: {if: v > 0 | ]-∞ ; {r}] ∪ [{s} ; +∞[ | [{r} ; {s}]}
- wrong: {if: v > 0 | ]{s} ; +∞[ | ]-∞ ; {s}[}
- hint: Repérez les points de la courbe qui sont strictement {if: n = 0 | au-dessus | en dessous} de l’axe horizontal.
- solution: La courbe est strictement {if: n = 0 | au-dessus | en dessous} de l’axe des abscisses {if: v > 0 | à l’extérieur des racines ${r}$ et ${s}$ | entre les racines ${r}$ et ${s}$}, qui sont exclues.

## sd-cou-06

- level: methodes
- draw: a = 1 | -1 ; m = -2..2 ; d = 1 | 2 ; v = -3..3
- where: m ≠ 0 ; v ≠ 0 ; abs(v - a*d^2) ≤ 4
- let: k = v - a*d^2 ; r = m - d ; s = m + d
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5 | numbers
- question: Résolvez graphiquement $f(x) = {v}$.
- expect: set
- answer: {r} ; {s}
- wrong: {v}
- wrong: {-s} ; {-r}
- wrong: {m}
- hint: Tracez en pensée la droite horizontale d’équation $y = {v}$.
- solution: Les points de la courbe d’ordonnée ${v}$ ont pour abscisses ${r}$ et ${s}$.

## sd-cou-07

- level: defis
- draw: a = 1 | -1 ; m = -2 | -1 | 1 | 2 ; k = -3..3
- where: abs(a*m^2 + k) ≤ 4 ; a*m^2 + k ≠ 0
- let: b = -2*a*m ; c = a*m^2 + k
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5
- question: La courbe représente $f(x) = ax^2 + bx + c$. Quel est le signe de $b$ et celui de $c$ ?
- expect: choice
- answer: ${if: b > 0 | b > 0 | b < 0}$ et ${if: c > 0 | c > 0 | c < 0}$
- wrong: ${if: b > 0 | b < 0 | b > 0}$ et ${if: c > 0 | c > 0 | c < 0}$
- wrong: ${if: b > 0 | b > 0 | b < 0}$ et ${if: c > 0 | c < 0 | c > 0}$
- wrong: ${if: b > 0 | b < 0 | b > 0}$ et ${if: c > 0 | c < 0 | c > 0}$
- hint: $c = f(0)$, et l’abscisse du sommet est $-b/(2a)$.
- solution: $c = f(0)$ est {if: c > 0 | positif | négatif}. La parabole est tournée vers le {if: a > 0 | haut, donc $a > 0$ | bas, donc $a < 0$}. Son sommet a une abscisse {if: m > 0 | positive | négative} : $-b/(2a) {if: m > 0 | > | <} 0$, donc ${if: b > 0 | b > 0 | b < 0}$.

## sd-cou-08

- level: defis
- draw: a = 1 | -1 ; r = -3..1 ; w = 2 | 3 ; p = 1 | -1 ; q = -2..2 ; n = 0 | 1
- where: abs(p*r + q) ≤ 4 ; abs(p*(r+w) + q) ≤ 4 ; r + w ≤ 4
- let: s = r + w ; v = a*(1-2*n)
- figure: curve: {a}(x - {r})(x - {s}) + ({p})x + {q} & {p}x + {q} | x: -5..5 | y: -6..6 | points: ({r} ; {p*r+q}) ({s} ; {p*s+q}) | numbers
- question: La parabole représente $f$, la droite représente $g$. Résolvez $f(x) {if: n = 0 | ≥ | ≤} g(x)$.
- expect: interval
- answer: {if: v > 0 | ]-∞ ; {r}] ∪ [{s} ; +∞[ | [{r} ; {s}]}
- wrong: {if: v > 0 | [{r} ; {s}] | ]-∞ ; {r}] ∪ [{s} ; +∞[}
- wrong: {if: v > 0 | ]-∞ ; {r}[ ∪ ]{s} ; +∞[ | ]{r} ; {s}[}
- wrong: {if: v > 0 | [{s} ; +∞[ | ]-∞ ; {s}]}
- hint: Où la parabole est-elle {if: n = 0 | au-dessus | en dessous} de la droite ?
- solution: Les courbes se coupent aux points d’abscisses ${r}$ et ${s}$. La parabole est {if: n = 0 | au-dessus | en dessous} de la droite {if: v > 0 | à l’extérieur de ces deux abscisses | entre ces deux abscisses}, qui sont comprises car l’inégalité est large.

## sd-cou-09

- level: defis
- draw: a = 1 | -1 ; m = -2..2 ; k = -2..2
- where: m ≠ 0
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5 | numbers
- question: Pour quelles valeurs du réel $m$ l’équation $f(x) = m$ n’a-t-elle *aucune* solution ?
- expect: interval
- answer: {if: a > 0 | ]-∞ ; {k}[ | ]{k} ; +∞[}
- wrong: {if: a > 0 | ]{k} ; +∞[ | ]-∞ ; {k}[}
- wrong: {if: a > 0 | ]-∞ ; {k}] | [{k} ; +∞[}
- wrong: ∅
- hint: Faites glisser une droite horizontale sur le graphique.
- solution: Le {if: a > 0 | minimum | maximum} de $f$ est ${k}$. Une droite horizontale strictement {if: a > 0 | en dessous | au-dessus} ne rencontre jamais la courbe.
