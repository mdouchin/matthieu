---
id: demonstration
level: methodes
skills: sd-dem
preview: $(-b ± √Δ)/(2a)$
---

# D’où vient la formule ? La démonstration

La formule du discriminant se démontre en complétant le carré. C’est la démonstration au programme pour ce chapitre.

## Mettre sous forme canonique

- Comme $a ≠ 0$ : $ax^2 + bx + c = a(x^2 + (b/a)x + c/a)$.
- On complète le carré : $x^2 + (b/a)x = (x + b/(2a))^2 - b^2/(4a^2)$.
- On réduit au même dénominateur : $c/a - b^2/(4a^2) = -(b^2 - 4ac)/(4a^2)$.
- Donc $f(x) = a((x + b/(2a))^2 - Δ/(4a^2))$, avec $Δ = b^2 - 4ac$.

## Résoudre

L’équation $f(x) = 0$ équivaut à $(x + b/(2a))^2 = Δ/(4a^2)$, et $4a^2 > 0$.

| si | alors |
|---|---|
| $Δ < 0$ | un carré n’est jamais négatif : aucune solution |
| $Δ = 0$ | $x + b/(2a) = 0$ : une seule solution, $-b/(2a)$ |
| $Δ > 0$ | $x + b/(2a) = ±√Δ/(2a)$ : deux solutions |

## Un peu d’histoire

- Al-Khwârizmî, à Bagdad au IXe siècle, complète le carré avec des aires. Il n’utilise pas les nombres négatifs : il distingue donc plusieurs types d’équations.
- L’écriture avec des lettres, qui réunit tous les cas en une formule, vient bien plus tard.

## Examples

| Exemple | Explication |
|---|---|
| $x^2 + 6x + 5 = (x + 3)^2 - 4$ | l’équation devient $(x + 3)^2 = 4$ |
| $x + 3 = 2$ ou $x + 3 = -2$ | les solutions sont $-1$ et $-5$ |

## Trap

$√(4a^2)$ vaut $2a$ seulement si $a > 0$ ; sinon, il vaut $-2a$. Le signe ± réunit les deux cas : les solutions restent les mêmes.
