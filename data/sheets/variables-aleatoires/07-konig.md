---
id: al-konig
level: methodes
skills: al-kon
preview: $V(X) = E(X^2) - (E(X))^2$
---

# La formule de König-Huygens

> Avec la définition de la variance, on calcule un écart pour chaque valeur. Si l’espérance a une virgule, c’est long, et on se trompe vite. Un autre calcul donne le même résultat.

Pour calculer une variance plus vite : $V(X) = E(X^2) - (E(X))^2$. C’est la moyenne des carrés, moins le carré de la moyenne.

grid: $x_i$ ; 1 ; 2 ; 5 | $x_i^2$ ; 1 ; 4 ; 25 | $P(X = x_i)$ ; 0,4 ; 0,4 ; 0,2

On ajoute au tableau de la loi une ligne avec les carrés. La première et la dernière ligne donnent $E(X)$, la deuxième et la dernière donnent $E(X^2)$.

## La méthode

- $E(X) = 1 × 0,4 + 2 × 0,4 + 5 × 0,2 = 2,2$
- $E(X^2) = 1 × 0,4 + 4 × 0,4 + 25 × 0,2 = 7$
- $V(X) = 7 - 2,2^2 = 7 - 4,84 = 2,16$

Avec la définition, il aurait fallu calculer $(1 - 2,2)^2$, $(2 - 2,2)^2$ et $(5 - 2,2)^2$. La formule évite ces écarts avec des virgules.

## Quelle formule choisir ?

| Situation | Formule |
|---|---|
| $E(X)$ est un nombre simple | la définition |
| $E(X)$ a une virgule ou une fraction | König-Huygens |
| on connaît $E(X)$ et $E(X^2)$ | König-Huygens |

## Dans l’autre sens

La formule relie trois nombres : si l’on en connaît deux, on trouve le troisième. Ainsi, $E(X^2) = V(X) + (E(X))^2$.

Comme $V(X)$ n’est jamais négative, $E(X^2)$ est toujours plus grand que $(E(X))^2$, ou égal.

## Examples

| Exemple | Explication |
|---|---|
| $E(X) = 3$ et $E(X^2) = 13$ | $V(X) = 13 - 9 = 4$, donc $σ(X) = 2$ |
| $E(X) = 5$ et $V(X) = 2$ | $E(X^2) = 2 + 25 = 27$ |
| $X$ vaut 1 avec la probabilité $p$, et 0 sinon | $E(X) = p$ et $E(X^2) = p$, donc $V(X) = p - p^2$ |

## Trap

L’ordre compte : la *moyenne des carrés* d’abord, le *carré de la moyenne* ensuite. Si vous trouvez un nombre négatif, vous les avez échangés. Et on ne change pas les probabilités : on ne met au carré que les valeurs.
