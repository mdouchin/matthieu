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
- solution: Résoudre $f(x) = 0$, c’est chercher les points de la courbe d’ordonnée 0.
- solution: Ce sont les points où la courbe coupe l’axe des abscisses.
- solution: On lit leurs abscisses : ${r}$ et ${s}$.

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
- solution: La parabole est tournée vers le {if: a > 0 | haut : son sommet est le point le plus bas | bas : son sommet est le point le plus haut}.
- solution: On lit les coordonnées du sommet : $({m} ; {k})$.
- solution: Le {if: a > 0 | minimum | maximum} est l’ordonnée du sommet : ${k}$. Il est atteint pour $x = {m}$.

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
- solution: On calcule l’image de 0 :
- solution: $f(0) = a × 0^2 + b × 0 + c = c$
- solution: $c$ est donc l’ordonnée du point où la courbe coupe l’axe vertical.
- solution: On lit $c = {c}$.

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
- solution: La parabole est tournée vers le {if: a > 0 | haut, donc $a > 0$ | bas, donc $a < 0$}.
- solution: {if: v < 0 | Elle coupe l’axe des abscisses en deux points : $f$ a deux racines. | {if: v = 0 | Elle touche l’axe des abscisses en un seul point : $f$ a une seule racine. | Elle ne coupe pas l’axe des abscisses : $f$ n’a pas de racine.}}
- solution: Donc ${if: v < 0 | Δ > 0 | {if: v = 0 | Δ = 0 | Δ < 0}}$.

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
- solution: La courbe coupe l’axe des abscisses en ${r}$ et en ${s}$.
- solution: On cherche les points strictement {if: n = 0 | au-dessus | en dessous} de cet axe.
- solution: Ils sont {if: v > 0 | à l’extérieur des racines | entre les racines}.
- solution: L’inégalité est stricte : on retire les racines.
- solution: $S = {if: v > 0 | ]-∞ ; {r}[ ∪ ]{s} ; +∞[ | ]{r} ; {s}[}$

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
- solution: On trace la droite horizontale d’équation $y = {v}$.
- solution: Elle coupe la courbe en deux points.
- solution: On lit leurs abscisses : ${r}$ et ${s}$.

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
- solution: $c = f(0)$ : la courbe coupe l’axe vertical {if: c > 0 | au-dessus | en dessous} de l’origine, donc ${if: c > 0 | c > 0 | c < 0}$.
- solution: La parabole est tournée vers le {if: a > 0 | haut, donc $a > 0$ | bas, donc $a < 0$}.
- solution: L’abscisse du sommet est {if: m > 0 | positive | négative}, donc $-b/(2a) {if: m > 0 | > | <} 0$.
- solution: $b$ est donc {if: b * a > 0 | du signe de $a$ | du signe contraire de $a$} : ${if: b > 0 | b > 0 | b < 0}$.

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
- solution: La parabole et la droite se coupent aux points d’abscisses ${r}$ et ${s}$.
- solution: On cherche où la parabole est {if: n = 0 | au-dessus | en dessous} de la droite.
- solution: C’est le cas {if: v > 0 | à l’extérieur de ces deux abscisses | entre ces deux abscisses}.
- solution: L’inégalité est large : on garde ${r}$ et ${s}$.
- solution: $S = {if: v > 0 | ]-∞ ; {r}] ∪ [{s} ; +∞[ | [{r} ; {s}]}$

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
- solution: Résoudre $f(x) = m$, c’est chercher les points communs à la courbe et à la droite horizontale $y = m$.
- solution: On lit le {if: a > 0 | minimum | maximum} de $f$ : ${k}$.
- solution: La droite ne rencontre pas la courbe si elle est strictement {if: a > 0 | en dessous | au-dessus} du sommet.
- solution: Il faut donc $m {if: a > 0 | < | >} {k}$, c’est-à-dire $m ∈ {if: a > 0 | ]-∞ ; {k}[ | ]{k} ; +∞[}$.
