---
skill: lo-ope
sheet: lo-operations
---

# Réunion, intersection, complémentaire

## lo-ope-01

- level: bases
- draw: a = 1..9 ; p = 1 | 2 ; q = 3 | 4 ; r = 5 | 6 | 7
- question: Soit $A = \{{a} ; {a + p} ; {a + q} ; {a + r}\}$ et $B = \{{a + p} ; {a + r} ; {a + r + 2}\}$. Donnez les éléments de $A ∩ B$.
- expect: elements
- answer: {a + p} ; {a + r}
- wrong: {a} ; {a + p} ; {a + q} ; {a + r} ; {a + r + 2}
- wrong: {a} ; {a + q}
- wrong: {a + p}
- hint: On garde ce qui est dans les deux ensembles à la fois.
- solution: {a + p} et {a + r} sont dans $A$ et dans $B$. Aucun autre nombre n’est dans les deux.
- solution: $A ∩ B = \{{a + p} ; {a + r}\}$

## lo-ope-02

- level: bases
- draw: a = 1..9 ; p = 1 | 2 ; q = 3 | 4 ; r = 5 | 6 | 7
- question: Soit $A = \{{a} ; {a + q} ; {a + r}\}$ et $B = \{{a + p} ; {a + q}\}$. Donnez les éléments de $A ∪ B$.
- expect: elements
- answer: {a} ; {a + p} ; {a + q} ; {a + r}
- wrong: {a + q}
- wrong: {a} ; {a + p} ; {a + r}
- wrong: {a} ; {a + r}
- hint: On réunit tout, sans répéter.
- solution: On prend les éléments de $A$, puis ceux de $B$ qui n’y sont pas encore.
- solution: {a + q} est dans les deux : on ne l’écrit qu’une fois.
- solution: $A ∪ B = \{{a} ; {a + p} ; {a + q} ; {a + r}\}$

## lo-ope-03

- level: bases
- draw: n = 20..40 ; m = 5..18
- where: n ≠ 2*m
- question: $E$ est un ensemble de {n} éléments, et $A$ un sous-ensemble de $E$ qui a {m} éléments. Calculez $Card(E ∖ A)$.
- expect: number
- answer: {n - m}
- wrong: {n + m}
- wrong: {m}
- wrong: {n - m + 1}
- hint: $E ∖ A$ contient les éléments de $E$ qui ne sont pas dans $A$.
- solution: $E ∖ A$ est le complémentaire de $A$ dans $E$.
- solution: ${n} - {m} = {n - m}$

## lo-ope-04

- level: methodes
- draw: a = 12..20 ; b = 8..11 ; c = 2..6
- question: Dans un club, {a} personnes jouent aux échecs, {b} jouent aux dames, et {c} jouent aux deux. Chaque membre joue à l’un des deux jeux au moins. Combien le club a-t-il de membres ?
- expect: number
- answer: {a + b - c}
- wrong: {a + b}
- wrong: {a + b + c}
- wrong: {a + b - 2*c}
- hint: Dans ${a} + {b}$, combien de fois compte-t-on une personne qui joue aux deux ?
- solution: On cherche le cardinal d’une réunion : $Card(A) + Card(B) - Card(A ∩ B)$.
- solution: Les {c} personnes qui jouent aux deux seraient comptées deux fois. On les retire une fois :
- solution: ${a} + {b} - {c} = {a + b - c}$

## lo-ope-05

- level: methodes
- draw: a = -6..0 ; p = 2..3 ; q = 2..3 ; r = 2..3
- let: c = a + p ; b = c + q ; d = b + r
- question: Écrivez $[{a} ; {b}] ∩ ]{c} ; {d}[$ sous la forme d’un intervalle.
- expect: interval
- answer: ]{c} ; {b}]
- wrong: [{a} ; {d}[
- wrong: [{c} ; {b}]
- wrong: ]{c} ; {b}[
- hint: Dessinez les deux intervalles sur une même droite graduée.
- solution: La partie commune commence à ${c}$ et finit à ${b}$.
- solution: ${c}$ n’est pas dans $]{c} ; {d}[$ : il n’est pas dans l’intersection.
- solution: ${b}$ est dans les deux intervalles : il est dans l’intersection.
- solution: L’intersection est $]{c} ; {b}]$.

