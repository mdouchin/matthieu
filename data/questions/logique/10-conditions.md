---
skill: lo-nec
sheet: lo-conditions
---

# Condition nécessaire, condition suffisante

## lo-nec-01

- level: bases
- draw: t = 0..2
- question: {if: t = 0 | Pour qu’un quadrilatère soit un rectangle, la condition « c’est un carré » | {if: t = 1 | Pour qu’un quadrilatère soit un carré, la condition « ses quatre côtés sont égaux » | Pour qu’un triangle soit équilatéral, la condition « ses trois angles sont égaux »}} est…
- expect: choice
- answer: {if: t = 0 | suffisante, mais pas nécessaire | {if: t = 1 | nécessaire, mais pas suffisante | nécessaire et suffisante}}
- wrong: {if: t = 0 | nécessaire, mais pas suffisante | {if: t = 1 | suffisante, mais pas nécessaire | nécessaire, mais pas suffisante}}
- wrong: {if: t = 2 | suffisante, mais pas nécessaire | nécessaire et suffisante}
- wrong: ni nécessaire, ni suffisante
- hint: Posez deux questions : est-ce que cela suffit ? est-ce obligatoire ?
- solution: {if: t = 0 | Elle suffit : un carré est toujours un rectangle. | {if: t = 1 | Elle est nécessaire : un carré a toujours quatre côtés égaux. | Elle suffit : un triangle qui a trois angles égaux est équilatéral.}}
- solution: {if: t = 0 | Elle n’est pas nécessaire : il y a des rectangles qui ne sont pas des carrés. | {if: t = 1 | Elle ne suffit pas : un losange a aussi quatre côtés égaux, sans être toujours un carré. | Elle est nécessaire : un triangle équilatéral a trois angles de 60°.}}

## lo-nec-02

- level: bases
- draw: a = 1..9 ; b = 1..9 ; t = 0 | 1
- where: b < a
- question: « Pour que {if: t = 0 | $x > {b}$, il suffit | $x > {a}$, il faut} que {if: t = 0 | $x > {a}$ | $x > {b}$}. » Quelle implication cette phrase traduit-elle ?
- expect: choice
- answer: $x > {a} ⇒ x > {b}$
- wrong: $x > {b} ⇒ x > {a}$
- wrong: $x > {a} ⇔ x > {b}$
- hint: {if: t = 0 | Ce qui suffit est au départ de la flèche. | Ce qu’il faut est à l’arrivée de la flèche.}
- solution: {if: t = 0 | « Pour $Q$, il suffit que $P$ » veut dire $P ⇒ Q$. | « Pour $P$, il faut que $Q$ » veut dire $P ⇒ Q$.}
- solution: L’implication est $x > {a} ⇒ x > {b}$. Elle est vraie, car ${a} > {b}$.

## lo-nec-03

- level: bases
- draw: a = -5..9 ; b = -5..9
- where: a ≠ b
- question: Pour que $x > {b}$, la condition $x > {a}$ est…
- expect: choice
- answer: {if: a > b | suffisante, mais pas nécessaire | nécessaire, mais pas suffisante}
- wrong: {if: a > b | nécessaire, mais pas suffisante | suffisante, mais pas nécessaire}
- wrong: nécessaire et suffisante
- wrong: ni nécessaire, ni suffisante
- hint: Dessinez les deux intervalles. Lequel est inclus dans l’autre ?
- solution: {if: a > b | ${a} > {b}$ : si $x > {a}$, alors $x > {b}$. La condition suffit. | ${a} < {b}$ : si $x > {b}$, alors $x > {a}$. La condition est nécessaire.}
- solution: {if: a > b | Elle n’est pas nécessaire : $x = {a}$ dépasse ${b}$, sans dépasser ${a}$. | Elle ne suffit pas : $x = {b}$ dépasse ${a}$, sans dépasser ${b}$.}

## lo-nec-04

