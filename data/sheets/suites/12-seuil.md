---
id: seuil
level: methodes
skills: su-seu
preview: $u_n > 1000$
---

# Trouver un seuil

> Dans combien d’années l’épargne dépassera-t-elle 1 000 euros ? Ici, on connaît la valeur, et on cherche le *rang*.

Chercher un *seuil*, c’est trouver le premier rang $n$ où la suite dépasse une valeur, ou passe en dessous.

cloud: 1 ; 1.5 ; 2.25 ; 3.375 ; 5.0625 | y: 0..6 | level: 4

Ici, $u_n = 1,5^n$, et le seuil est 4. Le premier terme au-dessus de la ligne est $u_4$ : $u_3 ≈ 3,4$ est trop petit, et $u_4 ≈ 5,1$ dépasse 4. La réponse est $n = 4$.

| Suite | Méthode |
|---|---|
| $u_n = 20 + 3n$ | on résout une inéquation |
| géométrique, ou par récurrence | on calcule les termes un par un, à la calculatrice ou avec un programme |

- Avec une inéquation, $n$ est un entier : on prend le premier entier qui convient.
- Avec un tableau, on montre *deux* termes : celui d’avant le seuil, et celui d’après. La suite doit être croissante, ou décroissante.

## Comparer deux suites

Pour savoir quand une suite dépasse l’autre, on résout $u_n > v_n$ : on met les $n$ d’un côté, les nombres de l’autre.

## Examples

| Exemple | Explication |
|---|---|
| $20 + 3n > 100$ | $n > 80/3$, et $80/3 ≈ 26,7$ : à partir de $n = 27$ |
| $50 - 4n < 0$ | $4n > 50$, donc $n > 12,5$ : à partir de $n = 13$ |
| $5 × 2^n > 100$ | $5 × 2^4 = 80$ et $5 × 2^5 = 160$ : à partir de $n = 5$ |
| $10 + 5n > 40 + 2n$ | $3n > 30$, donc $n > 10$ : à partir de $n = 11$ |
| $1/n < 0,01$ | $n > 1/0,01$, soit $n > 100$ : à partir de $n = 101$ |

## Trap

On arrondit toujours au-dessus, et non au plus proche : $n > 26,2$ donne $n = 27$. Et si $n > 10$ exactement, 10 ne convient pas : c’est 11.
