---
skill: de-cou
sheet: lire-derivee
---

# Tangentes et sécantes

## de-cou-01

- level: bases
- draw: a = -4..4 ; y = -5..5 ; s = -4..4
- where: s ≠ 0 ; s ≠ 1 ; s ≠ -1 ; y ≠ 0 ; a ≠ 0
- question: On sait que $f({a}) = {y}$ et $f'({a}) = {s}$. Pour tracer la tangente au point $A({a} ; {y})$, par quel autre point faut-il la faire passer ?
- expect: choice
- answer: $({a + 1} ; {y + s})$
- wrong: $({a + 1} ; {s})$
- wrong: $({a + s} ; {y + 1})$
- wrong: $({a + 1} ; {y - s})$
- hint: Partez de A et avancez de 1 vers la droite.
- solution: La tangente passe par A, et sa pente est $f'({a}) = {s}$.
- solution: Quand on avance de 1, on {if: s > 0 | monte | descend} de ${abs(s)}$ :
- solution: ${a} + 1 = {a + 1}$
- solution: ${y} + ({s}) = {y + s}$
- solution: La tangente passe par le point $({a + 1} ; {y + s})$.

## de-cou-02

- level: methodes
- draw: p = -2..2 ; y = -2..2 ; s = -3..3
- where: p ≠ 0 ; s ≠ 0 ; y ≠ 0 ; y ≠ s ; y ≠ -s
- let: o = y - s*p ; i = y + s*p ; j = s - y*p ; k = -y - s*p
- question: On sait que $f({p}) = {y}$ et $f'({p}) = {s}$. Quelle est la tangente à la courbe de $f$ au point d’abscisse ${p}$ ?
- expect: choice
- answer: curve: {s}x + ({o}) | x: -4..4 | y: -4..4 | points: ({p} ; {y})
- wrong: curve: {-s}x + ({i}) | x: -4..4 | y: -4..4 | points: ({p} ; {y})
- wrong: curve: {y}x + ({j}) | x: -4..4 | y: -4..4 | points: ({p} ; {s})
- wrong: curve: {s}x + ({k}) | x: -4..4 | y: -4..4 | points: ({p} ; {-y})
- solution: La tangente passe par le point de la courbe d’abscisse ${p}$ : $({p} ; {y})$.
- solution: Sa pente est $f'({p}) = {s}$ : quand on avance de 1, elle {if: s > 0 | monte | descend} de ${abs(s)}$.
- solution: Une seule droite a ce point et cette pente.

## de-cou-03

- level: methodes
- draw: a = 1/2 | -1/2 ; m = -1..1
- let: p = m - 2 ; q = m ; r = m + 2 ; k = -2*a
- question: Trois points sont marqués sur la courbe de $f$. En laquelle de ces abscisses $f'(x)$ est-il le plus grand ?
- figure: curve: {a}(x - ({m}))^2 + {k} | x: -5..5 | y: -5..5 | points: ({p} ; {4*a + k}) ({q} ; {k}) ({r} ; {4*a + k}) | numbers
- expect: choice
- answer: {if: a > 0 | {r} | {p}}
- wrong: {if: a > 0 | {p} | {r}}
- wrong: {q}
- hint: Comparez les pentes des trois tangentes, avec leur signe.
- solution: On imagine les trois tangentes.
- solution: En ${p}$, la courbe {if: a > 0 | descend | monte} : la pente est {if: a > 0 | négative | positive}.
- solution: En ${q}$, la tangente est horizontale : la pente est nulle.
- solution: En ${r}$, la courbe {if: a > 0 | monte | descend} : la pente est {if: a > 0 | positive | négative}.
- solution: La plus grande pente est positive : elle est en ${if: a > 0 | {r} | {p}}$.

## de-cou-04

- level: bases
- sheet: taux
- draw: a = 1 | -1 ; m = -1..1 ; p = -3..1 ; d = 2 | 3 ; k = -2..2
- where: abs(a*(p-m)^2 + k) ≤ 4 ; abs(a*(p+d-m)^2 + k) ≤ 4 ; 2*p + d - 2*m ≠ 0
- let: q = p + d ; y = a*(p-m)^2 + k ; z = a*(q-m)^2 + k ; s = a*(p + q - 2*m) ; o = y - s*p
- question: La droite est la sécante qui passe par les deux points marqués. Quel est le taux de variation de $f$ entre ${p}$ et ${q}$ ?
- figure: curve: {a}(x - ({m}))^2 + {k} & {s}x + ({o}) | x: -5..5 | y: -5..5 | points: ({p} ; {y}) ({q} ; {z}) | numbers
- expect: number
- answer: {s}
- wrong: {-s}
- wrong: {s*d}
- wrong: {s + 1}
- hint: C’est la pente de la sécante.
- solution: On lit les deux points : $({p} ; {y})$ et $({q} ; {z})$.
- solution: Le taux de variation est la pente de la sécante :
- solution: $({z} - ({y}))/({q} - ({p})) = {z - y}/{d} = {s}$

## de-cou-05

- level: defis
- draw: a = -4..5 ; m = -4..4 ; d = 1..4
- where: m ≠ 0 ; a ≠ 0 ; a - d ≠ 0 ; abs(m) ≠ 1
- let: r = a - d ; y = m*d
- question: La tangente à la courbe de $f$ au point $A({a} ; {y})$ coupe l’axe des abscisses en ${r}$. Que vaut $f'({a})$ ?
- expect: number
- answer: {m}
- wrong: {-m}
- wrong: {y}
- wrong: {1/m}
- hint: Vous connaissez deux points de la tangente.
- solution: La tangente passe par $A({a} ; {y})$ et par $B({r} ; 0)$.
- solution: $f'({a})$ est sa pente :
- solution: $f'({a}) = ({y} - 0)/({a} - ({r})) = {y}/{d} = {m}$

## de-cou-06

- level: defis
- sheet: non-derivable
- draw: a = -3..3 ; b = -3..1 ; t = 1 | -1
- where: a ≠ 0 ; a ≠ b ; b ≠ 0
- question: En quelle abscisse la fonction $f$ n’est-elle pas dérivable ?
- figure: curve: {t}abs(x - ({a})) + ({b}) | x: -5..5 | y: -5..5 | numbers
- expect: number
- answer: {a}
- wrong: {b}
- wrong: {-a}
- wrong: 0
- hint: Cherchez le point où la courbe n’a pas de tangente.
- solution: La courbe fait un angle : en ce point, elle n’a pas de tangente.
- solution: À gauche, la pente est ${-t}$. À droite, elle est ${t}$.
- solution: On lit l’abscisse de ce point : ${a}$.
