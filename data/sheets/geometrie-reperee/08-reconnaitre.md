---
id: gr-reconnaitre
level: methodes
skills: gr-rec
preview: $x^2 + y^2 - 6x - 4y + 9 = 0$
---

# Reconnaitre un cercle

> Quand on développe l’équation d’un cercle, on n’y voit plus ni le centre, ni le rayon. Comment les retrouver ?

Une équation comme $x^2 + y^2 - 6x - 4y + 9 = 0$ cache peut-être un cercle. Pour le savoir, on met $x$ et $y$ sous *forme canonique*, comme pour un trinôme.

frame: -1..7 -1..5 | round: 3,2 2 | line: 3,2 5,2 | point: 3,2 w Ω | label: 4,2 n 2

Cette équation s’écrit aussi $(x - 3)^2 + (y - 2)^2 = 4$ : c’est le cercle de centre $Ω(3 ; 2)$ et de rayon 2. La première écriture cache le centre, la seconde le montre.

## La méthode

Pour $x^2 + y^2 - 6x - 4y + 9 = 0$ :

- On range les $x$ ensemble, et les $y$ ensemble : $x^2 - 6x + y^2 - 4y + 9 = 0$.
- On prend la *moitié* du nombre devant $x$ : $x^2 - 6x = (x - 3)^2 - 9$.
- De même pour $y$ : $y^2 - 4y = (y - 2)^2 - 4$.
- On remplace : $(x - 3)^2 - 9 + (y - 2)^2 - 4 + 9 = 0$.
- On passe les nombres à droite : $(x - 3)^2 + (y - 2)^2 = 4$.

## Conclure

À la fin, on a $(x - a)^2 + (y - b)^2 = k$. Tout dépend de $k$.

| Nombre $k$ | Ensemble des points |
|---|---|
| $k > 0$ | cercle de centre $(a ; b)$ et de rayon $√k$ |
| $k = 0$ | un seul point, $(a ; b)$ |
| $k < 0$ | aucun point : une somme de carrés n’est jamais négative |

## Développer

Dans l’autre sens, on utilise $(x - a)^2 = x^2 - 2ax + a^2$. Par exemple, $(x + 1)^2 + (y - 5)^2 = 4$ devient $x^2 + 2x + 1 + y^2 - 10y + 25 = 4$, soit $x^2 + y^2 + 2x - 10y + 22 = 0$.

## Trois conditions à vérifier d’abord

- $x^2$ et $y^2$ ont le même coefficient. S’il n’est pas 1, on divise toute l’équation.
- Il n’y a pas de terme en $xy$.
- Il reste ensuite à calculer $k$.

## Examples

| Exemple | Explication |
|---|---|
| $x^2 + y^2 - 2x = 0$ | $(x - 1)^2 - 1 + y^2 = 0$ : centre $(1 ; 0)$, rayon 1 |
| $x^2 + y^2 + 4x - 2y + 5 = 0$ | $(x + 2)^2 + (y - 1)^2 = 0$ : le point $(-2 ; 1)$ |
| $x^2 + y^2 - 2y + 7 = 0$ | $x^2 + (y - 1)^2 = -6$ : aucun point |
| $2x^2 + 2y^2 - 8x = 10$ | on divise par 2 : $(x - 2)^2 + y^2 = 9$ |

## Trap

Une équation de cette forme n’est pas toujours un cercle : il faut calculer $k$ avant de conclure. Et n’oubliez pas de *soustraire* le carré ajouté : $x^2 - 6x = (x - 3)^2 - 9$.