## lo-ope-06

- level: methodes
- draw: a = -6..3 ; l = 2..6 ; t = 0 | 1
- let: b = a + l
- question: Quel est le complémentaire de ${if: t = 0 | [{a} ; {b}[ | ]{a} ; {b}]}$ dans $ℝ$ ?
- expect: interval
- answer: {if: t = 0 | ]-∞ ; {a}[ ∪ [{b} ; +∞[ | ]-∞ ; {a}] ∪ ]{b} ; +∞[}
- wrong: {if: t = 0 | ]-∞ ; {a}] ∪ ]{b} ; +∞[ | ]-∞ ; {a}[ ∪ [{b} ; +∞[}
- wrong: ]-∞ ; {a}] ∪ [{b} ; +∞[
- wrong: {if: t = 0 | ]{a} ; {b}] | [{a} ; {b}[}
- hint: Chaque borne est soit dans l’intervalle, soit dans le complémentaire.
- solution: Le complémentaire contient tous les réels qui ne sont pas dans l’intervalle : avant ${a}$, et après ${b}$.
- solution: {if: t = 0 | ${a}$ est dans l’intervalle, donc pas dans le complémentaire. C’est l’inverse pour ${b}$. | ${b}$ est dans l’intervalle, donc pas dans le complémentaire. C’est l’inverse pour ${a}$.}
- solution: C’est ${if: t = 0 | ]-∞ ; {a}[ ∪ [{b} ; +∞[ | ]-∞ ; {a}] ∪ ]{b} ; +∞[}$.

## lo-ope-07

- level: defis
- draw: u = 6..12 ; c = 3..8 ; v = 4..11 ; k = 2..5
- where: u ≠ v ; c ≠ k
- let: a = u + c ; b = v + c ; n = u + c + v + k
- question: Dans une classe de {n} élèves, {a} étudient l’espagnol, {b} étudient l’allemand, et {k} n’étudient ni l’un, ni l’autre. Combien étudient les deux langues ?
- expect: number
- answer: {c}
- wrong: {a + b - n}
- wrong: {c + k}
- wrong: {n - k}
- hint: Combien d’élèves étudient au moins une des deux langues ?
- solution: Au moins une langue : ${n} - {k} = {n - k}$ élèves.
- solution: C’est aussi ${a} + {b}$ moins ceux qui étudient les deux, comptés deux fois.
- solution: ${a} + {b} - {n - k} = {c}$

## lo-ope-08

- level: defis
- draw: k = 3..20
- question: Combien d’entiers de 1 à {6*k} sont multiples de 2 *ou* de 3 ?
- expect: number
- answer: {4*k}
- wrong: {5*k}
- wrong: {k}
- wrong: {3*k}
- hint: Un multiple de 2 et de 3 est un multiple de 6.
- solution: Multiples de 2 : ${6*k}/2 = {3*k}$.
- solution: Multiples de 3 : ${6*k}/3 = {2*k}$.
- solution: Multiples des deux, donc de 6 : ${6*k}/6 = {k}$. Ils sont comptés deux fois, on les retire une fois.
- solution: ${3*k} + {2*k} - {k} = {4*k}$

## lo-ope-09

- level: defis
- draw: a = -8..0 ; p = 1..3 ; q = 1..4 ; r = 1..3
- let: b = a + p ; c = b + q ; d = c + r
- question: Écrivez $[{a} ; {d}] ∖ ]{b} ; {c}[$ comme une réunion d’intervalles.
- expect: interval
- answer: [{a} ; {b}] ∪ [{c} ; {d}]
- wrong: [{a} ; {b}[ ∪ ]{c} ; {d}]
- wrong: ]{b} ; {c}[
- wrong: [{a} ; {d}]
- hint: On enlève un morceau au milieu. Que deviennent ses bornes ?
- solution: On retire de $[{a} ; {d}]$ les nombres strictement compris entre ${b}$ et ${c}$.
- solution: ${b}$ et ${c}$ ne sont pas dans $]{b} ; {c}[$ : on ne les retire pas.
- solution: Il reste $[{a} ; {b}] ∪ [{c} ; {d}]$.
