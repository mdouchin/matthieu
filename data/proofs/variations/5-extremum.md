---
id: va-dem-5
level: defis
skill: va-dem
sheet: extremums
---

# La dérivée s’annule en un maximum

## Statement

$f$ est dérivable sur $ℝ$, et a un maximum en $a$. Montrer que $f'(a) = 0$.

## Steps

1. $f(a)$ est le maximum : pour tout $h$, $f(a + h) - f(a) ≤ 0$.
2. Si $h > 0$, on divise par un nombre positif : le taux de variation $(f(a + h) - f(a))/h$ est négatif ou nul.
3. Quand $h$ tend vers 0 par valeurs positives, ce taux tend vers $f'(a)$ : donc $f'(a) ≤ 0$.
4. Si $h < 0$, on divise par un nombre négatif : le taux de variation est positif ou nul.
5. Quand $h$ tend vers 0 par valeurs négatives, il tend aussi vers $f'(a)$ : donc $f'(a) ≥ 0$.
6. $f'(a)$ est à la fois négatif ou nul et positif ou nul : $f'(a) = 0$.

## Extra

- Comme $f(a)$ est le maximum, $f'(a)$ est aussi le maximum de $f'$.

## Order

- 1 2 3 4 5 6
- 1 4 5 2 3 6

## Comment

Tout repose sur la division par $h$ : elle change le sens de l’inégalité quand $h$ est négatif. La réciproque est fausse, comme le montre $x^3$ en 0.
