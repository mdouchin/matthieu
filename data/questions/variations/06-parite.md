---
skill: va-par
sheet: parite
---

# Fonctions paires, impaires

## va-par-01

- level: bases
- draw: n = 1..4 ; a = 2..7 ; b = 1..9
- question: La fonction $f(x) = {if: n = 1 | {a}x^2 + {b} | {if: n = 2 | {a}x^3 + {b}x | {if: n = 3 | x^4 - {b}x^2 | x^2 + {b}x}}}$ est-elle paire, impaire, ou ni l’une ni l’autre ?
- expect: choice
- answer: {if: n = 2 | impaire | {if: n = 4 | ni paire ni impaire | paire}}
- wrong: {if: n = 2 | paire | impaire}
- wrong: {if: n = 4 | paire | ni paire ni impaire}
- hint: Calculez $f(-x)$ et comparez avec $f(x)$.
- solution: On remplace $x$ par $-x$. Un exposant pair fait disparaître le signe, un exposant impair le garde :
- solution: $f(-x) = {if: n = 1 | {a}x^2 + {b} | {if: n = 2 | -{a}x^3 - {b}x | {if: n = 3 | x^4 - {b}x^2 | x^2 - {b}x}}}$
- solution: {if: n = 2 | $f(-x) = -f(x)$ : la fonction est impaire. | {if: n = 4 | Ce n’est ni $f(x)$ ni $-f(x)$ : la fonction n’est ni paire ni impaire. | $f(-x) = f(x)$ : la fonction est paire.}}

## va-par-02

- level: bases
- draw: a = 1..9 ; y = -9..9 ; t = -1 | 1
- where: y ≠ 0 ; abs(y) ≠ a
- question: $f$ est une fonction {if: t > 0 | paire | impaire}, et $f({a}) = {y}$. Que vaut $f({-a})$ ?
- expect: number
- answer: {t*y}
- wrong: {-t*y}
- wrong: {-a}
- wrong: 0
- solution: $f$ est {if: t > 0 | paire : $f(-x) = f(x)$ | impaire : $f(-x) = -f(x)$}.
- solution: $f({-a}) = {if: t > 0 | f({a}) = {y} | -f({a}) = {-y}}$

## va-par-03

- level: bases
- draw: a = 1..5 ; y = -5..5 ; t = -1 | 1
- where: y ≠ 0 ; abs(y) ≠ a
- question: La courbe d’une fonction {if: t > 0 | paire | impaire} passe par le point $({a} ; {y})$. Par quel autre point passe-t-elle forcément ?
- expect: choice
- answer: $({-a} ; {t*y})$
- wrong: $({-a} ; {-t*y})$
- wrong: $({a} ; {-y})$
- wrong: $({y} ; {a})$
- solution: La courbe d’une fonction {if: t > 0 | paire est symétrique par rapport à l’axe vertical | impaire est symétrique par rapport à l’origine}.
- solution: L’abscisse ${a}$ devient ${-a}$, et l’ordonnée {if: t > 0 | ne change pas | change de signe}.
- solution: La courbe passe par $({-a} ; {t*y})$.

## va-par-04

- level: methodes
- draw: a = 1..5 ; b = -6..6 ; c = -7..7
- where: b ≠ 0 ; c ≠ 0
- question: Soit $f(x) = {a}x^3 + {b}x^2 + {c}x$. Donnez la forme réduite de $f(-x)$.
- expect: function
- answer: -{a}x^3 + {b}x^2 + {-c}x
- wrong: -{a}x^3 + {-b}x^2 + {-c}x
- wrong: {a}x^3 + {b}x^2 + {c}x
- wrong: {a}x^3 + {-b}x^2 + {c}x
- hint: $(-x)^2 = x^2$ et $(-x)^3 = -x^3$.
- solution: On remplace $x$ par $-x$, entre parenthèses :
- solution: $f(-x) = {a}(-x)^3 + ({b})(-x)^2 + ({c})(-x) = -{a}x^3 + {b}x^2 + {-c}x$
- solution: Ce n’est ni $f(x)$ ni $-f(x)$ : cette fonction n’est ni paire ni impaire.

## va-par-05