- level: methodes
- draw: k = 2..6 ; p = 2 | 3 ; t = 0..2
- question: Pour qu’un entier soit un multiple de {if: t = 0 | {k} | {if: t = 1 | {k*p} | {k + 1}}}, la condition « être un multiple de {if: t = 0 | {k*p} | {k}} » est…
- expect: choice
- answer: {if: t = 0 | suffisante, mais pas nécessaire | {if: t = 1 | nécessaire, mais pas suffisante | ni nécessaire, ni suffisante}}
- wrong: {if: t = 0 | nécessaire, mais pas suffisante | {if: t = 1 | suffisante, mais pas nécessaire | nécessaire, mais pas suffisante}}
- wrong: {if: t = 2 | suffisante, mais pas nécessaire | ni nécessaire, ni suffisante}
- wrong: nécessaire et suffisante
- hint: Essayez avec le plus petit multiple positif de chacun.
- solution: {if: t = 2 | {k} est un multiple de {k}, mais pas de {k + 1} : la condition ne suffit pas. | ${k*p} = {k} × {p}$ : tout multiple de {k*p} est un multiple de {k}. La condition {if: t = 0 | suffit | est nécessaire}.}
- solution: {if: t = 2 | {k + 1} est un multiple de {k + 1}, mais pas de {k} : elle n’est pas nécessaire. | {k} est un multiple de {k}, mais pas de {k*p} : elle {if: t = 0 | n’est pas nécessaire | ne suffit pas}.}

## lo-nec-05

- level: methodes
- draw: c = 2..9 ; t = 0..2
- question: Pour que $x^2 ≤ {c^2}$, la condition $x ∈ [{if: t = 0 | 0 | {if: t = 1 | {-c - 1} | {-c}}} ; {if: t = 1 | {c + 1} | {c}}]$ est…
- expect: choice
- answer: {if: t = 0 | suffisante, mais pas nécessaire | {if: t = 1 | nécessaire, mais pas suffisante | nécessaire et suffisante}}
- wrong: {if: t = 0 | nécessaire et suffisante | {if: t = 1 | nécessaire et suffisante | suffisante, mais pas nécessaire}}
- wrong: {if: t = 0 | nécessaire, mais pas suffisante | {if: t = 1 | suffisante, mais pas nécessaire | nécessaire, mais pas suffisante}}
- wrong: ni nécessaire, ni suffisante
- hint: Quels sont exactement les réels tels que $x^2 ≤ {c^2}$ ?
- solution: $x^2 ≤ {c^2}$ veut dire : $x ∈ [{-c} ; {c}]$.
- solution: {if: t = 0 | $[0 ; {c}]$ est inclus dans cet intervalle : la condition suffit. Mais $x = -1$ convient, sans être dans $[0 ; {c}]$ : elle n’est pas nécessaire. | {if: t = 1 | $[{-c - 1} ; {c + 1}]$ contient cet intervalle : la condition est nécessaire. Mais $x = {c + 1}$ ne convient pas : elle ne suffit pas. | C’est exactement la condition : elle est nécessaire et suffisante.}}

## lo-nec-06

