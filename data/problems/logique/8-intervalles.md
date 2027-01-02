---
id: lo-prb-8
level: defis
skill: lo-prb
sheet: lo-conditions
draw: a = -6..6 ; l = 2..4 ; g = 2..6
let: b = a + l + g
---

# Un intervalle qui glisse

Soit $m$ un réel. On pose $A = [m ; m + {l}]$ et $B = [{a} ; {b}]$. Quand $m$ augmente, $A$ glisse vers la droite.

## Question

- question: Pour quelles valeurs de $m$ a-t-on $A ⊂ B$ ?
- expect: interval
- answer: [{a} ; {b - l}]
- wrong: [{a} ; {b}]
- wrong: [{a - l} ; {b}]
- wrong: ]{a} ; {b - l}[
- hint: Les deux bornes de $A$ doivent être dans $B$.
- solution: Il faut et il suffit que $m ≥ {a}$ et $m + {l} ≤ {b}$.
- solution: La seconde condition donne $m ≤ {b - l}$. L’ensemble est $[{a} ; {b - l}]$.

## Question

- question: Pour quelles valeurs de $m$ a-t-on $A ∩ B = ∅$ ?
- expect: interval
- answer: ]-∞ ; {a - l}[ ∪ ]{b} ; +∞[
- wrong: ]-∞ ; {a}[ ∪ ]{b} ; +∞[
- wrong: ]-∞ ; {a - l}] ∪ [{b} ; +∞[
- wrong: ]{a - l} ; {b}[
- hint: $A$ est alors tout entier à gauche de $B$, ou tout entier à droite.
- solution: $A$ est à gauche de $B$ si $m + {l} < {a}$, donc $m < {a - l}$.
- solution: $A$ est à droite de $B$ si $m > {b}$.
- solution: L’ensemble est la réunion : $]-∞ ; {a - l}[ ∪ ]{b} ; +∞[$.

## Question

- question: Déduisez-en, avec une négation, les valeurs de $m$ pour lesquelles $A$ et $B$ ont au moins un nombre en commun.
- expect: interval
- answer: [{a - l} ; {b}]
- wrong: ]{a - l} ; {b}[
- wrong: [{a} ; {b - l}]
- wrong: [{a} ; {b}]
- hint: « Au moins un » est le contraire de « aucun ».
- solution: C’est la négation de $A ∩ B = ∅$ : on prend le complémentaire de la réponse précédente.
- solution: On obtient $[{a - l} ; {b}]$.

## Question

- question: Pour que $A$ et $B$ aient au moins un nombre en commun, la condition $m ∈ [{a} ; {b}]$ est…
- expect: choice
- answer: suffisante, mais pas nécessaire
- wrong: nécessaire, mais pas suffisante
- wrong: nécessaire et suffisante
- wrong: ni nécessaire, ni suffisante
- hint: Comparez $[{a} ; {b}]$ et $[{a - l} ; {b}]$.
- solution: $[{a} ; {b}] ⊂ [{a - l} ; {b}]$ : la condition suffit.
- solution: Elle n’est pas nécessaire : $m = {a - l}$ convient aussi, sans être dans $[{a} ; {b}]$.
