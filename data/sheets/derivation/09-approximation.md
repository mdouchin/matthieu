---
id: approximation
level: methodes
skills: de-app
preview: $f(a + h) ≈ f(a) + f'(a)h$
---

# L’approximation affine

> Combien vaut $√4,1$, sans calculatrice ? On sait que $√4 = 2$, et que la réponse est toute proche. Autour de ce point, on peut remplacer la courbe par une droite, bien plus simple à calculer.

Près du point de contact, la courbe et sa tangente sont presque confondues. Pour $h$ proche de 0, on a donc $f(a + h) ≈ f(a) + f'(a)h$.

curve: x^2 & 2x - 1 | x: -1..4 | y: -2..5 | points: (1 ; 1)

## La méthode

- On choisit $a$, proche de la valeur voulue, dont on connaît l’image.
- On calcule $f(a)$ et $f'(a)$.
- On remplace $h$ par l’écart, avec son signe.

Exemple avec $√26$ : $a = 25$, $h = 1$ et $f'(25) = 1/10$. Donc $√26 ≈ 5 + 0,1 = 5,1$. La valeur exacte est proche de 5,099.

## Examples

| Exemple | Explication |
|---|---|
| $1,02^2$ | $1 + 2 × 0,02 = 1,04$ ; la valeur exacte est 1,0404 |
| $√17$ | $4 + 1/8 × 1 = 4,125$ |
| $1/(1,01)$ | $1 - 0,01 = 0,99$ |

## Trap

L’approximation n’est bonne que pour $h$ proche de 0. Pour $x^2$, l’écart est $h^2$ : 0,01 pour $h = 0,1$, mais 4 pour $h = 2$.
