---
id: geometrique-terme
level: methodes
skills: su-geo
preview: $u_n = u_0 × q^n$
---

# Terme de rang n d’une suite géométrique

> On plie une feuille en deux : son épaisseur double à chaque pli. Et après 20 plis ? Multiplier 20 fois de suite par 2, c’est long ; une puissance le fait d’un coup.

Pour aller de $u_0$ à $u_n$, on multiplie $n$ fois par la raison : $u_n = u_0 × q^n$.

chain: $u_0$ ; $u_1$ ; $u_2$ ; … ; $u_n$ | × q

De $u_0$ à $u_n$, il y a $n$ flèches, pour $n + 1$ termes.

| On connaît | Formule |
|---|---|
| $u_0$ | $u_n = u_0 × q^n$ |
| $u_1$ | $u_n = u_1 × q^(n-1)$ |
| un terme $u_p$ | $u_n = u_p × q^(n-p)$ |

## Retrouver la raison

chain: $u_2$ ; $u_3$ ; $u_4$ | × q

De $u_2$ à $u_4$, on multiplie deux fois par $q$ : $q^2 = u_4/u_2$. Il y a deux nombres possibles, $q$ et $-q$. Si tous les termes sont positifs, on garde le nombre positif.

## Taux moyen

Une quantité augmente en tout de 21 % en deux ans. Le taux annuel moyen est le même taux, répété deux fois : $q^2 = 1,21$, donc $q = 1,1$, soit 10 % par an.

## Avec une suite auxiliaire

Si $v_n = u_n + 3$ et $v_n = 4 × 2^n$, alors $u_n = v_n - 3 = 4 × 2^n - 3$.

## Examples

| Exemple | Explication |
|---|---|
| $u_0 = 5$, $q = 2$ | $u_n = 5 × 2^n$ et $u_4 = 5 × 16 = 80$ |
| $u_1 = 6$, $q = 3$ | $u_n = 6 × 3^(n-1)$ |
| $u_2 = 12$, $u_4 = 108$, termes positifs | $q^2 = 108/12 = 9$, donc $q = 3$ |

## Trap

$5 × 2^n$ n’est pas $10^n$ : la puissance passe avant la multiplication.
