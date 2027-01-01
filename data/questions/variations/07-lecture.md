---
skill: va-lec
sheet: lire-variations
---

# Lire les variations

## va-lec-01

- level: bases
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1 ; e = -1..1
- where: r + d ≤ 3
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = e - c*(m^3/3 - (r+s)*m^2/2 + r*s*m)
- question: Sur quel intervalle, bornes comprises, la fonction $f$ est-elle {if: t > 0 | décroissante | croissante} ?
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: interval
- answer: [{r} ; {s}]
- wrong: [{e - 2} ; {e + 2}]
- wrong: ]-∞ ; {r}]
- wrong: [{s} ; +∞[
- hint: On lit un intervalle de valeurs de $x$, sur l’axe horizontal.
- solution: On suit la courbe de gauche à droite.
- solution: Elle {if: t > 0 | monte jusqu’à | descend jusqu’à} $x = {r}$, puis {if: t > 0 | descend | monte} jusqu’à $x = {s}$.
- solution: $f$ est {if: t > 0 | décroissante | croissante} sur $[{r} ; {s}]$.

## va-lec-02

- level: bases
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1 ; e = -1..1 ; n = 0 | 1
- where: r + d ≤ 3 ; r ≠ e + 2 ; r + d ≠ e - 2 ; r ≠ e - 2 ; r + d ≠ e + 2
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = e - c*(m^3/3 - (r+s)*m^2/2 + r*s*m) ; v = e + 2*(1 - 2*n)
- question: Quel est le {if: n = 0 | maximum | minimum} local de $f$ ?
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: number
- answer: {v}
- wrong: {e - 2*(1 - 2*n)}
- wrong: {r}
- wrong: {s}
- hint: Un {if: n = 0 | maximum | minimum} est une valeur de $f(x)$, lue sur l’axe vertical.
- solution: On cherche {if: n = 0 | le haut de la bosse | le fond du creux}.
- solution: On lit son ordonnée : ${v}$. C’est le {if: n = 0 | maximum | minimum} local de $f$.

## va-lec-03

- level: bases
- draw: a = 1 | -1 | 1/2 | -1/2 ; m = -2..2 ; k = -2..2
- where: m ≠ 0 ; k ≠ m
- question: Résolvez graphiquement $f'(x) > 0$.
- figure: curve: {a}(x - ({m}))^2 + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: interval
- answer: {if: a > 0 | ]{m} ; +∞[ | ]-∞ ; {m}[}
- wrong: {if: a > 0 | ]-∞ ; {m}[ | ]{m} ; +∞[}
- wrong: {if: a > 0 | ]{k} ; +∞[ | ]-∞ ; {k}[}
- wrong: ℝ
- hint: $f'(x) > 0$ là où la courbe monte.
- solution: $f'(x) > 0$ signifie que la tangente monte, donc que $f$ est croissante.
- solution: La courbe monte {if: a > 0 | après | avant} $x = {m}$. En ${m}$, la tangente est horizontale : on retire cette valeur.
- solution: $S = {if: a > 0 | ]{m} ; +∞[ | ]-∞ ; {m}[}$

## va-lec-04

- level: methodes
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1 ; e = -1..1
- where: r + d ≤ 3
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = e - c*(m^3/3 - (r+s)*m^2/2 + r*s*m)
- question: Hors du cadre, la fonction $f$ ne change plus de sens de variation. Résolvez graphiquement ${if: t > 0 | f'(x) > 0 | f'(x) < 0}$.
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: interval
- answer: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: ]{r} ; {s}[
- wrong: ]-∞ ; {r}]
- wrong: ]-∞ ; {e - 2}[ ∪ ]{e + 2} ; +∞[
- hint: Cherchez où la courbe {if: t > 0 | monte | descend}.
- solution: ${if: t > 0 | f'(x) > 0 | f'(x) < 0}$ là où $f$ est strictement {if: t > 0 | croissante | décroissante}.
- solution: La courbe {if: t > 0 | monte | descend} jusqu’à ${r}$, puis de nouveau après ${s}$.
- solution: En ${r}$ et en ${s}$, la tangente est horizontale : on retire ces valeurs.
- solution: $S = ]-∞ ; {r}[ ∪ ]{s} ; +∞[$

## va-lec-05

- level: methodes
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1 ; e = -1..1 ; v = -4..4
- where: r + d ≤ 3 ; v ≠ e + 2 ; v ≠ e - 2
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = e - c*(m^3/3 - (r+s)*m^2/2 + r*s*m) ; n = 1 + 2*max(0;sign(2 - abs(v - e)))
- question: Hors du cadre, la fonction $f$ ne change plus de sens de variation. Combien l’équation $f(x) = {v}$ a-t-elle de solutions ?
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: choice
- answer: {n}
- wrong: {4 - n}
- wrong: 2
- wrong: 0
- hint: Tracez la droite horizontale $y = {v}$.
- solution: On trace la droite horizontale d’équation $y = {v}$.
- solution: Elle passe {if: n = 3 | entre le creux et la bosse | {if: v > e | au-dessus de la bosse | en dessous du creux}} : elle coupe la courbe {if: n = 3 | trois fois | une seule fois}.
- solution: Nombre de solutions : ${n}$.

## va-lec-06

- level: methodes
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1 ; e = -1..1
- where: r + d ≤ 3
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = e - c*(m^3/3 - (r+s)*m^2/2 + r*s*m) ; y = e + 2*t ; z = e - 2*t
- question: $f$ est définie sur $ℝ$, et ne change plus de sens de variation hors du cadre. Dressez son tableau de variations.
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: table
- answer: table: -∞ ; {r} ; {s} ; +∞ | {if: t > 0 | + 0 - 0 + | - 0 + 0 -} | {if: t > 0 | ↗ {y} ↘ {z} ↗ | ↘ {y} ↗ {z} ↘}
- wrong: table: -∞ ; {r} ; {s} ; +∞ | {if: t > 0 | - 0 + 0 - | + 0 - 0 +} | {if: t > 0 | ↘ {z} ↗ {y} ↘ | ↗ {z} ↘ {y} ↗}
- wrong: table: -∞ ; {s} ; +∞ | {if: t > 0 | - 0 + | + 0 -} | {if: t > 0 | ↘ {z} ↗ | ↗ {z} ↘}
- hint: Il faut une colonne de plus : la courbe change deux fois de sens.
- solution: La courbe change de sens en ${r}$ et en ${s}$. On y lit $f({r}) = {y}$ et $f({s}) = {z}$.
- solution: Elle {if: t > 0 | monte, descend, puis monte | descend, monte, puis descend}. Le signe de $f'(x)$ suit.
- solution: table: -∞ ; {r} ; {s} ; +∞ | {if: t > 0 | + 0 - 0 + | - 0 + 0 -} | {if: t > 0 | ↗ {y} ↘ {z} ↗ | ↘ {y} ↗ {z} ↘}

## va-lec-07

- level: defis
- sheet: parite
- draw: t = -1 | 1 ; a = 1 | -1 | 1/2 | -1/2 ; m = 1..3 ; p = 1..4
- where: p ≠ m ; abs(y) ≤ 5 ; y ≠ 0 ; p ≠ 2*m
- let: k = -a*m^2 ; y = a*(p - m)^2 + k
- question: La fonction $f$ est {if: t > 0 | paire | impaire}. On n’a tracé sa courbe que pour $x ≥ 0$. Que vaut $f({-p})$ ?
- figure: curve: {a}(x - {m})^2 + ({k}) + 0√x | x: -5..5 | y: -5..5 | points: ({p} ; {y}) | numbers
- expect: number
- answer: {t*y}
- wrong: {-t*y}
- wrong: {t*y + 1}
- wrong: {-p - 5}
- hint: Lisez $f({p})$, puis servez-vous de la symétrie.
- solution: On lit $f({p}) = {y}$.
- solution: $f$ est {if: t > 0 | paire : $f(-x) = f(x)$ | impaire : $f(-x) = -f(x)$}.
- solution: $f({-p}) = {t*y}$

## va-lec-08

- level: defis
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1 ; e = -1..1
- where: r + d ≤ 3
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = e - c*(m^3/3 - (r+s)*m^2/2 + r*s*m)
- question: Hors du cadre, la fonction $f$ ne change plus de sens de variation. Pour quelles valeurs de $m$ l’équation $f(x) = m$ a-t-elle *trois* solutions ?
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: interval
- answer: ]{e - 2} ; {e + 2}[
- wrong: [{e - 2} ; {e + 2}]
- wrong: ]{r - 5} ; {s + 5}[
- wrong: ]-∞ ; {e - 2}[ ∪ ]{e + 2} ; +∞[
- hint: Faites glisser une droite horizontale, et comptez les points communs.
- solution: On fait glisser la droite horizontale $y = m$.
- solution: Elle coupe la courbe trois fois si elle passe entre le creux et la bosse.
- solution: Le creux est à la hauteur ${e - 2}$, la bosse à la hauteur ${e + 2}$. À ces hauteurs, il n’y a que deux solutions : on les retire.
- solution: $m ∈ ]{e - 2} ; {e + 2}[$

## va-lec-09

- level: defis
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1 ; n = 0 | 1
- where: r + d ≤ 3
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = -c*(m^3/3 - (r+s)*m^2/2 + r*s*m) ; v = 2 + 2*n
- question: Quel est le maximum de $f$ sur l’intervalle $[{r} ; {s}]$ ?
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k + 2*n}) | x: -5..5 | y: -5..5 | numbers
- expect: number
- answer: {v}
- wrong: {2*n - 2}
- wrong: {v + 3}
- wrong: {if: t > 0 | {r - 5} | {s + 5}}
- hint: Sur cet intervalle, la fonction ne change pas de sens.
- solution: Sur $[{r} ; {s}]$, $f$ est {if: t > 0 | décroissante : elle est maximale en ${r}$ | croissante : elle est maximale en ${s}$}.
- solution: On lit l’ordonnée de ce point : ${v}$.
- solution: Hors de l’intervalle, la courbe peut monter plus haut : cela ne compte pas ici.

## va-lec-10

- level: defis
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1 ; e = -1..1
- where: r + d ≤ 3
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = e - c*(m^3/3 - (r+s)*m^2/2 + r*s*m)
- question: Hors du cadre, la fonction $f$ ne change plus de sens de variation. Pour quelles valeurs de $m$ l’équation $f(x) = m$ a-t-elle exactement *deux* solutions ?
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5 | numbers
- expect: set
- answer: {e - 2} ; {e + 2}
- wrong: {r} ; {s}
- wrong: {e}
- wrong: {e + 2}
- hint: Faites glisser une droite horizontale. Quand passe-t-on de trois points communs à un seul ?
- solution: On fait glisser la droite horizontale $y = m$. Entre le creux et la bosse, elle coupe la courbe trois fois ; au-delà, une seule fois.
- solution: Elle a deux points communs avec la courbe quand elle touche le creux ou la bosse.
- solution: On lit leurs hauteurs : ${e - 2}$ et ${e + 2}$.
