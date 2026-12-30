---
id: nombre-derive
level: bases
skills: de-nom, de-log
preview: $f'(a)$
---

# Le nombre dérivé

Quand $h$ se rapproche de 0, le taux de variation $(f(a + h) - f(a))/h$ se rapproche souvent d’un nombre. Ce nombre est le *nombre dérivé* de $f$ en $a$, noté $f'(a)$. On dit que $f$ est dérivable en $a$.

| $h$ | 1 | 0,1 | 0,01 | 0,001 |
|---|---|---|---|---|
| taux de $x^2$ entre 3 et $3 + h$ | 7 | 6,1 | 6,01 | 6,001 |

Le taux se rapproche de 6 : pour $f(x) = x^2$, on a $f'(3) = 6$.

- Pour une courbe, $f'(a)$ est la pente de la tangente.
- Pour une distance, $f'(a)$ est la vitesse à un instant précis.
- Pour un coût, $f'(a)$ est le coût marginal.

## Calculer un nombre dérivé

- On calcule le taux de variation entre $a$ et $a + h$.
- On simplifie par $h$.
- On regarde vers quel nombre il tend quand $h$ tend vers 0.

## Examples

| Exemple | Explication |
|---|---|
| taux égal à $6 + h$ | il tend vers 6 : $f'(3) = 6$ |
| taux égal à $-4 + 3h$ | il tend vers $-4$ |
| taux égal à $-1/(2(2 + h))$ | il tend vers $-1/4$ |

## Trap

On ne remplace pas $h$ par 0 trop tôt : on obtiendrait $0/0$. On simplifie d’abord par $h$. Et $f'(a)$ n’est pas l’image $f(a)$.
