---
id: de-dem-3
level: methodes
skill: de-dem
sheet: derivees
---

# La dérivée de la fonction inverse

## Statement

Soit $f(x) = 1/x$ et $a ≠ 0$. Montrer que $f'(a) = -1/a^2$.

## Steps

1. Pour $h ≠ 0$, avec $a + h ≠ 0$, on calcule $f(a + h) - f(a) = 1/(a + h) - 1/a$.
2. On réduit au même dénominateur : $(a - (a + h))/(a(a + h))$.
3. On réduit le numérateur : $-h/(a(a + h))$.
4. On divise par $h$ : le taux de variation est $-1/(a(a + h))$.
5. Quand $h$ tend vers 0, $a(a + h)$ tend vers $a^2$.
6. Le taux de variation tend donc vers $-1/a^2$ : c’est $f'(a)$.

## Extra

- On réduit la différence : $1/(a + h) - 1/a = 1/h$.

## Comment

L’étape en trop est fausse : on ne soustrait pas deux fractions en soustrayant leurs dénominateurs. Cette démonstration est au programme.
