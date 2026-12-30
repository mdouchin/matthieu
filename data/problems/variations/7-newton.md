---
id: va-prb-7
level: defis
skill: va-prb
sheet: newton
draw: a = 2..5 ; d = -3..3
where: d ≠ 0 ; a^2 + d > 1 ; abs(d) ≤ a
let: n = a^2 + d ; y = -d ; b = 2*a ; x = a + d/(2*a)
---

# La méthode de Newton

On cherche une valeur approchée de $√{n}$. C’est la solution positive de $f(x) = 0$, avec $f(x) = x^2 - {n}$. On part de ${a}$, et on suit la tangente jusqu’à l’axe des abscisses.

## Question

- question: Calculez $f({a})$.
- expect: number
- answer: {y}
- wrong: {-y}
- wrong: {a^2 + n}
- wrong: 0
- solution: $f({a}) = {a}^2 - {n} = {a^2} - {n} = {y}$

## Question

- question: Calculez $f'({a})$.
- expect: number
- answer: {b}
- wrong: {a}
- wrong: {b - n}
- wrong: {a^2}
- solution: $f'(x) = 2x$, donc :
- solution: $f'({a}) = 2 × {a} = {b}$

## Question

- question: Donnez l’équation réduite de la tangente au point d’abscisse ${a}$.
- expect: line
- answer: {b}x + {y - a*b}
- wrong: {b}x + {y}
- wrong: {b}x + {a*b}
- wrong: {a}x + {y - a*b}
- hint: $y = f(a) + f'(a)(x - a)$.
- solution: $y = {y} + {b}(x - {a}) = {y} + {b}x - {a*b} = {b}x + {y - a*b}$

## Question

- question: En quelle abscisse cette tangente coupe-t-elle l’axe des abscisses ? Donnez la valeur exacte.
- expect: number
- answer: {x}
- wrong: {a - d/(2*a)}
- wrong: {a + d/a}
- wrong: {a + d}
- solution: On résout :
- solution: ${b}x + {y - a*b} = 0$
- solution: $x = {a*b - y}/{b} = {x}$
- solution: C’est une valeur approchée de $√{n}$, bien meilleure que ${a}$.

## Question

- question: Pour faire mieux encore, que faut-il faire ?
- expect: choice
- answer: Recommencer avec la tangente au point d’abscisse ${x}$.
- wrong: Recommencer avec la tangente au point d’abscisse ${a + 1}$.
- wrong: Prendre la moyenne entre ${a}$ et ${n}$.
- wrong: Rien : cette valeur est exacte.
- solution: On repart du nombre trouvé, et on suit la nouvelle tangente.
- solution: Chaque étape rapproche beaucoup de $√{n}$ : c’est la méthode de Newton.
