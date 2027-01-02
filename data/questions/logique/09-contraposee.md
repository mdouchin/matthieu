---
skill: lo-cop
sheet: lo-contraposee
---

# Contraposée

## lo-cop-01

- level: bases
- draw: a = -4..9 ; d = 1..5
- let: b = a - d
- question: Quelle est la *contraposée* de « si $x > {a}$, alors $x > {b}$ » ?
- expect: choice
- answer: si $x ≤ {b}$, alors $x ≤ {a}$
- wrong: si $x ≤ {a}$, alors $x ≤ {b}$
- wrong: si $x > {b}$, alors $x > {a}$
- wrong: si $x < {b}$, alors $x < {a}$
- hint: On échange les deux parties, et on nie chacune.
- solution: La contraposée de « si $P$, alors $Q$ » est « si non $Q$, alors non $P$ ».
- solution: Non $Q$ : $x ≤ {b}$. Non $P$ : $x ≤ {a}$.
- solution: La contraposée est : si $x ≤ {b}$, alors $x ≤ {a}$.

## lo-cop-02

- level: bases
- draw: t = 0..2
- question: Quelle phrase dit la même chose que « {if: t = 0 | s’il neige, le car ne passe pas | {if: t = 1 | si Inès est malade, elle reste à la maison | si la lampe est allumée, il y a du courant}} » ?
- expect: choice
- answer: {if: t = 0 | si le car passe, il ne neige pas | {if: t = 1 | si Inès n’est pas à la maison, elle n’est pas malade | s’il n’y a pas de courant, la lampe n’est pas allumée}}
- wrong: {if: t = 0 | s’il ne neige pas, le car passe | {if: t = 1 | si Inès n’est pas malade, elle n’est pas à la maison | si la lampe n’est pas allumée, il n’y a pas de courant}}
- wrong: {if: t = 0 | si le car ne passe pas, il neige | {if: t = 1 | si Inès est à la maison, elle est malade | s’il y a du courant, la lampe est allumée}}
- hint: Cherchez la contraposée.
- solution: Une implication et sa contraposée disent la même chose. On échange les deux parties, et on nie chacune.
- solution: C’est : « {if: t = 0 | si le car passe, il ne neige pas | {if: t = 1 | si Inès n’est pas à la maison, elle n’est pas malade | s’il n’y a pas de courant, la lampe n’est pas allumée}} ».
- solution: Les deux autres phrases peuvent être fausses : {if: t = 0 | le car peut être en panne un jour sans neige | {if: t = 1 | Inès peut être à la maison sans être malade | la lampe peut être éteinte alors qu’il y a du courant}}.

## lo-cop-03

- level: bases
- draw: t = 0..3
- question: « Si $P$, alors $Q$ » est vraie, et {if: t < 2 | $Q$ | $P$} est {if: t = 0 | fausse | {if: t = 1 | vraie | {if: t = 2 | vraie | fausse}}}. Que peut-on dire de {if: t < 2 | $P$ | $Q$} ?
- expect: choice
- answer: {if: t = 0 | elle est fausse | {if: t = 2 | elle est vraie | on ne peut pas savoir}}
- wrong: {if: t = 0 | elle est vraie | {if: t = 2 | elle est fausse | {if: t = 1 | elle est vraie | elle est fausse}}}
- wrong: {if: t = 0 | on ne peut pas savoir | {if: t = 2 | on ne peut pas savoir | {if: t = 1 | elle est fausse | elle est vraie}}}
- hint: Remplacez $P$ par « il pleut », et $Q$ par « le sol est mouillé ».
- solution: {if: t = 0 | La contraposée « si non $Q$, alors non $P$ » est vraie aussi. Or $Q$ est fausse, donc $P$ est fausse. | {if: t = 1 | $Q$ peut être vraie pour une autre raison : le sol peut être mouillé sans qu’il pleuve. | {if: t = 2 | On suit l’implication : $P$ est vraie, donc $Q$ est vraie. | L’implication ne dit rien quand $P$ est fausse : sans pluie, le sol peut être sec ou mouillé.}}}

## lo-cop-04

- level: methodes
- draw: k = 2..9 ; t = 0..2
- question: Soit l’implication « si $n$ est multiple de {2*k}, alors $n$ est multiple de {k} ». Comment s’appelle, pour elle, « {if: t = 0 | si $n$ est multiple de {k}, alors $n$ est multiple de {2*k} | {if: t = 1 | si $n$ n’est pas multiple de {k}, alors $n$ n’est pas multiple de {2*k} | $n$ est multiple de {2*k}, et $n$ n’est pas multiple de {k}}} » ?
- expect: choice
- answer: {if: t = 0 | la réciproque | {if: t = 1 | la contraposée | la négation}}
- wrong: {if: t = 0 | la contraposée | la réciproque}
- wrong: {if: t = 2 | la contraposée | la négation}
- hint: Les parties sont-elles échangées ? Sont-elles niées ?
- solution: {if: t = 0 | Les deux parties sont échangées, et rien n’est nié : c’est la réciproque. | {if: t = 1 | Les deux parties sont échangées *et* niées : c’est la contraposée. | La première partie est vraie, et la seconde est fausse : c’est la négation.}}
- solution: Cette phrase est {if: t = 0 | fausse : $n = {k}$ est un contre-exemple | {if: t = 1 | vraie, comme l’implication de départ | fausse, car l’implication de départ est vraie}}.

## lo-cop-05

