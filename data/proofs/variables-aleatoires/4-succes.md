---
id: al-dem-4
level: bases
skill: al-dem
sheet: al-konig
---

# Succès ou échec : espérance et variance

## Statement

$X$ vaut 1 avec la probabilité $p$, et 0 avec la probabilité $1 - p$. Montrer que $E(X) = p$ et $V(X) = p(1 - p)$.

## Steps

1. $E(X) = 1 × p + 0 × (1 - p) = p$.
2. Comme $1^2 = 1$ et $0^2 = 0$, la variable $X^2$ est égale à $X$ : $E(X^2) = p$.
3. Formule de König-Huygens : $V(X) = E(X^2) - (E(X))^2$.
4. On remplace : $V(X) = p - p^2$.
5. On factorise : $V(X) = p(1 - p)$.

## Extra

- Comme $E(X) = p$, on a $E(X^2) = p^2$.

## Comment

Cette loi sert pour toute expérience à deux issues : une pièce, un tir, une pièce défectueuse ou non.
