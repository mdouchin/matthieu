---
id: al-dem-2
level: methodes
skill: al-dem
sheet: al-konig
---

# La formule de König-Huygens

## Statement

On note $m = E(X)$. Montrer que $V(X) = E(X^2) - (E(X))^2$.

## Steps

1. Par définition, $V(X) = E((X - m)^2)$.
2. On développe le carré : $(X - m)^2 = X^2 - 2mX + m^2$.
3. Par linéarité de l’espérance, $V(X) = E(X^2) - 2mE(X) + m^2$.
4. On remplace $E(X)$ par $m$ : $V(X) = E(X^2) - 2m^2 + m^2$.
5. Donc $V(X) = E(X^2) - m^2 = E(X^2) - (E(X))^2$.

## Extra

- L’espérance d’un carré est le carré de l’espérance : $E(X^2) = m^2$.

## Comment

L’astuce est de voir que $m$ est un nombre fixe : il sort de l’espérance, comme $a$ et $b$ dans $E(aX + b)$.
