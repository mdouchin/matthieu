---
id: al-variable
level: bases
skills: al-not
preview: $P(X ≤ 2)$
---

# Qu’est-ce qu’une variable aléatoire ?

> À un jeu, ce qui compte n’est pas la face du dé, mais ce que l’on gagne. On remplace donc chaque résultat par un *nombre*, avec lequel on peut calculer.

Une *variable aléatoire* associe un nombre à chaque résultat d’une expérience : un gain, un nombre de succès, une durée… Ce nombre dépend du hasard. On la note souvent $X$.

plan: 10 6 | label: 1,0 c PP | label: 1,2 c PF | label: 1,4 c FP | label: 1,6 c FF | arrow: 2,0 7.6,0.8 | arrow: 2,2 7.6,2.9 | arrow: 2,4 7.6,3.1 | arrow: 2,6 7.6,5.2 | label: 8.5,0.8 c 2 | label: 8.5,3 c 1 | label: 8.5,5.2 c 0

On lance deux fois une pièce, et $X$ est le nombre de « pile ». À chaque résultat, une flèche associe un nombre : $X$ prend les valeurs 0, 1 et 2.

## Une fonction

L’ensemble des résultats s’appelle l’*univers*, noté $Ω$. La variable aléatoire $X$ est une fonction : à chaque résultat $ω$ de $Ω$, elle associe un nombre réel $X(ω)$. Plusieurs résultats peuvent donner le même nombre, comme PF et FP.

## Les événements liés à X

- $event(X = 1)$ est l’événement « $X$ prend la valeur 1 ». Ici, il réunit PF et FP.
- $event(X ≤ 1)$ est l’événement « $X$ vaut 1 ou moins ». Ici, il réunit PF, FP et FF.

On note leurs probabilités $P(X = 1)$ et $P(X ≤ 1)$, sans les accolades.

## Des mots aux symboles

| En français | En symboles |
|---|---|
| exactement 3 | $event(X = 3)$ |
| au plus 3, ou 3 au maximum | $event(X ≤ 3)$ |
| au moins 3, ou 3 au minimum | $event(X ≥ 3)$ |
| plus de 3 | $event(X > 3)$ |
| moins de 3 | $event(X < 3)$ |

## L’événement contraire

Le contraire de $event(X ≤ a)$ est $event(X > a)$. Donc $P(X > a) = 1 - P(X ≤ a)$.

Si $X$ ne prend que des valeurs entières, $event(X > 3)$ et $event(X ≥ 4)$ sont le même événement.

## Examples

| Exemple | Explication |
|---|---|
| on lance un dé, on gagne 5 € avec un 6, sinon on perd 1 € | $X$ prend les valeurs 5 et $-1$ |
| $P(X ≤ 2) = 0,7$ | $P(X > 2) = 1 - 0,7 = 0,3$ |
| le contraire de « au moins 1 » | « aucun » : $event(X = 0)$ |

## Trap

« Au moins 3 » veut dire 3 *ou plus* : $event(X ≥ 3)$. « Au plus 3 » veut dire 3 *ou moins*. Et $X$ n’est pas un nombre fixe : c’est une règle qui donne un nombre à chaque résultat.
