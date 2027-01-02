---
id: signe
level: methodes
skills: sd-sig
preview: $f(x) ≤ 0$
---

# Signe et inéquations

> À partir de quelle quantité une entreprise gagne-t-elle de l’argent ? On ne cherche plus quand une expression est nulle, mais quand elle est *positive*.

Une fonction du second degré a le signe de $a$, sauf entre ses racines quand elle en a deux.

curve: x^2 - 4 | x: -4..4 | y: -5..4 | points: (-2 ; 0) (2 ; 0) | numbers

## Tableau de signes, si f a deux racines

| $x$ | avant $x_1$ | $x_1$ | entre | $x_2$ | après |
|---|---|---|---|---|---|
| si $a > 0$ | + | 0 | − | 0 | + |
| si $a < 0$ | − | 0 | + | 0 | − |

- Si $Δ = 0$ : $f(x)$ a le signe de $a$, et s’annule une seule fois.
- Si $Δ < 0$ : $f(x)$ a toujours le signe de $a$, sans jamais s’annuler.

## Résoudre une inéquation

- On met tout dans le même membre, pour comparer à 0.
- On cherche les racines, en factorisant ou avec $Δ$, puis on applique la règle.
- Inégalité large ($≤$ ou $≥$) : on garde les racines, crochets fermés.
- Inégalité stricte ($<$ ou $>$) : on les retire, crochets ouverts.

## Examples

| Exemple | Explication |
|---|---|
| $x^2 - 4 < 0$ | $(x - 2)(x + 2) < 0$, entre les racines : $S = ]-2 ; 2[$ |
| $x^2 - 5x + 6 ≥ 0$ | à l’extérieur : $S = ]-∞ ; 2] ∪ [3 ; +∞[$ |
| $x^2 + 1 > 0$ | $Δ < 0$ et $a > 0$ : $S = ℝ$ |

## Trap

$x^2 < 9$ ne donne pas $x < 3$, mais $-3 < x < 3$. On ne prend pas la racine carrée des deux membres : on factorise.