- level: methodes
- draw: t = 0..2
- question: $a$ et $b$ sont deux réels. Pour que {if: t = 0 | $ab = 0$ | $a$ et $b$ soient nuls tous les deux}, la condition ${if: t = 0 | a = 0 | {if: t = 1 | ab = 0 | a^2 + b^2 = 0}}$ est…
- expect: choice
- answer: {if: t = 0 | suffisante, mais pas nécessaire | {if: t = 1 | nécessaire, mais pas suffisante | nécessaire et suffisante}}
- wrong: {if: t = 0 | nécessaire et suffisante | {if: t = 1 | nécessaire et suffisante | nécessaire, mais pas suffisante}}
- wrong: {if: t = 0 | nécessaire, mais pas suffisante | suffisante, mais pas nécessaire}
- wrong: ni nécessaire, ni suffisante
- hint: Essayez avec $a = 1$ et $b = 0$, puis avec $a = 0$ et $b = 1$.
- solution: {if: t = 0 | Si $a = 0$, alors $ab = 0$ : la condition suffit. | {if: t = 1 | Si $a$ et $b$ sont nuls, alors $ab = 0$ : la condition est nécessaire. | Si $a$ et $b$ sont nuls, alors $a^2 + b^2 = 0$ : la condition est nécessaire.}}
- solution: {if: t = 0 | Avec $a = 1$ et $b = 0$, $ab = 0$ sans que $a$ soit nul : elle n’est pas nécessaire. | {if: t = 1 | Avec $a = 1$ et $b = 0$, $ab = 0$ sans que les deux soient nuls : elle ne suffit pas. | Une somme de deux nombres positifs n’est nulle que si les deux le sont : elle suffit aussi.}}

## lo-nec-07

- level: defis
- draw: a = -6..6 ; l = 2..7
- let: b = a + l
- question: Pour quelles valeurs de $m$ la condition $x > m$ est-elle *nécessaire* pour que $x ∈ [{a} ; {b}]$ ?
- expect: interval
- answer: ]-∞ ; {a}[
- wrong: ]-∞ ; {a}]
- wrong: ]-∞ ; {b}[
- wrong: ]{b} ; +∞[
- hint: Si $x ∈ [{a} ; {b}]$, alors on doit avoir $x > m$.
- solution: « Nécessaire » veut dire : si $x ∈ [{a} ; {b}]$, alors $x > m$.
- solution: Tous les nombres de $[{a} ; {b}]$ doivent dépasser $m$, même le plus petit : ${a} > m$.
- solution: $m = {a}$ ne convient pas, car ${a}$ ne dépasse pas ${a}$. L’ensemble est $]-∞ ; {a}[$.

## lo-nec-08

- level: defis
- draw: k = 2..12
- question: Pour quelles valeurs de $m$ la condition $x ≥ m$ est-elle *suffisante* pour que $x^2 ≥ {k^2}$ ?
- expect: interval
- answer: [{k} ; +∞[
- wrong: [{k^2} ; +∞[
- wrong: ]-∞ ; {-k}] ∪ [{k} ; +∞[
- wrong: ]-∞ ; {k}]
- hint: Tous les nombres $x ≥ m$ doivent avoir un carré supérieur ou égal à {k^2}.
- solution: « Suffisante » veut dire : si $x ≥ m$, alors $x^2 ≥ {k^2}$.
- solution: $x^2 ≥ {k^2}$ veut dire : $x ≤ {-k}$ ou $x ≥ {k}$.
- solution: Si $m < {k}$, des nombres strictement compris entre ${-k}$ et {k} vérifient $x ≥ m$ : la condition ne suffit pas.
- solution: Si $m ≥ {k}$, elle suffit. L’ensemble est $[{k} ; +∞[$.

## lo-nec-09

- level: defis
- draw: k = 2..9 ; c = 1..9
- question: $m$ est un réel *strictement positif*. Pour quelles valeurs de $m$ la condition $x ∈ [-m ; m]$ est-elle suffisante pour que $x^2 + {c} ≤ {k^2 + c}$ ?
- expect: interval
- answer: ]0 ; {k}]
- wrong: [{k} ; +∞[
- wrong: ]0 ; {k}[
- wrong: ]0 ; {k^2}]
- hint: Résolvez d’abord $x^2 + {c} ≤ {k^2 + c}$.
- solution: $x^2 + {c} ≤ {k^2 + c}$ équivaut à $x^2 ≤ {k^2}$, donc à $x ∈ [{-k} ; {k}]$.
- solution: La condition suffit quand $[-m ; m] ⊂ [{-k} ; {k}]$, c’est-à-dire $m ≤ {k}$.
- solution: Comme $m > 0$, l’ensemble est $]0 ; {k}]$.
