---
skill: lo-con
sheet: lo-connecteurs
---

# « Et », « ou », négation

## lo-con-01

- level: bases
- draw: n = 2..40 ; t = 0 | 1
- let: p = 1 - abs(n - 2*round(n/2)) ; q = 1 - abs(n - 3*round(n/3)) ; v = t*p*q + (1 - t)*max(p;q)
- question: « {n} est pair *{if: t = 1 | et | ou}* {n} est un multiple de 3 ». Cette proposition est…
- expect: choice
- answer: {if: v = 1 | vraie | fausse}
- wrong: {if: v = 1 | fausse | vraie}
- hint: Cherchez d’abord si chacune des deux parties est vraie.
- solution: « {n} est pair » est {if: p = 1 | vraie | fausse}.
- solution: « {n} est un multiple de 3 » est {if: q = 1 | vraie | fausse}.
- solution: {if: t = 1 | « Et » demande que les deux soient vraies | « Ou » demande que l’une des deux au moins soit vraie} : la proposition est {if: v = 1 | vraie | fausse}.

## lo-con-02

- level: bases
- draw: a = -9..9 ; t = 0..3
- question: Quelle est la négation de « $x {if: t = 0 | > | {if: t = 1 | ≥ | {if: t = 2 | < | ≤}}} {a}$ » ?
- expect: choice
- answer: $x {if: t = 0 | ≤ | {if: t = 1 | < | {if: t = 2 | ≥ | >}}} {a}$
- wrong: $x {if: t = 0 | < | {if: t = 1 | ≤ | {if: t = 2 | > | ≥}}} {a}$
- wrong: $x ≠ {a}$
- wrong: $x = {a}$
- hint: Pour $x = {a}$, une seule des deux propositions doit être vraie.
- solution: La négation est vraie exactement quand la proposition est fausse.
- solution: {if: t = 0 | « Plus grand » devient « plus petit ou égal » | {if: t = 1 | « Plus grand ou égal » devient « plus petit » | {if: t = 2 | « Plus petit » devient « plus grand ou égal » | « Plus petit ou égal » devient « plus grand »}}} : $x {if: t = 0 | ≤ | {if: t = 1 | < | {if: t = 2 | ≥ | >}}} {a}$.

## lo-con-03

- level: bases
- draw: t = 0 | 1 ; s = 0 | 1
- question: Quelle est la négation de « {if: s = 0 | il pleut | Léa chante} {if: t = 0 | et | ou} {if: s = 0 | il fait froid | Tom danse} » ?
- expect: choice
- answer: {if: s = 0 | il ne pleut pas | Léa ne chante pas} {if: t = 0 | ou | et} {if: s = 0 | il ne fait pas froid | Tom ne danse pas}
- wrong: {if: s = 0 | il ne pleut pas | Léa ne chante pas} {if: t = 0 | et | ou} {if: s = 0 | il ne fait pas froid | Tom ne danse pas}
- wrong: {if: s = 0 | il pleut | Léa chante} {if: t = 0 | et | ou} {if: s = 0 | il ne fait pas froid | Tom ne danse pas}
- wrong: {if: s = 0 | il ne pleut pas | Léa ne chante pas} {if: t = 0 | ou | et} {if: s = 0 | il fait froid | Tom danse}
- hint: On nie chaque partie, et on change le petit mot qui les relie.
- solution: {if: t = 0 | « $P$ et $Q$ » est fausse dès que l’une des deux est fausse. | « $P$ ou $Q$ » est fausse quand les deux sont fausses.}
- solution: La négation de « $P$ {if: t = 0 | et | ou} $Q$ » est « non $P$ {if: t = 0 | ou | et} non $Q$ ».

## lo-con-04

- level: methodes
- draw: a = -6..4 ; l = 2..7 ; t = 0 | 1
- let: b = a + l
- question: Quelle est la négation de « ${if: t = 0 | {a} ≤ x ≤ {b} | {a} < x < {b}}$ » ?
- expect: choice
- answer: $x {if: t = 0 | < | ≤} {a}$ ou $x {if: t = 0 | > | ≥} {b}$
- wrong: $x {if: t = 0 | < | ≤} {a}$ et $x {if: t = 0 | > | ≥} {b}$
- wrong: $x {if: t = 0 | ≤ | <} {a}$ ou $x {if: t = 0 | ≥ | >} {b}$
- wrong: $x {if: t = 0 | > | ≥} {a}$ ou $x {if: t = 0 | < | ≤} {b}$
- hint: Un encadrement cache un « et ».
- solution: L’encadrement veut dire : $x {if: t = 0 | ≥ | >} {a}$ *et* $x {if: t = 0 | ≤ | <} {b}$.
- solution: On nie chaque partie, et « et » devient « ou » :
- solution: $x {if: t = 0 | < | ≤} {a}$ *ou* $x {if: t = 0 | > | ≥} {b}$.

## lo-con-05

