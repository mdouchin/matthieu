---
skill: ex-etu
sheet: exp-etudier
---

# Étudier une fonction

## ex-etu-01

- level: bases
- draw: a = -6..7 ; k = -5..5
- where: a ≠ 0 ; k ≠ 0
- question: La dérivée d’une fonction $f$ est $f'(x) = {k}(x + {-a})e^x$. En quelle valeur de $x$ la fonction $f$ a-t-elle un extremum ?
- expect: number
- answer: {a}
- wrong: {-a}
- wrong: 0
- wrong: {k}
- hint: Cherchez où $f'(x)$ s’annule en changeant de signe.
- solution: $e^x$ n’est jamais nul : $f'(x) = 0$ quand $x + {-a} = 0$, donc pour $x = {a}$.
- solution: $x + {-a}$ change de signe en ${a}$ : $f$ y a un {if: k > 0 | minimum | maximum}.

## ex-etu-02

- level: bases
- draw: k = 2..9 ; n = 1..4
- question: Soit $f(x) = {if: n = 1 | {k}e^(-x) | {if: n = 2 | -{k}e^(-x) | {if: n = 3 | {k}e^x + x | -{k}e^x - x}}}$. Quel est son sens de variation sur $ℝ$ ?
- expect: choice
- answer: {if: n = 1 | décroissante | {if: n = 4 | décroissante | croissante}}
- wrong: {if: n = 1 | croissante | {if: n = 4 | croissante | décroissante}}
- wrong: ni l’une ni l’autre
- hint: Dérivez, puis regardez le signe.
- solution: On dérive :
- solution: $f'(x) = {if: n = 1 | -{k}e^(-x) | {if: n = 2 | {k}e^(-x) | {if: n = 3 | {k}e^x + 1 | -{k}e^x - 1}}}$
- solution: Une exponentielle est positive : $f'(x)$ est toujours {if: n = 1 | négatif | {if: n = 4 | négatif | positif}}.
- solution: $f$ est donc {if: n = 1 | décroissante | {if: n = 4 | décroissante | croissante}}.

## ex-etu-03

- level: bases
- draw: a = -5..6 ; b = -7..7 ; t = 0 | 1
- where: a ≠ 0 ; b ≠ 0 ; a + b ≠ 0 ; a + b ≠ 1
- question: Soit $f(x) = ({a}x + {b})e^x$. Calculez la valeur exacte de $f({t})$.
- expect: number
- answer: {if: t = 0 | {b} | {a + b}e}
- wrong: {if: t = 0 | 0 | {a + b}}
- wrong: {if: t = 0 | {a + b} | {a*b}e}
- wrong: {if: t = 0 | {b}e | {a}e + {b}}
- hint: {if: t = 0 | $e^0 = 1$. | $e^1 = e$.}
- solution: On remplace $x$ par {t} :
- solution: $f({t}) = ({a} × {t} + {b})e^{t} = {if: t = 0 | {b} × 1 = {b} | {a + b}e}$

## ex-etu-04

- level: methodes
- draw: a = -5..6 ; b = -7..7
- where: a ≠ 0 ; b ≠ 0 ; a + b ≠ 0
- question: Soit $f(x) = ({a}x + {b})e^x$. Donnez l’équation réduite de la tangente au point d’abscisse 0.
- expect: line
- answer: {a + b}x + {b}
- wrong: {a}x + {b}
- wrong: {b}x + {a + b}
- wrong: {a + b}x
- hint: Calculez $f(0)$, puis $f'(x)$ et $f'(0)$.
- solution: $f(0) = {b} × e^0 = {b}$
- solution: $f'(x) = {a}e^x + ({a}x + {b})e^x = ({a}x + {a + b})e^x$
- solution: $f'(0) = {a + b}$
- solution: $y = f(0) + f'(0)(x - 0)$
- solution: $y = {a + b}x + {b}$

## ex-etu-05

