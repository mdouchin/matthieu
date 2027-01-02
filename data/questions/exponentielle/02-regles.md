---
skill: ex-reg
sheet: exp-regles
---

# Règles de calcul

## ex-reg-01

- level: bases
- draw: a = -6..9 ; b = -6..9
- where: a ≠ 0 ; b ≠ 0 ; abs(a + b) > 1 ; a*b ≠ a + b
- question: Écrivez $e^({a}) × e^({b})$ avec une seule exponentielle.
- expect: expo
- answer: e^({a + b})
- wrong: e^({a*b})
- wrong: e^({a - b})
- wrong: 2e^({a + b})
- hint: Dans un produit, on ajoute les exposants.
- solution: Dans un produit, on ajoute les exposants :
- solution: $e^({a}) × e^({b}) = e^({a} + ({b})) = e^({a + b})$

## ex-reg-02

- level: bases
- draw: a = -6..9 ; b = -6..9
- where: a ≠ 0 ; b ≠ 0 ; abs(a - b) > 1 ; abs(b) > 1
- question: Écrivez $e^({a})/e^({b})$ avec une seule exponentielle.
- expect: expo
- answer: e^({a - b})
- wrong: e^({a + b})
- wrong: e^({b - a})
- wrong: -e^({a - b})
- hint: Dans un quotient, on soustrait les exposants.
- solution: Dans un quotient, on soustrait l’exposant du bas :
- solution: $e^({a})/e^({b}) = e^({a} - ({b})) = e^({a - b})$

## ex-reg-03

- level: bases
- draw: a = 2..5 ; n = 2..5 ; t = 0 | 1
- where: a*n ≠ a + n
- question: Écrivez $(e^({if: t = 0 | {a} | {a}x}))^{n}$ avec une seule exponentielle, sans puissance autour.
- expect: expo
- answer: {if: t = 0 | e^({a*n}) | e^({a*n}x)}
- wrong: {if: t = 0 | e^({a + n}) | e^({a + n}x)}
- wrong: {if: t = 0 | e^({a^n}) | e^({a}x^{n})}
- wrong: {if: t = 0 | {n}e^({a}) | {n}e^({a}x)}
- hint: On multiplie l’exposant par {n}.
- solution: Une puissance multiplie l’exposant :
- solution: {if: t = 0 | $(e^{a})^{n} = e^({a} × {n}) = e^({a*n})$ | $(e^({a}x))^{n} = e^({n} × {a}x) = e^({a*n}x)$}

## ex-reg-04

- level: methodes
- draw: a = 1..6 ; b = -7..7 ; c = -5..6 ; d = -7..7
- where: b ≠ 0 ; c ≠ 0 ; d ≠ 0 ; a + c ≠ 0 ; b + d ≠ 0
- question: Simplifiez $e^({a}x + {b}) × e^({c}x + {d})$.
- expect: expo
- answer: e^({a + c}x + {b + d})
- wrong: e^({a + c}x + {b - d})
- wrong: e^({a - c}x + {b + d})
- wrong: 2e^({a + c}x + {b + d})
- hint: Ajoutez les deux exposants, en regroupant les $x$.
- solution: On ajoute les exposants :
- solution: ${a}x + {b} + ({c}x + {d}) = {a + c}x + {b + d}$
- solution: Le résultat est $e^({a + c}x + {b + d})$.

## ex-reg-05

- level: methodes
- draw: a = 1..7 ; b = -7..7 ; c = 1..6 ; d = -7..7
- where: b ≠ 0 ; d ≠ 0 ; a ≠ c ; b ≠ d ; b + d ≠ 0
- question: Simplifiez $e^({a}x + {b})/e^({c}x + {d})$.
- expect: expo
- answer: e^({a - c}x + {b - d})
- wrong: e^({a - c}x + {b + d})
- wrong: e^({a + c}x + {b + d})
- wrong: e^({c - a}x + {d - b})
- hint: Soustrayez tout l’exposant du bas : mettez-le entre parenthèses.
- solution: On soustrait l’exposant du bas, entre parenthèses :
- solution: ${a}x + {b} - ({c}x + {d}) = {a}x + {b} - {c}x - ({d}) = {a - c}x + {b - d}$
- solution: Le résultat est $e^({a - c}x + {b - d})$.

