---
id: ps-al-kashi
level: methodes
skills: ps-lon
preview: $BC^2 = AB^2 + AC^2 - 2 AB × AC × cos(angle(BAC))$
---

# La formule d’Al-Kashi

> Le théorème de Pythagore ne marche que dans un triangle rectangle. Que devient-il quand l’angle n’est pas droit ?

Dans *tout* triangle $ABC$, on a $BC^2 = AB^2 + AC^2 - 2 × AB × AC × cos(angle(BAC))$. C’est le théorème de Pythagore, avec une correction quand l’angle n’est pas droit.

plan: 10 5 | shape: 0,5 9,5 3,0 | angle: 0,5 9,5 3,0 | label: 0,5 w A | label: 9,5 e B | label: 3,0 n C | label: 9/2,5 s c | label: 3/2,5/2 w b | label: 6,5/2 ne a

On note $a = BC$, $b = AC$ et $c = AB$ : chaque côté a la lettre du sommet *opposé*. La formule s’écrit $a^2 = b^2 + c^2 - 2bc × cos(angle(BAC))$.

## Trouver un côté

On connaît deux côtés et l’angle *entre* eux. Avec $AB = 5$, $AC = 8$ et un angle de $60°$ :

$BC^2 = 25 + 64 - 2 × 5 × 8 × 1/2 = 49$, donc $BC = 7$.

- Si l’angle est droit, $cos(90°) = 0$ : on retrouve Pythagore.
- Si l’angle est obtus, son cosinus est négatif : le côté opposé est plus long.

## Trouver un angle

On connaît les trois côtés : $cos(angle(BAC)) = (AB^2 + AC^2 - BC^2)/(2 × AB × AC)$. Ensuite, on reconnaît l’angle, ou on utilise la calculatrice.

Avec $AB = 3$, $AC = 5$ et $BC = 7$ : $cos(angle(BAC)) = (9 + 25 - 49)/30 = -1/2$, donc l’angle mesure $120°$.

## Trouver un côté de l’angle

Si l’inconnue est $AB = x$, on obtient une équation du second degré. Avec $AC = 8$, $BC = 7$ et $angle(BAC) = 60°$ : $49 = x^2 + 64 - 8x$, soit $x^2 - 8x + 15 = 0$. Les solutions sont 3 et 5 : deux triangles conviennent.

## Examples

| Exemple | Explication |
|---|---|
| côtés 3 et 4, angle de $60°$ | $a^2 = 9 + 16 - 12 = 13$, donc $a = √13$ |
| côtés 3 et 4, angle de $120°$ | $a^2 = 9 + 16 + 12 = 37$ |
| côtés 2 et 5, angle de $45°$ | $a^2 = 4 + 25 - 10√2 = 29 - 10√2$ |
| côtés 4, 5 et 6, angle opposé à 6 | $cos(θ) = (16 + 25 - 36)/40 = 1/8$ |

## Trap

L’angle de la formule est *opposé* au côté que l’on calcule, et compris entre les deux autres. Et on n’oublie pas la racine carrée à la fin : la formule donne $BC^2$, pas $BC$.
