---
id: taux
level: bases
skills: de-tau
preview: $(f(b) - f(a))/(b - a)$
---

# Le taux de variation

> Une voiture parcourt 150 km en 2 heures : en moyenne, 75 km par heure. On a divisé une variation par une autre. Ce calcul marche avec toute fonction : il dit si elle varie vite ou lentement entre deux valeurs.

Le taux de variation de $f$ entre $a$ et $b$ est $(f(b) - f(a))/(b - a)$ : on divise la variation de $f(x)$ par celle de $x$. C’est la pente de la droite qui passe par les deux points de la courbe, appelée *sécante*.

curve: 1/2x^2 - 2 & 1/2x + 1 | x: -4..4 | y: -3..5 | points: (-2 ; 0) (3 ; 2.5)

| Situation | Ce que le taux représente |
|---|---|
| une courbe | la pente d’une sécante |
| une distance selon le temps | une vitesse moyenne |
| un coût selon la quantité | le coût moyen d’une unité de plus |

## Avec h

On note souvent $b = a + h$. Alors $b - a = h$, et le taux s’écrit $(f(a + h) - f(a))/h$.

- On calcule et on développe $f(a + h)$.
- On soustrait $f(a)$ : les termes sans $h$ s’éliminent.
- On met $h$ en facteur, puis on simplifie.

## Le calcul, selon la fonction

| Fonction | Technique |
|---|---|
| $x^2$ | l’identité $(a + h)^2 = a^2 + 2ah + h^2$ |
| $1/x$ | on réduit au même dénominateur |
| $√x$ | on multiplie en haut et en bas par $√(a + h) + √a$ |

Pour $√x$, l’identité $(a - b)(a + b) = a^2 - b^2$ fait disparaître les racines du haut : il reste $h$.

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = x^2$ entre 1 et 3 | $(9 - 1)/(3 - 1) = 4$ |
| $f(x) = x^2$ entre 3 et $3 + h$ | $(9 + 6h + h^2 - 9)/h = 6 + h$ |
| $f(x) = √x$ entre 4 et $4 + h$ | $(√(4 + h) - 2)/h = 1/(√(4 + h) + 2)$ |
| 150 km en 2 h | vitesse moyenne : $150/2 = 75$ km/h |

## Trap

On soustrait dans le même ordre en haut et en bas : $f(b) - f(a)$ sur $b - a$. Sinon, le signe est faux.
