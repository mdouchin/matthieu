---
id: derivees
level: bases
skills: de-fon, de-dem
preview: $(x^n)' = nx^(n-1)$
---

# Les dérivées à connaître

La fonction qui donne $f'(x)$ pour chaque $x$ s’appelle la *dérivée* de $f$, et se note $f'$. On l’apprend pour quelques fonctions, puis on n’a plus besoin du taux de variation.

| Fonction | Dérivée | Valable pour |
|---|---|---|
| $k$, constante | 0 | $ℝ$ |
| $mx + p$ | $m$ | $ℝ$ |
| $x^2$ | $2x$ | $ℝ$ |
| $x^3$ | $3x^2$ | $ℝ$ |
| $x^n$ | $nx^(n-1)$ | $ℝ$ si $n ≥ 1$ |
| $1/x$ | $-1/x^2$ | $x ≠ 0$ |
| $1/x^n$ | $-n/x^(n+1)$ | $x ≠ 0$ |
| $√x$ | $1/(2√x)$ | $x > 0$ |

- Pour $x^n$, l’exposant descend devant, puis il perd 1.
- La règle marche aussi pour un exposant négatif : $1/x^2 = x^(-2)$ a pour dérivée $-2x^(-3)$.

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = x^5$ | $f'(x) = 5x^4$ |
| $f(x) = 1/x^3$ | $f'(x) = -3/x^4$ |
| $f(x) = √x$ en 9 | $f'(9) = 1/(2 × 3) = 1/6$ |

## Trap

La dérivée de $1/x$ a un signe moins. Et $√x$ est définie en 0, mais n’y est pas dérivable.
