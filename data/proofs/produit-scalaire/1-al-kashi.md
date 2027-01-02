---
id: ps-dem-1
level: methodes
skill: ps-dem
sheet: ps-al-kashi
---

# La formule d’Al-Kashi

## Statement

Montrer que, dans tout triangle $ABC$, $BC^2 = AB^2 + AC^2 - 2 AB × AC × cos(angle(BAC))$.

## Steps

1. Relation de Chasles : $vec(BC) = vec(BA) + vec(AC) = vec(AC) - vec(AB)$.
2. Donc $BC^2 = norm(vec(AC) - vec(AB))^2$.
3. On développe : $BC^2 = AC^2 - 2 vec(AC) • vec(AB) + AB^2$.
4. Par définition, $vec(AC) • vec(AB) = AC × AB × cos(angle(BAC))$.
5. On remplace : $BC^2 = AB^2 + AC^2 - 2 AB × AC × cos(angle(BAC))$.

## Extra

- Théorème de Pythagore : $BC^2 = AB^2 + AC^2$.

## Comment

C’est une démonstration au programme. On n’utilise pas Pythagore : on le retrouve à la fin, quand l’angle est droit.