- level: methodes
- draw: a = -5..6 ; t = -1 | 1
- where: a ≠ 1 ; a ≠ 0
- question: Soit $f(x) = {if: t > 0 | (x + {-a})e^x | ({a} - x)e^x}$. Sur quel intervalle, bornes comprises, $f$ est-elle croissante ?
- expect: interval
- answer: {if: t > 0 | [{a - 1} ; +∞[ | ]-∞ ; {a - 1}]}
- wrong: {if: t > 0 | ]-∞ ; {a - 1}] | [{a - 1} ; +∞[}
- wrong: {if: t > 0 | [{a} ; +∞[ | ]-∞ ; {a}]}
- wrong: {if: t > 0 | [{a + 1} ; +∞[ | ]-∞ ; {a + 1}]}
- hint: Dérivez le produit, factorisez, puis étudiez le signe.
- solution: On dérive un produit, et on met $e^x$ en facteur :
- solution: $f'(x) = {if: t > 0 | e^x + (x + {-a})e^x = (x + {1 - a})e^x | -e^x + ({a} - x)e^x = ({a - 1} - x)e^x}$
- solution: $e^x > 0$ : $f'(x) ≥ 0$ quand ${if: t > 0 | x + {1 - a} ≥ 0 | {a - 1} - x ≥ 0}$, donc quand $x {if: t > 0 | ≥ | ≤} {a - 1}$.
- solution: $f$ est croissante sur ${if: t > 0 | [{a - 1} ; +∞[ | ]-∞ ; {a - 1}]}$.

## ex-etu-06

- level: methodes
- draw: a = 0..2 ; k = -5..5
- where: k ≠ 0
- let: m = a - 1 ; j = abs(k)
- question: Soit $f(x) = {k}(x + {-a})e^x$. Dressez son tableau de variations sur $ℝ$.
- expect: table
- answer: table: -∞ ; {m} ; +∞ | {if: k > 0 | - + | + -} | {if: k > 0 | ↘ -{j} | ↗ {j}}{if: a = 1 | | {if: a = 2 | e | /e}} {if: k > 0 | ↗ | ↘}
- wrong: table: -∞ ; {m} ; +∞ | {if: k > 0 | + - | - +} | {if: k > 0 | ↗ {j} | ↘ -{j}}{if: a = 1 | | {if: a = 2 | e | /e}} {if: k > 0 | ↘ | ↗}
- wrong: table: -∞ ; {a + 1} ; +∞ | {if: k > 0 | - + | + -} | {if: k > 0 | ↘ 0 ↗ | ↗ 0 ↘}
- wrong: table: -∞ ; {a + 2} ; +∞ | {if: k > 0 | - + | + -} | {if: k > 0 | ↘ -{j + 5} ↗ | ↗ {j + 5} ↘}
- hint: Trois colonnes : les deux infinis, et la valeur où $f'(x)$ s’annule.
- solution: On dérive un produit, et on factorise :
- solution: $f'(x) = {k}e^x + {k}(x + {-a})e^x = {k}(x + {1 - a})e^x$
- solution: $e^x > 0$ : $f'(x)$ s’annule en ${m}$, et il est {if: k > 0 | négatif avant, positif après | positif avant, négatif après}.
- solution: $f({m}) = {k} × (-1) × e^({m}) = {-k}{if: a = 1 | | {if: a = 2 | e | /e}}$
- solution: table: -∞ ; {m} ; +∞ | {if: k > 0 | - + | + -} | {if: k > 0 | ↘ -{j} | ↗ {j}}{if: a = 1 | | {if: a = 2 | e | /e}} {if: k > 0 | ↗ | ↘}

## ex-etu-07

- level: defis
- draw: a = 1..5 ; b = -9..9
- where: b ≠ 0 ; a ≠ b
- question: Soit $f(x) = ({a}x + {b})e^(-x)$. En quelle valeur de $x$ la fonction $f$ atteint-elle son maximum ?
- expect: number
- answer: {(a - b)/a}
- wrong: {-b/a}
- wrong: {(a + b)/a}
- wrong: {(b - a)/a}
- hint: La dérivée de $e^(-x)$ est $-e^(-x)$.
- solution: On dérive un produit, et on factorise :
- solution: $f'(x) = {a}e^(-x) - ({a}x + {b})e^(-x) = ({a - b} - {a}x)e^(-x)$
- solution: $e^(-x) > 0$ : $f'(x)$ a le signe de ${a - b} - {a}x$, positif puis négatif.
- solution: Il s’annule quand ${a}x = {a - b}$, donc pour $x = {(a - b)/a}$ : c’est là que $f$ est maximale.

## ex-etu-08

- level: defis
- draw: a = 2..6 ; m = -3..3
- question: Soit $f(x) = e^x - e^{a} × x$. Calculez la valeur exacte de son minimum sur $ℝ$.
- expect: number
- answer: {1 - a}e^{a}
- wrong: {a}
- wrong: e^{a}
- wrong: {1 + a}e^{a}
- hint: $e^{a}$ est un nombre fixe. Quand a-t-on $e^x = e^{a}$ ?
- solution: $e^{a}$ est un nombre fixe, donc :
- solution: $f'(x) = e^x - e^{a}$
- solution: L’exponentielle est croissante : $f'(x)$ est négatif avant {a}, nul en {a}, positif après. Le minimum est atteint en {a}.
- solution: $f({a}) = e^{a} - {a}e^{a} = {1 - a}e^{a}$

## ex-etu-09

- level: defis
- draw: k = 2..8 ; m = -9..9
- where: m ≠ 0 ; k + m ≠ 0
- question: On étudie $f(x) = {k}e^x - {k}x + {m}$ sur $ℝ$. Quel est le plus grand nombre $M$ tel que $f(x) ≥ M$ pour tout $x$ ?
- expect: number
- answer: {k + m}
- wrong: {m}
- wrong: {k - m}
- wrong: 0
- hint: Cherchez le minimum de $f$.
- solution: $M$ est le minimum de $f$.
- solution: $f'(x) = {k}e^x - {k} = {k}(e^x - 1)$
- solution: $e^x - 1$ est négatif avant 0, et positif après : le minimum est atteint en 0.
- solution: $f(0) = {k} × 1 - {k} × 0 + {m} = {k + m}$
- solution: Avec l’inégalité $e^x ≥ x + 1$, on retrouve ce résultat.
