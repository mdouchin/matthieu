---
id: demonstration
level: methodes
skills: sd-dem
preview: $(-b ± √Δ)/(2a)$
---

# D’où vient la formule ? La démonstration

> Pourquoi calculer $b^2 - 4ac$, et pas autre chose ? Une formule apprise sans raison s’oublie vite ; celle-ci se retrouve pas à pas.

La formule du discriminant se démontre en complétant le carré. C’est la démonstration au programme pour ce chapitre.

plan: 8 8 | zone: 0,0 3,0 3,3 0,3 | zone: 3,0 8,0 8,3 3,3 | zone: 0,3 3,3 3,8 0,8 | gap: 3,3 8,3 8,8 3,8 | label: 3/2,3/2 c x² | label: 11/2,3/2 c 5x | label: 3/2,11/2 c 5x | label: 11/2,11/2 c 25 | label: 3/2,0 n x | label: 11/2,0 n 5 | label: 0,3/2 w x | label: 0,11/2 w 5

L’idée en dessin, pour $x^2 + 10x = 39$ : la partie colorée a pour aire 39. Avec le coin, d’aire 25, on obtient un carré d’aire $39 + 25 = 64$. Son côté $x + 5$ mesure donc 8, et $x = 3$. L’autre solution, $-13$, ne se voit pas : une longueur est positive.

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

## Examples

| Exemple | Explication |
|---|---|
| $x^2 + 6x + 5 = (x + 3)^2 - 4$ | l’équation devient $(x + 3)^2 = 4$ |
| $x + 3 = 2$ ou $x + 3 = -2$ | les solutions sont $-1$ et $-5$ |

## Trap

$√(4a^2)$ vaut $2a$ seulement si $a > 0$ ; sinon, il vaut $-2a$. Le signe ± réunit les deux cas : les solutions restent les mêmes.
