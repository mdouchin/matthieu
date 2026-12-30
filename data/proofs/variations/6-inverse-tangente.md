---
id: va-dem-6
level: defis
skill: va-dem
sheet: position
---

# La courbe de 1/x et ses tangentes

## Statement

Soit $f(x) = 1/x$ pour $x > 0$, et $a > 0$. Montrer que la courbe de $f$ est au-dessus de sa tangente au point d’abscisse $a$.

## Steps

1. $f(a) = 1/a$ et $f'(a) = -1/a^2$ : la tangente a pour équation $y = 1/a - (x - a)/a^2$.
2. On réduit cette équation : $y = 2/a - x/a^2$.
3. On étudie la différence $1/x - 2/a + x/a^2$.
4. On réduit au même dénominateur : $(a^2 - 2ax + x^2)/(a^2x)$.
5. On reconnaît un carré au numérateur : $(x - a)^2/(a^2x)$.
6. Pour $x > 0$, cette différence est positive ou nulle : la courbe est au-dessus de sa tangente.

## Extra

- Comme $f$ est décroissante, sa courbe est en dessous de ses tangentes.

## Comment

La position d’une courbe par rapport à sa tangente ne dépend pas du sens de variation. On étudie toujours le signe de la différence.
