---
skill: su-lec
sheet: nuage
---

# Nuages de points

## su-lec-01

- level: bases
- draw: a = 1..6 ; b = 1..6 ; c = 1..6 ; d = 1..6 ; p = 1..6 ; k = 1..3
- where: a ≠ b ; b ≠ c ; c ≠ d ; d ≠ p ; a ≠ c ; b ≠ d
- figure: cloud: {a} ; {b} ; {c} ; {d} ; {p} | y: 0..7
- question: Le nuage représente une suite $u$. Lisez $u_{k}$.
- expect: number
- answer: {if: k = 1 | {b} | {if: k = 2 | {c} | {d}}}
- wrong: {if: k = 1 | {a} | {if: k = 2 | {b} | {c}}}
- wrong: {if: k = 1 | {c} | {if: k = 2 | {d} | {p}}}
- hint: Cherchez le point d’abscisse {k}.
- solution: On cherche {k} sur l’axe horizontal. On lit la hauteur du point :
- solution: $u_{k} = {if: k = 1 | {b} | {if: k = 2 | {c} | {d}}}$

## su-lec-02

- level: bases
- draw: a = 1..5 ; b = 1..5 ; c = 1..5 ; d = 1..5 ; k = 0..4
- where: a ≠ b ; b ≠ c ; c ≠ d
- figure: cloud: {if: k = 0 | 6 | {a}} ; {if: k = 1 | 6 | {b}} ; {if: k = 2 | 6 | {c}} ; {if: k = 3 | 6 | {d}} ; {if: k = 4 | 6 | {a}} | y: 0..7
- question: Le nuage représente une suite $u$. Pour quel rang $n$ a-t-on $u_n = 6$ ?
- expect: number
- answer: {k}
- wrong: {k+1}
- wrong: 6
- hint: Le terme se lit sur l’axe vertical, le rang sur l’axe horizontal.
- solution: On cherche le point de hauteur 6. Son abscisse est {k} : c’est $u_{k}$.

## su-lec-03

- level: bases
- draw: a = 2..6 ; b = 1..9 ; k = 2..6
- question: Soit $u_n = {a}n + {b}$. Quel point est sur le nuage de cette suite ?
- expect: choice
- answer: $({k} ; {a*k+b})$
- wrong: $({a*k+b} ; {k})$
- wrong: $({k} ; {a*k})$
- wrong: $({k} ; {a*(k+1)+b})$
- hint: L’abscisse est le rang.
- solution: Le point de rang {k} a pour coordonnées $({k} ; u_{k})$ :
- solution: $u_{k} = {a} × {k} + {b} = {a*k+b}$
- solution: Le point est $({k} ; {a*k+b})$.

## su-lec-04

- level: methodes
- sheet: arithmetique
- draw: a = 1..3 ; r = 1..2
- figure: cloud: {a} ; {a+r} ; {a+2*r} ; {a+3*r} | y: 0..10
- question: Quelle suite ce nuage peut-il représenter ?
- expect: choice
- answer: $u_n = {a} + {r}n$
- wrong: $u_n = {a+r} + {r}n$
- wrong: $u_n = {a} + {r+1}n$
- wrong: $u_n = {a} + n^2$
- hint: Lisez $u_0$, puis la raison.
- solution: Les points sont alignés : la suite peut être arithmétique. On lit $u_0 = {a}$ et $u_1 = {a+r}$.
- solution: La raison est ${a+r} - {a} = {r}$. Donc $u_n = {a} + {r}n$.

## su-lec-05

- level: methodes
- draw: a = 1 | 2 ; r = 1 | 2
- question: Quel nuage représente la suite $u_n = {a} + {r}n$ ?
- expect: choice
- answer: cloud: {a} ; {a+r} ; {a+2*r} ; {a+3*r} | y: 0..9
- wrong: cloud: {r} ; {r+a+1} ; {r+2*a+2} ; 8 | y: 0..9
- wrong: cloud: {a+r} ; {a+2*r} ; {a+3*r} ; {a+3*r+1} | y: 0..9
- wrong: cloud: {a+3*r} ; {a+2*r} ; {a+r} ; {a} | y: 0..9
- hint: Calculez $u_0$, $u_1$ et $u_2$.
- solution: On calcule les premiers termes : $u_0 = {a}$, $u_1 = {a+r}$, $u_2 = {a+2*r}$ et $u_3 = {a+3*r}$.
- solution: Le bon nuage passe par $(0 ; {a})$, puis monte de {r} à chaque pas.

## su-lec-06

- level: methodes
- sheet: sens-variation
- draw: a = 1..3 ; b = 1..3 ; s = 1 | 2 | 3
- figure: {if: s = 1 | cloud: {a} ; {a+1} ; {a+2} ; {a+4} ; {a+5} | {if: s = 2 | cloud: {a+5} ; {a+4} ; {a+2} ; {a+1} ; {a} | cloud: {a} ; {a+4} ; {a+1} ; {a+3} ; {a+2}}} | y: 0..9
- question: D’après ce nuage, que semble être la suite ?
- expect: choice
- answer: {if: s = 1 | croissante | {if: s = 2 | décroissante | ni croissante, ni décroissante}}
- wrong: {if: s = 1 | décroissante | croissante}
- wrong: {if: s = 3 | décroissante | ni croissante, ni décroissante}
- solution: On suit les points de gauche à droite.
- solution: {if: s = 1 | Chaque point est plus haut que le précédent : la suite semble croissante. | {if: s = 2 | Chaque point est plus bas que le précédent : la suite semble décroissante. | Les points montent, puis descendent, puis remontent : elle n’est ni croissante, ni décroissante.}}

## su-lec-07

