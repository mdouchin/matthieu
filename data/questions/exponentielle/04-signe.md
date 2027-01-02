---
skill: ex-sig
sheet: exp-signe
---

# Signe, comparaisons

## ex-sig-01

- level: bases
- draw: k = 2..9 ; n = 1..4
- question: Quel est le signe de ${if: n = 1 | -{k}e^x | {if: n = 2 | {k}e^(-x) | {if: n = 3 | e^x + {k} | -e^x - {k}}}}$ ?
- expect: choice
- answer: {if: n = 1 | toujours négatif | {if: n = 4 | toujours négatif | toujours positif}}
- wrong: {if: n = 1 | toujours positif | {if: n = 4 | toujours positif | toujours négatif}}
- wrong: il dépend de $x$
- hint: Une exponentielle est toujours strictement positive.
- solution: Une exponentielle est toujours strictement positive, quel que soit son exposant.
- solution: {if: n = 1 | On la multiplie par $-{k}$ : le résultat est toujours négatif. | {if: n = 2 | On la multiplie par {k}, qui est positif : le résultat est toujours positif. | {if: n = 3 | On ajoute {k} : le résultat est toujours positif. | $-e^x$ est négatif, et on retire encore {k} : le résultat est toujours négatif.}}}

## ex-sig-02

- level: bases
- draw: a = -30..30 ; b = -30..30
- where: a ≠ b ; abs(a - b) < 9 ; a ≠ 0 ; b ≠ 0
- question: Sans calculatrice, comparez $e^({dec: a/10})$ et $e^({dec: b/10})$.
- expect: choice
- answer: $e^({dec: a/10}) {if: a < b | < | >} e^({dec: b/10})$
- wrong: $e^({dec: a/10}) {if: a < b | > | <} e^({dec: b/10})$
- wrong: $e^({dec: a/10}) = e^({dec: b/10})$
- hint: Quel est le sens de variation de la fonction exponentielle ?
- solution: La fonction exponentielle est strictement croissante : elle garde l’ordre.
- solution: ${dec: a/10} {if: a < b | < | >} {dec: b/10}$, donc $e^({dec: a/10}) {if: a < b | < | >} e^({dec: b/10})$.

## ex-sig-03

- level: bases
- draw: a = 2..9 ; t = -1 | 1
- question: Que peut-on dire de $e^({t*a})$ ?
- expect: choice
- answer: {if: t < 0 | il est entre 0 et 1 | il est plus grand que 1}
- wrong: {if: t < 0 | il est plus grand que 1 | il est entre 0 et 1}
- wrong: il est négatif
- hint: Comparez l’exposant avec 0, et rappelez-vous que $e^0 = 1$.
- solution: L’exponentielle est croissante, et $e^0 = 1$.
- solution: ${t*a} {if: t < 0 | < | >} 0$, donc $e^({t*a}) {if: t < 0 | < | >} 1$.
- solution: {if: t < 0 | Une exponentielle est positive : ce nombre est entre 0 et 1. | Ce nombre est plus grand que 1.}

## ex-sig-04

- level: methodes
- draw: a = -5..5 ; r = -5..6
- where: a ≠ 0 ; a ≠ 1 ; r ≠ 0
- question: Résolvez $({a}x + {-a*r})e^x > 0$.
- expect: interval
- answer: {if: a > 0 | ]{r} ; +∞[ | ]-∞ ; {r}[}
- wrong: {if: a > 0 | ]-∞ ; {r}[ | ]{r} ; +∞[}
- wrong: {if: a > 0 | ]{-r} ; +∞[ | ]-∞ ; {-r}[}
- wrong: ℝ
- hint: $e^x$ est positif : il ne change pas le signe du produit.
- solution: $e^x > 0$ : le produit a le signe de ${a}x + {-a*r}$.
- solution: ${a}x + {-a*r} > 0$
- solution: ${a}x > {a*r}$
- solution: On divise par ${a}$, qui est {if: a > 0 | positif : | négatif, donc l’ordre change :}
- solution: $x {if: a > 0 | > | <} {r}$
- solution: $S = {if: a > 0 | ]{r} ; +∞[ | ]-∞ ; {r}[}$

## ex-sig-05

- level: methodes
- draw: a = -4..3 ; d = 2..5
- let: b = a + d
- where: a ≠ 0 ; b ≠ 0 ; a ≠ 1 ; b ≠ 1
- question: $x$ décrit l’intervalle $[{a} ; {b}]$. Quel intervalle décrit $e^x$ ?
- expect: interval
- answer: [e^({a}) ; e^({b})]
- wrong: [{a}e ; {b}e]
- wrong: [0 ; e^({b})]
- wrong: [1 ; e^({b})]
- hint: La fonction exponentielle est croissante : elle garde l’ordre.
- solution: ${a} ≤ x ≤ {b}$
- solution: La fonction exponentielle est croissante : elle garde l’ordre.
- solution: $e^({a}) ≤ e^x ≤ e^({b})$
- solution: L’intervalle est $[e^({a}) ; e^({b})]$.

