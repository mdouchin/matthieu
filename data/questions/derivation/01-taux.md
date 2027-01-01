---
skill: de-tau
sheet: taux
---

# Taux de variation

## de-tau-01

- level: bases
- draw: a = 1 | 2 | 3 | -1 | -2 ; c = -5..5 ; p = -3..4 ; d = 1..4
- where: c ≠ 0 ; 2*p + d ≠ 0 ; p ≠ 0 ; p + d ≠ 0
- let: q = p + d ; y = a*p^2 + c ; z = a*q^2 + c
- question: Soit $f(x) = {a}x^2 + {c}$. Calculez le taux de variation de $f$ entre ${p}$ et ${q}$.
- expect: number
- answer: {a*(p+q)}
- wrong: {z - y}
- wrong: {-a*(p+q)}
- wrong: {a*(p+q) + 1}
- hint: On divise la variation des images par la variation de $x$.
- solution: On calcule les deux images :
- solution: $f({p}) = {a} × ({p})^2 + ({c}) = {y}$
- solution: $f({q}) = {a} × ({q})^2 + ({c}) = {z}$
- solution: On divise la variation de $f(x)$ par celle de $x$ :
- solution: $(f({q}) - f({p}))/({q} - ({p})) = ({z} - ({y}))/({q} - ({p})) = {z-y}/{d} = {a*(p+q)}$

## de-tau-02

- level: bases
- draw: p = -4..3 ; d = 1..4 ; y = -6..6 ; m = -4..4
- where: m ≠ 0 ; d ≠ m ; y ≠ 0
- let: q = p + d ; z = y + m*d
- question: Une courbe passe par $A({p} ; {y})$ et $B({q} ; {z})$. Quelle est la pente de la sécante $(AB)$ ?
- expect: number
- answer: {m}
- wrong: {-m}
- wrong: {m*d}
- wrong: {m + 1}
- hint: La pente est la différence des ordonnées, divisée par la différence des abscisses.
- solution: $m = (y_B - y_A)/(x_B - x_A)$
- solution: $m = ({z} - ({y}))/({q} - ({p})) = {m*d}/{d} = {m}$
- solution: La pente de la sécante est ${m}$. C’est aussi le taux de variation entre ${p}$ et ${q}$.

## de-tau-03

- level: bases
- draw: a = 2..9
- question: Quelle expression donne le taux de variation de $f$ entre ${a}$ et ${a} + h$ ?
- expect: choice
- answer: $(f({a} + h) - f({a}))/h$
- wrong: $(f({a} + h) - f({a}))/{a}$
- wrong: $(f(h) - f({a}))/h$
- wrong: $f({a} + h) - f({a})$
- solution: Les images sont $f({a})$ et $f({a} + h)$. Leur différence est $f({a} + h) - f({a})$.
- solution: La variation de $x$ est :
- solution: $({a} + h) - {a} = h$
- solution: On divise la première par la seconde : $(f({a} + h) - f({a}))/h$.

## de-tau-04

- level: methodes
- draw: k = 1 | 2 | 3 ; b = -5..5 ; a = -3..4
- where: a ≠ 0 ; b ≠ 0 ; 2*k*a + b ≠ 0
- let: m = 2*k*a + b
- question: Soit $f(x) = {k}x^2 + {b}x$. Exprimez en fonction de $h$ le taux de variation de $f$ entre ${a}$ et ${a} + h$. Simplifiez.
- expect: function
- answer: {m} + {k}h
- wrong: {m}h + {k}h^2
- wrong: {m} + {2*k}h
- wrong: {2*k*a} + {k}h
- hint: Développez $f({a} + h)$, puis retirez $f({a})$. Il reste $h$ en facteur.
- solution: On développe $f({a} + h)$ :
- solution: $f({a} + h) = {k}({a} + h)^2 + ({b})({a} + h) = {k}({a^2} + ({2*a})h + h^2) + ({a*b}) + ({b})h = {k*a^2 + a*b} + {m}h + {k}h^2$
- solution: On calcule $f({a})$ :
- solution: $f({a}) = {k} × ({a})^2 + ({b}) × ({a}) = {k*a^2 + a*b}$
- solution: On soustrait, puis on divise par $h$ :
- solution: $f({a} + h) - f({a}) = {m}h + {k}h^2 = h({m} + {k}h)$
- solution: $(f({a} + h) - f({a}))/h = {m} + {k}h$

## de-tau-05