- level: methodes
- draw: a = -6..6 ; b = -6..6 ; t = 0 | 1
- where: a < b ; a*b ≠ 0
- question: À quoi équivaut $(x {if: a > 0 | - {a} | + {-a}})(x {if: b > 0 | - {b} | + {-b}}) {if: t = 0 | = | ≠} 0$ ?
- expect: choice
- answer: $x {if: t = 0 | = | ≠} {a}$ {if: t = 0 | ou | et} $x {if: t = 0 | = | ≠} {b}$
- wrong: $x {if: t = 0 | = | ≠} {a}$ {if: t = 0 | et | ou} $x {if: t = 0 | = | ≠} {b}$
- wrong: $x {if: t = 0 | = | ≠} {-a}$ {if: t = 0 | ou | et} $x {if: t = 0 | = | ≠} {-b}$
- wrong: $x {if: t = 0 | ≠ | =} {a}$ et $x {if: t = 0 | ≠ | =} {b}$
- hint: Un produit est nul si l’un de ses facteurs *au moins* est nul.
- solution: Un produit est nul quand l’un de ses facteurs au moins est nul : $x = {a}$ *ou* $x = {b}$.
- solution: {if: t = 0 | On ne peut pas avoir les deux à la fois, mais « ou » convient. | Ici, le produit n’est pas nul. On prend la négation : $x ≠ {a}$ *et* $x ≠ {b}$.}

## lo-con-06

- level: methodes
- draw: a = -6..3 ; l = 2..7 ; t = 0 | 1
- let: b = a + l
- question: Donnez l’ensemble des réels $x$ tels que « $x {if: t = 0 | < | >} {a}$ {if: t = 0 | ou | et} $x {if: t = 0 | ≥ | ≤} {b}$ ».
- expect: interval
- answer: {if: t = 0 | ]-∞ ; {a}[ ∪ [{b} ; +∞[ | ]{a} ; {b}]}
- wrong: {if: t = 0 | ]{a} ; {b}] | ]-∞ ; {a}[ ∪ [{b} ; +∞[}
- wrong: {if: t = 0 | ]-∞ ; {a}] ∪ ]{b} ; +∞[ | [{a} ; {b}[}
- wrong: {if: t = 0 | ∅ | ]{a} ; +∞[}
- hint: « Et » donne une intersection, « ou » une réunion.
- solution: $x {if: t = 0 | < | >} {a}$ donne ${if: t = 0 | ]-∞ ; {a}[ | ]{a} ; +∞[}$, et $x {if: t = 0 | ≥ | ≤} {b}$ donne ${if: t = 0 | [{b} ; +∞[ | ]-∞ ; {b}]}$.
- solution: « {if: t = 0 | Ou » donne la réunion | Et » donne l’intersection} : ${if: t = 0 | ]-∞ ; {a}[ ∪ [{b} ; +∞[ | ]{a} ; {b}]}$.

## lo-con-07

- level: defis
- draw: a = -6..3 ; l = 2..7
- let: b = a + l
- question: Soit $P$ la proposition « $x > {a}$ et $x ≤ {b}$ ». Donnez l’ensemble des réels $x$ pour lesquels $P$ est *fausse*.
- expect: interval
- answer: ]-∞ ; {a}] ∪ ]{b} ; +∞[
- wrong: ]{a} ; {b}]
- wrong: ]-∞ ; {a}[ ∪ [{b} ; +∞[
- wrong: ]-∞ ; {a}] ∪ [{b} ; +∞[
- hint: Écrivez d’abord la négation de $P$.
- solution: La négation de $P$ est : $x ≤ {a}$ *ou* $x > {b}$.
- solution: « Ou » donne une réunion : $]-∞ ; {a}] ∪ ]{b} ; +∞[$.
- solution: C’est le complémentaire de $]{a} ; {b}]$.

## lo-con-08

- level: defis
- draw: t = 0 | 1
- question: $a$ et $b$ sont deux réels. Que veut dire ${if: t = 0 | a^2 + b^2 ≠ 0 | ab ≠ 0}$ ?
- expect: choice
- answer: $a ≠ 0$ {if: t = 0 | ou | et} $b ≠ 0$
- wrong: $a ≠ 0$ {if: t = 0 | et | ou} $b ≠ 0$
- wrong: $a ≠ b$
- wrong: $a = 0$ {if: t = 0 | et | ou} $b = 0$
- hint: Commencez par chercher quand ${if: t = 0 | a^2 + b^2 | ab}$ est nul.
- solution: {if: t = 0 | Une somme de deux carrés est nulle seulement si les deux sont nuls : $a = 0$ *et* $b = 0$. | Un produit est nul si l’un des facteurs au moins est nul : $a = 0$ *ou* $b = 0$.}
- solution: On prend la négation : $a ≠ 0$ *{if: t = 0 | ou | et}* $b ≠ 0$.

## lo-con-09

- level: defis
- draw: k = 4..20
- question: Combien d’entiers de 1 à {6*k} sont pairs *et* ne sont pas multiples de 3 ?
- expect: number
- answer: {2*k}
- wrong: {3*k}
- wrong: {k}
- wrong: {5*k}
- hint: Parmi les nombres pairs, lesquels faut-il retirer ?
- solution: Il y a ${6*k}/2 = {3*k}$ nombres pairs.
- solution: On retire ceux qui sont aussi multiples de 3, donc multiples de 6 : ${6*k}/6 = {k}$.
- solution: ${3*k} - {k} = {2*k}$
