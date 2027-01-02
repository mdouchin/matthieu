---
skill: su-pyt
sheet: python-variables
---

# Variables et calculs en Python

## su-pyt-01

- level: bases
- draw: a = 2..9 ; b = 2..9 ; c = 2..9
- where: b ≠ c
- figure: code: a = {a} | b = {b}*a | print(b + {c})
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {a*b + c}
- wrong: {a*b}
- wrong: {b + c}
- wrong: {a + b + c}
- hint: Quelle valeur la variable `b` contient-elle ?
- solution: La deuxième ligne range un produit dans `b` :
- solution: ${b} × {a} = {a*b}$
- solution: La dernière ligne ajoute {c}, puis affiche le résultat :
- solution: ${a*b} + {c} = {a*b + c}$

## su-pyt-02

- level: bases
- draw: a = 2..9 ; b = 2..9 ; c = 2..5
- question: Quel nombre `print({a} + {b}*{c})` affiche-t-il ?
- expect: number
- answer: {a + b*c}
- wrong: {(a + b)*c}
- wrong: {a + b + c}
- wrong: {a*b*c}
- hint: Quelle opération est prioritaire ?
- solution: La multiplication est prioritaire, comme en mathématiques :
- solution: ${a} + {b} × {c} = {a} + {b*c} = {a + b*c}$

## su-pyt-03

- level: bases
- draw: a = 3..9 ; b = 3..9
- where: a ≠ b
- question: Comment écrit-on ${a}x^2 + {b}x$ en Python ?
- expect: choice
- answer: `{a}*x**2 + {b}*x`
- wrong: `{a}x**2 + {b}x`
- wrong: `{a}*x*2 + {b}*x`
- wrong: `({a}*x)**2 + {b}*x`
- hint: Un signe pour la multiplication, un autre pour la puissance.
- solution: La multiplication s’écrit `*`, et on ne peut pas l’oublier. La puissance s’écrit `**`.
- solution: La puissance est prioritaire : `{a}*x**2` est bien ${a} × x^2$.
- solution: On écrit donc `{a}*x**2 + {b}*x`.

## su-pyt-04

- level: bases
- draw: a = 2..9 ; b = 2..9 ; c = 2 | 3
- figure: code: a = {a} | a = a + {b} | a = {c}*a | print(a)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {c*(a + b)}
- wrong: {a + b}
- wrong: {c*a}
- wrong: {c*a + b}
- hint: Notez la valeur de `a` après chaque ligne.
- solution: Chaque ligne utilise l’ancienne valeur de `a`, puis la remplace :
- solution: ${a} + {b} = {a + b}$
- solution: ${c} × {a + b} = {c*(a + b)}$

## su-pyt-05

- level: methodes
- draw: d = 4..9 ; q = 3..9 ; r = 1..3
- where: q ≠ r
- let: n = d*q + r
- question: Quel nombre `print({n} % {d})` affiche-t-il ?
- expect: number
- answer: {r}
- wrong: {q}
- wrong: {d - r}
- wrong: 0
- hint: Le signe `%` donne le reste de la division entière.
- solution: On écrit la division entière de {n} par {d} :
- solution: ${n} = {d} × {q} + {r}$
- solution: Le reste est {r} : le programme affiche {r}.

## su-pyt-06

- level: methodes
- draw: a = 3..9 ; b = 3..9
- where: a ≠ b ; a*b ≠ 2*(a + b)
- figure: code: a = {a} | b = {b} | p = … | print(p)
- question: Ce programme doit afficher le périmètre d’un rectangle de côtés {a} et {b}. Que met-on à la place des points ?
- expect: choice
- answer: `2*(a + b)`
- wrong: `2*a + b`
- wrong: `a*b`
- wrong: `2(a + b)`
- hint: Le périmètre est le double de la somme des deux côtés.
- solution: Le périmètre est $2 × (a + b)$, et le signe de la multiplication est obligatoire.
- solution: On écrit donc `p = 2*(a + b)`. Le programme affiche {2*(a + b)}.

## su-pyt-07

- level: methodes
- draw: a = 2..9 ; b = 2..9
- where: a ≠ b
- figure: code: a = {a} | b = {b} | a = a + b | b = a + b | print(b)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {a + 2*b}
- wrong: {a + b}
- wrong: {2*a + b}
- wrong: {b}
- hint: À la quatrième ligne, `a` a déjà changé.
- solution: La troisième ligne change `a` :
- solution: ${a} + {b} = {a + b}$
- solution: La quatrième ligne utilise cette *nouvelle* valeur de `a` :
- solution: ${a + b} + {b} = {a + 2*b}$

## su-pyt-08

- level: defis
- draw: a = 2..9 ; b = 2..9
- where: a ≠ b ; a ≠ 2*b ; b ≠ 2*a
- figure: code: a = {a} | b = {b} | a = b | b = a | print(a + b)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {2*b}
- wrong: {a + b}
- wrong: {2*a}
- wrong: {b}
- hint: Après la troisième ligne, que reste-t-il de l’ancienne valeur de `a` ?
- solution: La ligne `a = b` range {b} dans `a` : l’ancienne valeur {a} est perdue.
- solution: La ligne `b = a` range donc {b} dans `b`, qui ne change pas.
- solution: ${b} + {b} = {2*b}$
- solution: Ce programme n’échange pas les deux valeurs. Il faudrait une troisième variable pour garder {a}.

## su-pyt-09

- level: defis
- draw: h = 1..5 ; m = 1..59
- let: t = 60*h + m
- where: h ≠ m
- figure: code: t = {t} | h = t // 60 | m = t % 60 | print(h, m)
- question: Une durée `t` est donnée en minutes. Qu’affiche ce programme ?
- expect: choice
- answer: `{h} {m}`
- wrong: `{m} {h}`
- wrong: `{h + 1} {m}`
- wrong: `{h} {m + 1}`
- hint: Combien d’heures entières y a-t-il dans {t} minutes ?
- solution: `t // 60` donne les heures entières, et `t % 60` les minutes qui restent :
- solution: ${t} = 60 × {h} + {m}$
- solution: Le programme affiche {h}, puis {m} : la durée est de {h} h {m} min.

## su-pyt-19

- level: defis
- draw: a = 2..9 ; b = 2..9
- where: a ≠ b
- figure: code: a = {a} | b = {b} | c = a | a = b | … | print(a, b)
- question: Ce programme doit échanger les valeurs de `a` et de `b`, et donc afficher {b}, puis {a}. Quelle ligne manque ?
- expect: choice
- answer: `b = c`
- wrong: `b = a`
- wrong: `c = b`
- wrong: `a = c`
- hint: Dans quelle variable a-t-on gardé l’ancienne valeur de `a` ?
- solution: La ligne `c = a` garde {a} dans `c`. Ensuite, `a = b` range {b} dans `a`.
- solution: Il reste à ranger dans `b` l’ancienne valeur de `a` : on écrit `b = c`.