## ex-reg-06

- level: methodes
- draw: a = 2..5 ; n = 2..4 ; b = 1..9
- where: a*n ≠ b ; a + n ≠ b
- question: Simplifiez $(e^({a}x))^{n} × e^(-{b}x)$.
- expect: expo
- answer: e^({a*n - b}x)
- wrong: e^({a + n - b}x)
- wrong: e^({a*n + b}x)
- wrong: e^({n*(a - b)}x)
- hint: La puissance d’abord, puis le produit.
- solution: On commence par la puissance : $(e^({a}x))^{n} = e^({a*n}x)$.
- solution: Puis on ajoute les exposants :
- solution: ${a*n}x - {b}x = {a*n - b}x$
- solution: Le résultat est $e^({a*n - b}x)$.

## ex-reg-07

- level: defis
- draw: a = 1..4 ; b = -5..5 ; n = 2..3 ; c = 1..9 ; d = -5..5
- where: b ≠ 0 ; b ≠ 1 ; d ≠ 0 ; a*n ≠ c ; b*n ≠ d ; b*n + d ≠ 0
- question: Simplifiez $(e^({a}x) × e^({b}))^{n}/e^({c}x + {d})$.
- expect: expo
- answer: e^({a*n - c}x + {b*n - d})
- wrong: e^({a*n - c}x + {b*n + d})
- wrong: e^({a*n - c}x + {b - d})
- wrong: e^({a - c}x + {b*n - d})
- hint: Réunissez la parenthèse, appliquez la puissance, puis divisez.
- solution: Dans la parenthèse : $e^({a}x) × e^({b}) = e^({a}x + {b})$.
- solution: La puissance multiplie tout l’exposant : $e^({a*n}x + {b*n})$.
- solution: On soustrait l’exposant du bas :
- solution: ${a*n}x + {b*n} - ({c}x + {d}) = {a*n - c}x + {b*n - d}$
- solution: Le résultat est $e^({a*n - c}x + {b*n - d})$.

## ex-reg-08

- level: defis
- draw: p = 2..7 ; q = 2..7 ; m = 2..3 ; n = 1..2
- where: p ≠ q ; gcd(p;q) = 1
- question: On donne $exp(a) = {p}$ et $exp(b) = {q}$. Calculez $exp({m}a - {n}b)$.
- expect: number
- answer: {p^m/q^n}
- wrong: {m*p - n*q}
- wrong: {m*p/(n*q)}
- wrong: {p^m - q^n}
- hint: $exp({m}a) = (exp(a))^{m}$.
- solution: Une différence devient un quotient, et un multiple devient une puissance :
- solution: $exp({m}a - {n}b) = exp({m}a)/exp({n}b) = (exp(a))^{m}/(exp(b))^{n}$
- solution: ${p}^{m}/{q}^{n} = {p^m/q^n}$

## ex-reg-09

- level: defis
- draw: a = 2..7 ; b = -7..7 ; c = 1..5
- where: b ≠ 0 ; a ≠ c ; abs(b) > 1
- question: Écrivez $e^({c}x)/(e^({a}x) × e^({b}))$ avec une seule exponentielle.
- expect: expo
- answer: e^({c - a}x + {-b})
- wrong: e^({c - a}x + {b})
- wrong: e^({c + a}x + {b})
- wrong: e^({a - c}x + {b})
- hint: Réunissez d’abord le dénominateur.
- solution: Au dénominateur : $e^({a}x) × e^({b}) = e^({a}x + {b})$.
- solution: On soustrait tout cet exposant :
- solution: ${c}x - ({a}x + {b}) = {c - a}x + {-b}$
- solution: Le résultat est $e^({c - a}x + {-b})$.
