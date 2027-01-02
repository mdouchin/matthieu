---
id: nombre-derive
level: bases
skills: de-nom, de-log
preview: $f'(a)$
---

# Le nombre dérivé

> Un taux de variation donne une vitesse moyenne, entre deux instants. Mais un compteur affiche la vitesse à un instant *précis*. Comment la calculer, alors qu’en un seul instant rien n’a le temps de varier ? On prend un second instant, de plus en plus proche du premier.

Quand $h$ se rapproche de 0, le taux de variation $(f(a + h) - f(a))/h$ se rapproche souvent d’un nombre. Ce nombre est le *nombre dérivé* de $f$ en $a$, noté $f'(a)$. On dit que $f$ est dérivable en $a$.

group: curve: 1/4x^2 & 3/2x - 5/4 | x: -2..6 | y: -2..7 | points: (1 ; 1/4) (5 ; 25/4) => 1. $h = 4$ : pente $3/2$ // curve: 1/4x^2 & x - 3/4 | x: -2..6 | y: -2..7 | points: (1 ; 1/4) (3 ; 9/4) => 2. $h = 2$ : pente 1 // curve: 1/4x^2 & 3/4x - 1/2 | x: -2..6 | y: -2..7 | points: (1 ; 1/4) (2 ; 1) => 3. $h = 1$ : pente $3/4$ // curve: 1/4x^2 & 1/2x - 1/4 | x: -2..6 | y: -2..7 | points: (1 ; 1/4) => 4. La tangente : pente $1/2$

La droite orange passe par le point d’abscisse 1 et par un autre point de la courbe : sa pente est un taux de variation. Quand l’autre point se rapproche, la droite pivote, jusqu’à devenir la *tangente*.

| $h$ | 1 | 0,1 | 0,01 | 0,001 |
|---|---|---|---|---|
| taux de $x^2$ entre 3 et $3 + h$ | 7 | 6,1 | 6,01 | 6,001 |

Le taux se rapproche de 6 : pour $f(x) = x^2$, on a $f'(3) = 6$.

- Pour une courbe, $f'(a)$ est la pente de la tangente.
- Pour une distance, $f'(a)$ est la vitesse à un instant précis.
- Pour un coût, $f'(a)$ est le coût marginal.

## Une autre écriture, en physique

Avec $y = f(x)$, un taux de variation se note aussi $(Δy)/(Δx)$ : la variation de $y$, divisée par celle de $x$. La dérivée se note alors $(dy)/(dx)$, lu « dé $y$ sur dé $x$ » : $(dy)/(dx) = f'(x)$.

Les lettres changent avec la situation. Si une distance $x$ dépend du temps $t$, la vitesse est $(dx)/(dt)$.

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