## ex-sig-06

- level: methodes
- draw: a = 2..6 ; b = 2..6
- question: Rangez ces nombres du plus petit au plus grand : 0, 1, $e^(-{a})$ et $e^{b}$.
- expect: choice
- answer: $0 < e^(-{a}) < 1 < e^{b}$
- wrong: $e^(-{a}) < 0 < 1 < e^{b}$
- wrong: $0 < 1 < e^(-{a}) < e^{b}$
- wrong: $e^(-{a}) < 0 < e^{b} < 1$
- hint: Écrivez 1 sous la forme $e^0$.
- solution: Une exponentielle est strictement positive : 0 est le plus petit.
- solution: $1 = e^0$, et $-{a} < 0 < {b}$. L’exponentielle garde l’ordre :
- solution: $0 < e^(-{a}) < 1 < e^{b}$

## ex-sig-07

- level: defis
- draw: m = -6..9 ; k = 2..6 ; b = 2..4
- where: m ≠ 0
- question: $x$ décrit l’intervalle $[0 ; {b}]$. Quel intervalle décrit ${m} - {k}e^x$ ?
- expect: interval
- answer: [{m} - {k}e^{b} ; {m - k}]
- wrong: [{m - k} ; {m} + {k}e^{b}]
- wrong: [{m} - {k}e^{b} ; {m}]
- wrong: [{-k}e^{b} ; {-k}]
- hint: Encadrez $e^x$, puis multipliez par $-{k}$ : l’ordre change.
- solution: L’exponentielle est croissante, et $e^0 = 1$ :
- solution: $1 ≤ e^x ≤ e^{b}$
- solution: On multiplie par $-{k}$, qui est négatif : l’ordre change.
- solution: $-{k}e^{b} ≤ -{k}e^x ≤ -{k}$
- solution: On ajoute ${m}$ :
- solution: ${m} - {k}e^{b} ≤ {m} - {k}e^x ≤ {m - k}$
- solution: L’intervalle est $[{m} - {k}e^{b} ; {m - k}]$.

## ex-sig-08

- level: defis
- draw: m = -9..9 ; k = 2..6 ; t = -1 | 1
- where: m ≠ 0
- question: $x$ décrit $ℝ$. Quel intervalle décrit ${t*k}e^x + {m}$ ?
- expect: interval
- answer: {if: t > 0 | ]{m} ; +∞[ | ]-∞ ; {m}[}
- wrong: {if: t > 0 | ]{m + k} ; +∞[ | ]-∞ ; {m - k}[}
- wrong: {if: t > 0 | [{m} ; +∞[ | ]-∞ ; {m}]}
- wrong: ]0 ; +∞[
- hint: $e^x$ prend toutes les valeurs de $]0 ; +∞[$.
- solution: $e^x$ prend toutes les valeurs de $]0 ; +∞[$, sans jamais atteindre 0.
- solution: {if: t > 0 | On multiplie par {k}, qui est positif : toutes les valeurs de $]0 ; +∞[$. | On multiplie par ${-k}$, qui est négatif : toutes les valeurs de $]-∞ ; 0[$.}
- solution: On ajoute ${m}$ : l’intervalle est ${if: t > 0 | ]{m} ; +∞[ | ]-∞ ; {m}[}$.

## ex-sig-09

- level: defis
- draw: r = -5..3 ; d = 2..6 ; t = 0 | 1
- let: s = r + d
- where: r ≠ 0 ; s ≠ 0 ; r + s ≠ 0
- question: Résolvez $(x^2 + {-r-s}x + {r*s})e^(-x) {if: t = 0 | < | >} 0$.
- expect: interval
- answer: {if: t = 0 | ]{r} ; {s}[ | ]-∞ ; {r}[ ∪ ]{s} ; +∞[}
- wrong: {if: t = 0 | ]-∞ ; {r}[ ∪ ]{s} ; +∞[ | ]{r} ; {s}[}
- wrong: {if: t = 0 | ]{-s} ; {-r}[ | ]-∞ ; {-s}[ ∪ ]{-r} ; +∞[}
- wrong: {if: t = 0 | ∅ | ℝ}
- hint: $e^(-x)$ est positif. Il reste le signe d’un trinôme.
- solution: $e^(-x) > 0$ : le produit a le signe du trinôme $x^2 + {-r-s}x + {r*s}$.
- solution: $Δ = ({-r-s})^2 - 4 × ({r*s}) = {d^2}$
- solution: Ses racines sont $({r+s} - {d})/2 = {r}$ et $({r+s} + {d})/2 = {s}$.
- solution: Le coefficient de $x^2$ est positif : le trinôme est {if: t = 0 | négatif entre les racines | positif à l’extérieur des racines}.
- solution: $S = {if: t = 0 | ]{r} ; {s}[ | ]-∞ ; {r}[ ∪ ]{s} ; +∞[}$
