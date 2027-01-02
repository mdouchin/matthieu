---
id: exp-equations
level: methodes
skills: ex-equ
preview: $e^a = e^b$
---

# Équations et inéquations

> L’inconnue est parfois dans l’exposant, comme dans $e^(2x) = e^6$. Une addition ou une division ne suffit pas à l’en sortir. Comment faire ?

La fonction exponentielle est strictement croissante. Donc $e^a = e^b$ équivaut à $a = b$, et $e^a < e^b$ équivaut à $a < b$. On se ramène à une équation *sans* exponentielle.

curve: e^x & e | x: -4..3 | y: -2..6 | points: (1 ; e)

La courbe monte toujours : une droite horizontale placée au-dessus de l’axe la coupe *une seule fois*. Ici, $e^x = e$ donne $x = 1$.

## La méthode

- On écrit les deux membres avec une seule exponentielle : $1 = e^0$, $e = e^1$, $1/e = e^(-1)$.
- On écrit l’égalité des exposants, ou l’inégalité, dans le même sens.
- On résout.

Exemple : $e^(2x - 6) = 1$ s’écrit $e^(2x - 6) = e^0$. Donc $2x - 6 = 0$, et $x = 3$.

## Le produit nul

Un produit est nul si l’un de ses facteurs est nul. Comme $e^x$ n’est jamais nul, $(3x - 12)e^x = 0$ équivaut à $3x - 12 = 0$, soit $x = 4$.

## Poser X

Dans $e^(2x) + 2e^x - 3 = 0$, on pose $X = e^x$ : $X^2 + 2X - 3 = 0$, de solutions 1 et $-3$.

- $e^x = 1$ donne $x = 0$.
- $e^x = -3$ n’a pas de solution : une exponentielle est positive.

## Examples

| Exemple | Explication |
|---|---|
| $e^(x^2) = e^(5x - 6)$ | $x^2 - 5x + 6 = 0$, donc $x = 2$ ou $x = 3$ |
| $e^(-2x) ≤ e^8$ | $-2x ≤ 8$, donc $x ≥ -4$ : on divise par un négatif |
| $e^x = -2$ | aucune solution |
| $e^x = 5$ | une seule solution, que l’on ne sait pas écrire en première |
| $e^(x^2) < e^(4x)$ | $x^2 - 4x < 0$, donc $S = ]0 ; 4[$ |

## Trap

On ne peut comparer les exposants que s’il y a *une seule* exponentielle de chaque côté. De $e^x + e^2 = e^5$, on ne tire pas $x + 2 = 5$.