- level: methodes
- draw: k = 1..6 ; p = 1..4 ; d = 1..3
- let: q = p + d
- question: Soit $f(x) = {k}/x$. Calculez le taux de variation de $f$ entre ${p}$ et ${q}$.
- expect: number
- answer: {-k/(p*q)}
- wrong: {k/(p*q)}
- wrong: {-k*d/(p*q)}
- wrong: {-k/p^2}
- hint: Réduisez $f({q}) - f({p})$ au même dénominateur.
- solution: On calcule la différence des images :
- solution: $f({q}) - f({p}) = {k}/{q} - {k}/{p} = ({k*p} - {k*q})/{p*q} = {-k*d}/{p*q}$
- solution: On divise par ${q} - {p} = {d}$ :
- solution: $({-k*d}/{p*q})/{d} = {-k}/{p*q} = {-k/(p*q)}$

## de-tau-06

- level: defis
- draw: a = 2..7
- question: Soit $f(x) = 1/x$. Exprimez en fonction de $h$ le taux de variation de $f$ entre ${a}$ et ${a} + h$. Simplifiez.
- expect: function
- answer: -1/({a}({a} + h))
- wrong: 1/({a}({a} + h))
- wrong: -h/({a}({a} + h))
- wrong: -1/({a} + h)
- hint: Réduisez $1/({a} + h) - 1/{a}$ au même dénominateur.
- solution: On réduit la différence au même dénominateur :
- solution: $1/({a} + h) - 1/{a} = ({a} - ({a} + h))/({a}({a} + h)) = -h/({a}({a} + h))$
- solution: On divise par $h$, qui n’est pas nul :
- solution: $(f({a} + h) - f({a}))/h = -1/({a}({a} + h))$

## de-tau-07

- level: bases
- draw: p = 1..3 ; d = 2..4 ; v = 12..20 ; y = 5..20
- let: q = p + d ; z = y + v*d
- question: Un cycliste a parcouru ${y}$ km au bout de ${p}$ h, et ${z}$ km au bout de ${q}$ h. Quelle est sa vitesse moyenne entre ces deux instants, en km/h ?
- expect: number
- answer: {v}
- wrong: {v*d}
- wrong: {z/q}
- wrong: {v + 2}
- hint: Une vitesse moyenne est un taux de variation de la distance.
- solution: La vitesse moyenne est la distance parcourue, divisée par la durée :
- solution: $({z} - {y})/({q} - {p}) = {z-y}/{d} = {v}$
- solution: Sa vitesse moyenne est de ${v}$ km/h.

## de-tau-08

- level: defis
- draw: a = 2..9
- question: Soit $f(x) = √x$. À quoi est égal son taux de variation entre ${a}$ et ${a} + h$ ?
- expect: choice
- answer: $1/(√({a} + h) + √{a})$
- wrong: $1/(√({a} + h) - √{a})$
- wrong: $√h/h$
- wrong: $h/(√({a} + h) + √{a})$
- hint: Multipliez le haut et le bas par $√({a} + h) + √{a}$.
- solution: Le taux de variation est :
- solution: $(√({a} + h) - √{a})/h$
- solution: On multiplie le haut et le bas par $√({a} + h) + √{a}$. En haut, on reconnaît $(a - b)(a + b) = a^2 - b^2$ :
- solution: $(√({a} + h) - √{a})(√({a} + h) + √{a}) = ({a} + h) - {a} = h$
- solution: Le taux est donc $h/(h(√({a} + h) + √{a}))$. On simplifie par $h$ :
- solution: $1/(√({a} + h) + √{a})$

## de-tau-09

- level: methodes
- draw: a = 2..9
- question: Pour $f(x) = x^2$, un élève calcule le taux de variation entre {a} et ${a} + h$. Il écrit $({a} + h)^2 = {a^2} + h^2$, et trouve $h$. Quelle est son erreur ?
- expect: choice
- answer: il manque le double produit, ${2*a}h$
- wrong: il fallait diviser par {a}, et non par $h$
- wrong: il ne fallait pas soustraire $f({a})$
- wrong: aucune, le taux est bien $h$
- hint: Développez $(a + b)^2$.
- solution: L’identité $(a + b)^2 = a^2 + 2ab + b^2$ donne :
- solution: $({a} + h)^2 = {a^2} + {2*a}h + h^2$
- solution: Le taux de variation est donc :
- solution: $({a^2} + {2*a}h + h^2 - {a^2})/h = {2*a} + h$
