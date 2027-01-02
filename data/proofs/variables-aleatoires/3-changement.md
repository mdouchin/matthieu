---
id: al-dem-3
level: methodes
skill: al-dem
sheet: al-variance
---

# La variance de aX + b

## Statement

On note $m = E(X)$. Montrer que $V(aX + b) = a^2V(X)$.

## Steps

1. Par linéarité, $E(aX + b) = am + b$.
2. L’écart à l’espérance est donc $(aX + b) - (am + b) = a(X - m)$.
3. On l’élève au carré : $(a(X - m))^2 = a^2(X - m)^2$.
4. Par définition de la variance, $V(aX + b) = E(a^2(X - m)^2)$.
5. Par linéarité, $V(aX + b) = a^2E((X - m)^2) = a^2V(X)$.

## Extra

- L’écart à l’espérance est donc $a(X - m) + b$.

## Comment

Le nombre $b$ disparait à la deuxième étape : décaler toutes les valeurs ne change pas leurs écarts.
