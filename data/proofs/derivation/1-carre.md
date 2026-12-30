---
id: de-dem-1
level: bases
skill: de-dem
sheet: derivees
---

# La dérivée de la fonction carré

## Statement

Soit $f(x) = x^2$ et $a$ un réel. Montrer que $f'(a) = 2a$.

## Steps

1. Pour $h ≠ 0$, on écrit le taux de variation de $f$ entre $a$ et $a + h$ : $((a + h)^2 - a^2)/h$.
2. On développe le carré : $(a^2 + 2ah + h^2 - a^2)/h$.
3. On réduit : $(2ah + h^2)/h$.
4. On simplifie par $h$ : le taux est égal à $2a + h$.
5. Quand $h$ tend vers 0, $2a + h$ tend vers $2a$. Donc $f'(a) = 2a$.

## Extra

- On remplace $h$ par 0 dans $((a + h)^2 - a^2)/h$.

## Comment

L’étape en trop est interdite : on obtiendrait $0/0$. Il faut simplifier par $h$ avant de le faire tendre vers 0. Cette démonstration est au programme.
