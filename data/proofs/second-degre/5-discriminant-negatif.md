---
id: sd-dem-5
level: defis
skill: sd-dem
sheet: signe
---

# Quand le discriminant est négatif

## Statement

Soit $f(x) = ax^2 + bx + c$ avec $a > 0$ et $Δ < 0$. Montrer que $f(x) > 0$ pour tout réel $x$.

## Steps

1. On part de la forme canonique : $f(x) = a((x + b/(2a))^2 - Δ/(4a^2))$.
2. Pour tout réel $x$, $(x + b/(2a))^2 ≥ 0$.
3. Comme $Δ < 0$ et $4a^2 > 0$, on a $-Δ/(4a^2) > 0$.
4. La parenthèse est la somme d’un nombre positif ou nul et d’un nombre strictement positif : elle est strictement positive.
5. On la multiplie par $a > 0$ : $f(x) > 0$ pour tout réel $x$.

## Extra

- Comme $Δ < 0$, on a $-Δ/(4a^2) < 0$.

## Order

- 1 2 3 4 5
- 1 3 2 4 5

## Comment

Si $a$ était négatif, la dernière étape donnerait $f(x) < 0$ : dans tous les cas, $f(x)$ a le signe de $a$.