- level: methodes
- draw: t = -1 | 1 ; u = -1 | 1 ; a = 1..4 ; d = 1..5
- let: b = a + d ; v = -t*u
- question: $f$ est {if: t > 0 | paire | impaire}, et {if: u > 0 | croissante | décroissante} sur $[{a} ; {b}]$. Quel est son sens de variation sur $[{-b} ; {-a}]$ ?
- expect: choice
- answer: {if: v > 0 | croissante | décroissante}
- wrong: {if: v > 0 | décroissante | croissante}
- wrong: on ne peut pas savoir
- hint: Imaginez la courbe et sa symétrie.
- solution: La courbe d’une fonction {if: t > 0 | paire est symétrique par rapport à l’axe vertical | impaire est symétrique par rapport à l’origine}.
- solution: {if: t > 0 | Dans un miroir vertical, une courbe qui monte descend : le sens change. | Un demi-tour autour de l’origine garde les montées et les descentes : le sens ne change pas.}
- solution: $f$ est donc {if: v > 0 | croissante | décroissante} sur $[{-b} ; {-a}]$.

## va-par-06

- level: defis
- draw: a = 1..4 ; p = -7..7 ; c = 1..6
- where: p ≠ 0
- question: Soit $f(x) = {a}x^3 + (m - {p})x^2 + {c}x$. Pour quelle valeur de $m$ la fonction $f$ est-elle impaire ?
- expect: number
- answer: {p}
- wrong: {-p}
- wrong: 0
- wrong: {p + 1}
- hint: Un terme en $x^2$ ne change pas de signe quand on remplace $x$ par $-x$.
- solution: On calcule $f(-x)$ :
- solution: $f(-x) = -{a}x^3 + (m - {p})x^2 - {c}x$
- solution: $-f(x) = -{a}x^3 - (m - {p})x^2 - {c}x$
- solution: Ces deux expressions sont égales pour tout $x$ si le terme en $x^2$ est nul :
- solution: $m - {p} = 0$
- solution: $m = {p}$

## va-par-07

- level: defis
- draw: a = 1..6 ; m = -8..8 ; t = -1 | 1
- where: m ≠ 0
- question: $f$ est {if: t > 0 | paire | impaire} et dérivable sur $ℝ$, avec $f'({a}) = {m}$. Que vaut $f'({-a})$ ?
- expect: number
- answer: {-t*m}
- wrong: {t*m}
- wrong: 0
- wrong: {-a - 10}
- hint: Imaginez les tangentes aux deux points symétriques.
- solution: La courbe est symétrique par rapport à {if: t > 0 | l’axe vertical | l’origine}, et ses tangentes aussi.
- solution: {if: t > 0 | Dans un miroir vertical, la pente change de signe. | Un demi-tour garde la pente d’une droite.}
- solution: $f'({-a}) = {-t*m}$

## va-par-08

- level: methodes
- draw: m = 1..3 ; q = 4..6 ; y = -3..5 ; z = -9..-4 ; w = -2..7
- where: y ≠ w ; y ≠ 0 ; w ≠ 0
- question: $f$ est paire. Voici son tableau de variations sur $[0 ; {q}]$. Dressez son tableau sur $[{-q} ; {q}]$.
- figure: table: 0 ; {m} ; {q} | {y} ↘ {z} ↗ {w}
- expect: table
- answer: table: {-q} ; {-m} ; 0 ; {m} ; {q} | {w} ↘ {z} ↗ {y} ↘ {z} ↗ {w}
- wrong: table: {-q} ; {-m} ; 0 ; {m} ; {q} | {-w} ↗ {-z} ↘ {y} ↘ {z} ↗ {w}
- wrong: table: {-q} ; {-m} ; 0 ; {m} ; {q} | {y} ↘ {z} ↗ {w} ↘ {z} ↗ {y}
- wrong: table: {-q} ; {m} ; {q} | {w} ↘ {z} ↗ {w}
- hint: Deux nombres opposés ont la même image, et les flèches changent de sens de l’autre côté de 0.
- solution: $f$ est paire : ${-m}$ et ${m}$ ont la même image, ${-q}$ et ${q}$ aussi.
- solution: La courbe est symétrique par rapport à l’axe vertical : de l’autre côté de 0, les flèches changent de sens.
- solution: table: {-q} ; {-m} ; 0 ; {m} ; {q} | {w} ↘ {z} ↗ {y} ↘ {z} ↗ {w}