- level: methodes
- draw: a = -5..9 ; b = -5..9
- where: a ≠ b
- question: Quelle est la négation de « pour tout réel $x$, si $x > {a}$, alors $f(x) > {b}$ » ?
- expect: choice
- answer: il existe un réel $x > {a}$ tel que $f(x) ≤ {b}$
- wrong: pour tout réel $x$, si $x > {a}$, alors $f(x) ≤ {b}$
- wrong: pour tout réel $x$, si $f(x) ≤ {b}$, alors $x ≤ {a}$
- wrong: il existe un réel $x ≤ {a}$ tel que $f(x) ≤ {b}$
- hint: Une implication est fausse quand il y a un contre-exemple. Lequel ?
- solution: L’implication est fausse s’il y a un contre-exemple : un $x$ qui vérifie « $x > {a}$ », mais pas « $f(x) > {b}$ ».
- solution: La négation est donc : il existe un réel $x > {a}$ tel que $f(x) ≤ {b}$.
- solution: Ne confondez pas avec « si $f(x) ≤ {b}$, alors $x ≤ {a}$ » : c’est la contraposée, qui dit la même chose que l’énoncé.

## lo-cop-06

- level: methodes
- draw: t = 0..2 ; p = 3 | 5 | 7
- question: On veut montrer *par contraposée* : « si {if: t = 0 | $n^2$ est un multiple de {p}, alors $n$ est un multiple de {p} | {if: t = 1 | $n^2$ est impair, alors $n$ est impair | ${p}n + 1$ est pair, alors $n$ est impair}} ». Que suppose-t-on au départ ?
- expect: choice
- answer: {if: t = 0 | $n$ n’est pas un multiple de {p} | $n$ est pair}
- wrong: {if: t = 0 | $n^2$ n’est pas un multiple de {p} | {if: t = 1 | $n^2$ est pair | ${p}n + 1$ est impair}}
- wrong: {if: t = 0 | $n^2$ est un multiple de {p} | {if: t = 1 | $n^2$ est impair | ${p}n + 1$ est pair}}
- wrong: {if: t = 0 | $n$ est un multiple de {p} | $n$ est impair}
- hint: La contraposée commence par « si non $Q$ ».
- solution: La contraposée de « si $P$, alors $Q$ » est « si non $Q$, alors non $P$ ». On suppose donc non $Q$ :
- solution: {if: t = 0 | $n$ n’est pas un multiple de {p} | $n$ est pair}. On en déduit que {if: t = 0 | $n^2$ n’est pas un multiple de {p} | {if: t = 1 | $n^2$ est pair | ${p}n + 1$ est impair}}.

## lo-cop-07

- level: defis
- draw: d = 3 | 5 | 7 ; r = 2..6
- where: r < d
- let: q = round((r^2 - (d - 1)/2)/d) ; s = r^2 - d*q
- question: Pour montrer par contraposée que « si $n^2$ est un multiple de {d}, alors $n$ aussi », on étudie le cas $n = {d}k + {r}$, avec $k$ entier naturel. Quel est alors le reste de la division de $n^2$ par {d} ?
- expect: number
- answer: {s}
- wrong: {if: s = r | 0 | {r}}
- wrong: {r^2}
- wrong: {if: s = 0 | 1 | 0}
- hint: Développez $({d}k + {r})^2$, et cherchez les multiples de {d}.
- solution: $({d}k + {r})^2 = {d^2}k^2 + {2*d*r}k + {r^2}$
- solution: {d^2} et {2*d*r} sont des multiples de {d} : les deux premiers termes aussi.
- solution: ${r^2} = {d} × {q} + {s}$ : le reste est {s}. Il n’est pas nul, donc $n^2$ n’est pas un multiple de {d}.

## lo-cop-08

- level: defis
- draw: a = 2 | 4 | 6 | 8 ; b = 3 | 5 | 7 | 9 ; t = 0 | 1
- question: Chaque carte a une lettre sur une face, un nombre sur l’autre. On voit quatre faces : {if: t = 0 | E, T | A, M}, {a} et {b}. On veut vérifier la règle : « s’il y a une voyelle d’un côté, il y a un nombre pair de l’autre ». Quelles cartes *faut-il* retourner ?
- expect: choice
- answer: {if: t = 0 | E | A} et {b}
- wrong: {if: t = 0 | E | A} et {a}
- wrong: {if: t = 0 | E | A} seulement
- wrong: {if: t = 0 | E | A}, {a} et {b}
- hint: Pour chaque carte, demandez-vous si l’autre face peut contredire la règle.
- solution: La règle est fausse s’il existe une carte avec une voyelle et un nombre *impair*.
- solution: {if: t = 0 | E | A} est une voyelle : il faut voir son nombre.
- solution: {b} est impair : il faut voir si sa lettre est une voyelle. C’est la contraposée, « si le nombre est impair, la lettre est une consonne ».
- solution: {if: t = 0 | T | M} et {a} ne peuvent pas contredire la règle : inutile de les retourner.

## lo-cop-09

- level: defis
- draw: k = 2..12 ; t = 0 | 1
- question: « Pour tout réel $x$, si {if: t = 0 | $x^2 ≠ {k^2}$, alors $x ≠ {k}$ | $x ≠ {k}$, alors $x^2 ≠ {k^2}$}. » Cette proposition est…
- expect: choice
- answer: {if: t = 0 | vraie | fausse}
- wrong: {if: t = 0 | fausse | vraie}
- hint: Écrivez la contraposée : elle est plus facile à juger.
- solution: La contraposée est : si {if: t = 0 | $x = {k}$, alors $x^2 = {k^2}$ | $x^2 = {k^2}$, alors $x = {k}$}.
- solution: {if: t = 0 | Elle est vraie, car ${k}^2 = {k^2}$. | Elle est fausse : $x = {-k}$ vérifie aussi $x^2 = {k^2}$.}
- solution: Une implication et sa contraposée sont vraies, ou fausses, en même temps : la proposition est {if: t = 0 | vraie | fausse}.