- level: defis
- draw: a = 1 | 2 ; b = -1 | 1
- let: c = 2*a + b ; d = 2*c + b
- where: d < 12 ; c ≠ a
- figure: cloud: {a} ; {c} ; {d} | y: 0..12
- question: Quelle relation ce nuage peut-il représenter ?
- expect: choice
- answer: $u_(n+1) = 2u_n + {b}$
- wrong: $u_(n+1) = 2u_n + {-b}$
- wrong: $u_(n+1) = u_n + {c-a}$
- wrong: $u_(n+1) = 3u_n$
- hint: Lisez les trois termes, puis essayez chaque relation.
- solution: On lit $u_0 = {a}$, $u_1 = {c}$ et $u_2 = {d}$. On essaie $u_(n+1) = 2u_n + {b}$ :
- solution: $u_1 = 2 × {a} + ({b}) = {c}$
- solution: $u_2 = 2 × {c} + ({b}) = {d}$
- solution: Cette relation donne les bons termes. Les autres se trompent sur $u_1$ ou sur $u_2$.

## su-lec-08

- level: defis
- sheet: limite
- draw: b = 1..5 ; s = 1 | -1 ; d = 2..4
- where: b + s*d ≥ 0 ; b + s*d ≤ 8
- figure: cloud: {b + s*d} ; {b + s*d/2} ; {b + s*d/4} ; {b + s*d/8} ; {b + s*d/16} ; {b + s*d/32} ; {b + s*d/64} | y: 0..9
- question: D’après ce nuage, quelle semble être la limite de la suite ?
- expect: number
- answer: {b}
- wrong: {b + s*d}
- wrong: {b + 1}
- wrong: 0
- hint: De quelle hauteur les points se rapprochent-ils ?
- solution: Les points se rapprochent de plus en plus de la hauteur {b}.
- solution: La limite semble être {b}.

## su-lec-09

- level: defis
- draw: a = 1 | 2 ; b = 1..3
- figure: cloud: {b} ; {b+a} ; {b+4*a} | y: 0..12
- question: Quelle suite ce nuage peut-il représenter ?
- expect: choice
- answer: $u_n = {b} + {a}n^2$
- wrong: $u_n = {b} + {a}n$
- wrong: $u_n = {b} + {2*a}n$
- wrong: $u_n = {b} + {3*a}n - {2*a}n^2$
- hint: Une formule doit donner les trois points, et non un ou deux.
- solution: On lit $u_0 = {b}$, $u_1 = {b+a}$ et $u_2 = {b+4*a}$.
- solution: On essaie $u_n = {b} + {a}n^2$ :
- solution: $u_1 = {b} + {a} × 1^2 = {b+a}$
- solution: $u_2 = {b} + {a} × 2^2 = {b+4*a}$
- solution: Les trois points conviennent. Chacune des autres formules se trompe sur $u_1$ ou sur $u_2$.

## su-lec-10

- level: methodes
- draw: a = 1..6 ; b = 1..6 ; c = 1..6 ; d = 1..6 ; k = 1..6
- where: a ≠ b ; b ≠ c ; c ≠ d ; b ≠ 2 ; a ≠ c ; b ≠ d ; b ≠ k ; d ≠ k
- figure: cloud: {a} ; {b} ; {c} ; {d} ; {k} | y: 0..7
- question: Sur ce nuage, un élève lit $u_2 = {b}$. Quelle est son erreur ?
- expect: choice
- answer: il a pris le deuxième point, qui est $u_1$
- wrong: il a lu l’abscisse au lieu de la hauteur
- wrong: il a compté à partir de la droite
- wrong: aucune, sa lecture est juste
- hint: Quelle est l’abscisse du premier point ?
- solution: Le premier point a pour abscisse 0 : c’est $u_0$. Le deuxième est donc $u_1 = {b}$.
- solution: Pour $u_2$, on prend le point d’abscisse 2 : $u_2 = {c}$.

## su-lec-11

- level: methodes
- draw: a = 2..6 ; b = -8..9 ; k = 3..8
- where: b ≠ 0
- let: v = a*k + b
- question: Soit $u_n = {a}n + b$. Le point $({k} ; {v})$ est sur le nuage de cette suite. Que vaut $b$ ?
- expect: number
- answer: {b}
- wrong: {v}
- wrong: {v - k}
- wrong: {k - a*v}
- hint: Le point donne le rang, puis le terme.
- solution: Le point $({k} ; {v})$ dit que $u_{k} = {v}$ :
- solution: ${a} × {k} + b = {v}$
- solution: $b = {v} - {a*k} = {b}$

## su-lec-12

- level: defis
- draw: p = 1..3 ; d = 1 | 2 ; k = 2 | 3
- let: q = p + d ; s = q + k*d ; b = q - k*p
- where: s ≤ 11 ; b ≠ 0
- figure: cloud: {p} ; {q} ; {s} | y: 0..12
- question: Ce nuage montre les trois premiers termes d’une suite telle que $u_(n+1) = au_n + b$. Que vaut $a$ ?
- expect: number
- answer: {k}
- wrong: {d}
- wrong: {k+1}
- wrong: {b}
- hint: Écrivez la relation pour $u_1$, puis pour $u_2$. Soustrayez les deux égalités.
- solution: On lit $u_0 = {p}$, $u_1 = {q}$ et $u_2 = {s}$. On écrit la relation deux fois :
- solution: ${p}a + b = {q}$
- solution: ${q}a + b = {s}$
- solution: On soustrait : $b$ s’élimine.
- solution: ${if: d = 1 | a | 2a} = {s} - {q} = {k*d}$
- solution: Donc $a = {k}$.
