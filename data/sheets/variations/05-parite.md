---
id: parite
level: bases
skills: va-par
preview: $f(-x) = f(x)$
---

# Fonctions paires, fonctions impaires

> Certaines courbes ont une symétrie. La moitié du travail suffit alors : l’autre moitié s’en déduit. Comment repérer cette symétrie dans la formule ?

Une fonction est *paire* si $f(-x) = f(x)$ pour tout $x$, et *impaire* si $f(-x) = -f(x)$ pour tout $x$. Son ensemble de définition doit être symétrique par rapport à 0.

curve: 1/2x^2 - 2 | x: -4..4 | y: -3..4 | points: (-3 ; 2.5) (3 ; 2.5)

*Paire* : les deux points ont la même hauteur. L’axe vertical est un axe de symétrie.

curve: 1/4x^3 - x | x: -4..4 | y: -4..4 | points: (-3 ; -3.75) (3 ; 3.75)

*Impaire* : les deux points ont des hauteurs opposées. L’origine est un centre de symétrie.

| | Paire | Impaire |
|---|---|---|
| égalité | $f(-x) = f(x)$ | $f(-x) = -f(x)$ |
| symétrie de la courbe | axe vertical | origine du repère |
| exemples | $x^2$, $x^4 + 1$ | $x^3$, $1/x$ |
| sens de variation, de l’autre côté de 0 | il change | il reste le même |

## Étudier la parité

- On remplace $x$ par $-x$, avec des parenthèses : $(-x)^2 = x^2$ et $(-x)^3 = -x^3$.
- On compare le résultat avec $f(x)$, puis avec $-f(x)$.

Exemple avec $f(x) = x^3 - 4x$ : $f(-x) = -x^3 + 4x = -f(x)$. La fonction est impaire.

## Utiliser la symétrie

- On peut étudier la fonction pour $x ≥ 0$ seulement, puis compléter par symétrie.
- Pour une fonction impaire définie en 0, $f(0) = 0$.

## Examples

| Exemple | Explication |
|---|---|
| $3x^2 - 5$ | paire : seulement des puissances paires |
| $x^3 - 4x$ | impaire : seulement des puissances impaires |
| $x^2 + x$ | ni paire ni impaire |

## Trap

« Ni paire ni impaire » est le cas le plus courant : ces deux mots ne sont pas contraires. Et un exemple ne suffit pas à prouver qu’une fonction est paire.
