---
skill: lo-ega
sheet: lo-egalites
---

# Égalités et lettres

## lo-ega-01

- level: bases
- draw: k = 2..9 ; m = 2..9
- question: Laquelle est une *identité*, vraie pour tout réel $x$ ?
- expect: choice
- answer: ${k}(x + {m}) = {k}x + {k*m}$
- wrong: ${k}(x + {m}) = {k}x + {m}$
- wrong: $(x + {m})^2 = x^2 + {m^2}$
- wrong: ${k}x + {m} = {k + m}x$
- hint: Développez, ou essayez avec $x = 2$.
- solution: On développe : ${k}(x + {m}) = {k}x + {k} × {m} = {k}x + {k*m}$. C’est vrai pour tout réel $x$.
- solution: Les autres ne sont vraies que pour certaines valeurs, ou jamais. Par exemple, il manque ${2*m}x$ dans $x^2 + {m^2}$.

## lo-ega-02

- level: bases
- draw: t = 0..2 ; a = 2..9 ; b = 1..9
- question: {if: t = 0 | Dans « $f$ est la fonction définie par $f(x) = {a}x + {b}$ » | {if: t = 1 | Dans « résoudre l’équation ${a}x + {b} = 0$ » | Dans « résoudre l’équation $mx + {b} = 0$, d’inconnue $x$ »}}, quel est le rôle de ${if: t = 2 | m | x}$ ?
- expect: choice
- answer: {if: t = 0 | une variable | {if: t = 1 | une inconnue | un paramètre}}
- wrong: {if: t = 0 | une inconnue | {if: t = 1 | un paramètre | une inconnue}}
- wrong: {if: t = 2 | une variable | {if: t = 0 | un paramètre | une fonction}}
- hint: La cherche-t-on ? Prend-elle toutes les valeurs ? Est-elle fixée ?
- solution: {if: t = 0 | $x$ peut prendre toutes les valeurs réelles : c’est une variable. | {if: t = 1 | On cherche les valeurs de $x$ qui rendent l’égalité vraie : c’est une inconnue. | $m$ est un nombre fixé, mais on ne dit pas lequel : c’est un paramètre.}}

## lo-ega-03

- level: bases
- draw: k = 2..9 ; j = 1..5
- question: Quelle valeur de $x$ montre que $(x + {k})^2 = x^2 + {k^2}$ n’est *pas* une identité ?
- expect: choice
- answer: $x = {j}$
- wrong: $x = 0$
- wrong: aucune : c’est une identité
- hint: Calculez les deux membres pour chaque valeur.
- solution: Pour $x = {j}$, les deux membres sont différents :
- solution: $({j} + {k})^2 = {(j + k)^2}$
- solution: ${j}^2 + {k^2} = {j^2 + k^2}$
- solution: Pour $x = 0$, ils sont égaux : cela ne prouve rien.

## lo-ega-04

- level: methodes
- draw: a = 1..9 ; c = 1..9
- where: a ≠ c
- let: b = a + c
- question: $m$ est un réel non nul. Quelle est la solution de l’équation $mx + {a} = {b}$, d’inconnue $x$ ?
- expect: choice
- answer: $x = {c}/m$
- wrong: $x = {c}m$
- wrong: $x = {c} - m$
- wrong: $x = {b}/m - {a}$
- hint: Faites comme si $m$ était un nombre connu.
- solution: $mx = {b} - {a} = {c}$
- solution: $m$ n’est pas nul : on peut diviser par $m$. La solution est $x = {c}/m$.
- solution: Elle dépend du paramètre $m$.

## lo-ega-05

- level: methodes
- draw: a = 1..9 ; b = 1..9
- where: a ≠ b
- question: Pour tout réel $x$, $(x + {a})(x - {b}) = x^2 + cx - {a*b}$. Quelle est la valeur de $c$ ?
- expect: number
- answer: {a - b}
- wrong: {b - a}
- wrong: {a + b}
- wrong: {-a*b}
- hint: Développez le membre de gauche.
- solution: On développe : $(x + {a})(x - {b}) = x^2 - {b}x + {a}x - {a*b}$.
- solution: Le coefficient de $x$ est ${a} - {b} = {a - b}$ : c’est $c$, car l’égalité est vraie pour tout $x$.

## lo-ega-06

- level: methodes
- draw: r = -5..5 ; s = -5..5
- where: r ≠ 0 ; s ≠ 0 ; r ≠ s ; r + s ≠ 0
- question: {r} est une solution de l’équation $x^2 + mx + {r*s} = 0$, d’inconnue $x$. Calculez le paramètre $m$.
- expect: number
- answer: {-r - s}
- wrong: {r + s}
- wrong: {s}
- wrong: {-r - r*s}
- hint: Remplacez $x$ par ${r}$ : il ne reste que $m$ à trouver.
- solution: On remplace $x$ par ${r}$ : ${r^2} + ({r})m + ({r*s}) = 0$.
- solution: $({r})m = -({r^2}) - ({r*s}) = {-r^2 - r*s}$
- solution: $m = ({-r^2 - r*s})/({r}) = {-r - s}$

## lo-ega-07

- level: defis
- draw: a = 2..12 ; b = 1..9 ; c = 1..9
- where: b ≠ c
- question: Pour quelle valeur du paramètre $m$ l’équation ${a}x + {b} = mx + {c}$, d’inconnue $x$, n’a-t-elle *aucune* solution ?
- expect: number
- answer: {a}
- wrong: 0
- wrong: {-a}
- wrong: {c - b}
- hint: Regroupez les termes en $x$. Quand ne peut-on pas diviser ?
- solution: L’équation équivaut à $({a} - m)x = {c} - {b} = {c - b}$.
- solution: Si $m ≠ {a}$, on divise par ${a} - m$ : il y a une solution.
- solution: Si $m = {a}$, l’équation devient $0x = {c - b}$ : c’est impossible. La valeur cherchée est {a}.

## lo-ega-08

- level: defis
- draw: a = -5..6 ; b = -5..6
- where: a ≠ b ; a + b ≠ 0 ; a*b ≠ 0
- let: p = a + b ; q = a - b
- question: Pour tout réel $x$, $a(x + 1) + b(x - 1) = {p}x + ({q})$. Calculez $a$.
- expect: number
- answer: {a}
- wrong: {b}
- wrong: {p}
- wrong: {p + q}
- hint: Développez le membre de gauche, puis comparez les coefficients. Ou choisissez une valeur de $x$ qui fait disparaitre $b$.
- solution: L’égalité est vraie pour tout $x$, donc pour $x = 1$. Le terme $b(x - 1)$ disparait :
- solution: $2a = {p} + ({q}) = {p + q}$
- solution: $a = {p + q}/2 = {a}$

## lo-ega-09

- level: defis
- draw: b = 2..9 ; c = 2..9
- where: b ≠ c
- question: $m$ est un paramètre différent de {b}. L’équation $mx - {b}x = {c}m - {b*c}$, d’inconnue $x$, a une solution qui ne dépend pas de $m$. Laquelle ?
- expect: number
- answer: {c}
- wrong: {b}
- wrong: {b*c}
- wrong: {-c}
- hint: Factorisez chaque membre.
- solution: On factorise : $(m - {b})x = {c}(m - {b})$.
- solution: $m ≠ {b}$, donc $m - {b}$ n’est pas nul : on divise les deux membres par $m - {b}$.
- solution: La solution est {c}.
