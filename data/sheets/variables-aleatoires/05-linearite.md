---
id: al-linearite
level: methodes
skills: al-lin
preview: $E(aX + b) = aE(X) + b$
---

# La linéarité de l’espérance

> On double tous les gains d’un jeu, puis on retire 1 euro. Faut-il refaire tous les calculs pour connaître la nouvelle moyenne ?

Si l’on multiplie tous les gains par $a$, puis que l’on ajoute $b$, le gain moyen change de la même façon : $E(aX + b) = aE(X) + b$.

law: 0 1/2 ; 2 1/4 ; 4 1/4 | mean | x: 0..11

law: 3 1/2 ; 7 1/4 ; 11 1/4 | mean | x: 0..11

En haut, la loi de $X$, avec $E(X) = 1,5$. En bas, celle de $2X + 3$ : chaque barre est deux fois plus loin, puis décalée de 3. Le pivot suit le même chemin : $2 × 1,5 + 3 = 6$.

## Les deux cas de base

- *Ajouter un nombre* : $E(X + b) = E(X) + b$. Toute la loi se décale.
- *Multiplier par un nombre* : $E(aX) = aE(X)$. Toute la loi s’étire.

## Une somme

Pour deux variables aléatoires de la même expérience, $E(X + Y) = E(X) + E(Y)$. C’est toujours vrai, même si $X$ et $Y$ dépendent l’une de l’autre.

Pour la somme de deux dés, $E(X + Y) = 3,5 + 3,5 = 7$. On n’a pas besoin de la loi de la somme.

## À quoi cela sert

- *Une mise* : si un jeu rapporte $X$ euros et coûte 2 € par partie, le gain réel est $X - 2$. En moyenne, c’est $E(X) - 2$.
- *Un changement d’unité* : si $X$ est une durée en heures, $60X$ est la même durée en minutes, et $E(60X) = 60E(X)$.
- *Un salaire* : avec 50 € fixes et 3 € par vente, on touche $3X + 50$, soit en moyenne $3E(X) + 50$.

## Examples

| Exemple | Explication |
|---|---|
| $E(X) = 4$, et $Y = 3X - 5$ | $E(Y) = 3 × 4 - 5 = 7$ |
| $E(X) = 10$, et $E(Y) = -2$ | $E(X + Y) = 10 - 2 = 8$ |
| $E(2X + b) = 9$ et $E(X) = 3$ | $6 + b = 9$, donc $b = 3$ |

## Trap

On ne multiplie par $a$ que l’espérance, pas le nombre $b$ : $E(3X + 2) = 3E(X) + 2$, et non $3(E(X) + 2)$. Et $E(X^2)$ n’est *pas* $(E(X))^2$.
