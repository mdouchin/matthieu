---
skill: lo-imp
sheet: lo-implication
---

# Implication et réciproque

## lo-imp-01

- level: bases
- draw: a = -4..9 ; d = 1..5
- let: b = a - d
- question: Quelle est la *réciproque* de « si $x > {a}$, alors $x > {b}$ » ?
- expect: choice
- answer: si $x > {b}$, alors $x > {a}$
- wrong: si $x ≤ {a}$, alors $x ≤ {b}$
- wrong: si $x ≤ {b}$, alors $x ≤ {a}$
- wrong: $x > {a}$ et $x ≤ {b}$
- hint: On échange les deux parties, sans rien nier.
- solution: La réciproque de « si $P$, alors $Q$ » est « si $Q$, alors $P$ ».
- solution: On échange donc les deux parties : si $x > {b}$, alors $x > {a}$.
- solution: Elle est fausse, alors que la première est vraie : ${a}$ dépasse ${b}$, mais ne dépasse pas ${a}$.

## lo-imp-02

- level: bases
- draw: a = -5..9 ; b = -5..9 ; t = 0 | 1
- where: a ≠ b
- let: v = (1 - 2*t)*(a - b)
- question: « Pour tout réel $x$, si $x {if: t = 0 | > | <} {a}$, alors $x {if: t = 0 | > | <} {b}$. » Cette proposition est…
- expect: choice
- answer: {if: v > 0 | vraie | fausse}
- wrong: {if: v > 0 | fausse | vraie}
- hint: Placez ${a}$ et ${b}$ sur une droite graduée.
- solution: {if: v > 0 | ${a}$ est plus {if: t = 0 | grand | petit} que ${b}$ : tout nombre plus {if: t = 0 | grand | petit} que ${a}$ est aussi plus {if: t = 0 | grand | petit} que ${b}$. | Contre-exemple : $x = {b}$. Il est plus {if: t = 0 | grand | petit} que ${a}$, mais pas que ${b}$.}
- solution: La proposition est {if: v > 0 | vraie | fausse}.

## lo-imp-03

- level: bases
- draw: k = 2..12
- question: « Si $x^2 = {k^2}$, alors $x = {k}$. » Cette implication est fausse. Donnez le contre-exemple.
- expect: number
- answer: {-k}
- wrong: {k}
- wrong: 0
- wrong: {k^2}
- hint: Il faut que $x^2 = {k^2}$ soit vraie, et que $x = {k}$ soit fausse.
- solution: On cherche un nombre dont le carré est {k^2}, et qui n’est pas {k}.
- solution: $({-k})^2 = {k^2}$ et ${-k} ≠ {k}$ : le contre-exemple est ${-k}$.

## lo-imp-04

- level: methodes
- draw: a = 2..9 ; t = 0..3
- question: Soit $P$ : « ${if: t = 0 | x = {a} | {if: t = 1 | {2}x = {2*a} | {if: t = 2 | x^2 = {a^2} | x > {a}}}}$ » et $Q$ : « ${if: t = 0 | x^2 = {a^2} | {if: t = 1 | x = {a} | {if: t = 2 | x = {-a} | x < {a + 3}}}}$ ». Laquelle est vraie pour tout réel $x$ ?
- expect: choice
- answer: {if: t = 0 | $P ⇒ Q$ seulement | {if: t = 1 | $P ⇔ Q$ | {if: t = 2 | $Q ⇒ P$ seulement | aucune des deux implications}}}
- wrong: {if: t = 0 | $P ⇔ Q$ | {if: t = 1 | $P ⇒ Q$ seulement | {if: t = 2 | $P ⇔ Q$ | $P ⇒ Q$ seulement}}}
- wrong: {if: t = 0 | $Q ⇒ P$ seulement | {if: t = 1 | $Q ⇒ P$ seulement | {if: t = 2 | $P ⇒ Q$ seulement | $Q ⇒ P$ seulement}}}
- wrong: {if: t = 3 | $P ⇔ Q$ | aucune des deux implications}
- hint: Posez deux questions : $P$ entraine-t-elle $Q$ ? $Q$ entraine-t-elle $P$ ?
- solution: {if: t = 0 | Si $x = {a}$, alors $x^2 = {a^2}$ : $P ⇒ Q$ est vraie. | {if: t = 1 | On passe de l’une à l’autre en divisant, ou en multipliant, par 2. | {if: t = 2 | Si $x = {-a}$, alors $x^2 = {a^2}$ : $Q ⇒ P$ est vraie. | $x = {a + 4}$ vérifie $P$, mais pas $Q$.}}}
- solution: {if: t = 0 | $x = {-a}$ vérifie $Q$, mais pas $P$ : $Q ⇒ P$ est fausse. | {if: t = 1 | $P$ et $Q$ sont équivalentes. | {if: t = 2 | $x = {a}$ vérifie $P$, mais pas $Q$ : $P ⇒ Q$ est fausse. | $x = {a - 1}$ vérifie $Q$, mais pas $P$.}}}

## lo-imp-05

- level: methodes
- draw: t = 0..3
- question: « {if: t = 0 | Si $ABCD$ est un carré, alors c’est un losange. | {if: t = 1 | Si $ABC$ est rectangle en $A$, alors $BC^2 = AB^2 + AC^2$. | {if: t = 2 | Si $ABCD$ est un parallélogramme, alors ses diagonales se coupent en leur milieu. | Si un entier est un multiple de 4, alors il est pair.}}} » La réciproque est…
- expect: choice
- answer: {if: t = 0 | fausse | {if: t = 3 | fausse | vraie}}
- wrong: {if: t = 0 | vraie | {if: t = 3 | vraie | fausse}}
- hint: Écrivez la réciproque, puis cherchez un contre-exemple.
- solution: La réciproque est : « {if: t = 0 | si $ABCD$ est un losange, alors c’est un carré | {if: t = 1 | si $BC^2 = AB^2 + AC^2$, alors $ABC$ est rectangle en $A$ | {if: t = 2 | si les diagonales de $ABCD$ se coupent en leur milieu, alors c’est un parallélogramme | si un entier est pair, alors c’est un multiple de 4}}} ».
- solution: {if: t = 0 | Un losange aplati n’a pas d’angle droit : elle est fausse. | {if: t = 1 | C’est la réciproque du théorème de Pythagore : elle est vraie. | {if: t = 2 | C’est une propriété du parallélogramme : elle est vraie. | 6 est pair, mais ce n’est pas un multiple de 4 : elle est fausse.}}}

## lo-imp-06

- level: methodes
- draw: a = -9..9 ; t = 0 | 1
- question: Pour quelles valeurs de $m$ la proposition « pour tout réel $x$, si $x {if: t = 0 | ≥ | ≤} {a}$, alors $x {if: t = 0 | ≥ | ≤} m$ » est-elle vraie ?
- expect: interval
- answer: {if: t = 0 | ]-∞ ; {a}] | [{a} ; +∞[}
- wrong: {if: t = 0 | [{a} ; +∞[ | ]-∞ ; {a}]}
- wrong: {if: t = 0 | ]-∞ ; {a}[ | ]{a} ; +∞[}
- wrong: ℝ
- hint: Une implication est une inclusion : dessinez les deux intervalles.
- solution: Il faut que ${if: t = 0 | [{a} ; +∞[ ⊂ [m ; +∞[ | ]-∞ ; {a}] ⊂ ]-∞ ; m]}$.
- solution: C’est le cas quand $m {if: t = 0 | ≤ | ≥} {a}$.
- solution: L’ensemble cherché est ${if: t = 0 | ]-∞ ; {a}] | [{a} ; +∞[}$.

## lo-imp-07

- level: defis
- draw: p = 1..9 ; q = 1..9
- where: p ≠ q
- let: m = max(p;q)
- question: Pour quelles valeurs de $m$ la proposition « si $x ∈ [{-p} ; {q}]$, alors $x^2 ≤ m$ » est-elle vraie pour tout réel $x$ ?
- expect: interval
- answer: [{m^2} ; +∞[
- wrong: [{min(p;q)^2} ; +∞[
- wrong: ]-∞ ; {m^2}]
- wrong: [{m} ; +∞[
- hint: Quelle est la plus grande valeur de $x^2$ sur cet intervalle ?
- solution: Sur $[{-p} ; {q}]$, $x^2$ est le plus grand à l’une des bornes :
- solution: $({-p})^2 = {p^2}$
- solution: ${q}^2 = {q^2}$
- solution: La plus grande valeur est {m^2}. Il faut et il suffit que $m ≥ {m^2}$ : l’ensemble est $[{m^2} ; +∞[$.

## lo-imp-08

- level: defis
- draw: k = 2..9
- question: Pour résoudre $√x = {-k}$, un élève élève au carré et trouve $x = {k^2}$. Que faut-il en penser ?
- expect: choice
- answer: le passage au carré est une implication, et {k^2} ne convient pas
- wrong: le passage au carré est une équivalence, et la solution est {k^2}
- wrong: il manque une solution, ${-k^2}$
- wrong: le passage au carré est interdit
- hint: Remplacez $x$ par {k^2} dans l’équation de départ.
- solution: Si deux nombres sont égaux, leurs carrés le sont aussi : c’est une implication. La réciproque est fausse.
- solution: On vérifie : $√{k^2} = {k}$, et non ${-k}$.
- solution: {k^2} ne convient pas : l’équation n’a pas de solution. C’est normal, une racine carrée n’est jamais négative.

## lo-imp-09

- level: defis
- draw: t = 0..2
- question: $P ⇒ Q$ et $Q ⇒ R$ sont vraies. On sait aussi que {if: t = 0 | $P$ est vraie | {if: t = 1 | $P$ est fausse | $Q$ est vraie}}. Que peut-on dire {if: t = 2 | de $P$ | de $R$} ?
- expect: choice
- answer: {if: t = 0 | elle est vraie | on ne peut pas savoir}
- wrong: {if: t = 0 | on ne peut pas savoir | {if: t = 1 | elle est fausse | elle est vraie}}
- wrong: {if: t = 0 | elle est fausse | {if: t = 1 | elle est vraie | elle est fausse}}
- hint: Suivez les flèches, dans leur sens seulement.
- solution: {if: t = 0 | $P$ est vraie, donc $Q$ est vraie, donc $R$ est vraie. | {if: t = 1 | Une implication ne dit rien quand ce qui suit « si » est faux. | La flèche va de $P$ vers $Q$. On ne peut pas la remonter.}}
- solution: {if: t = 0 | Les implications s’enchainent : $P ⇒ R$. | {if: t = 1 | $R$ peut être vraie pour une autre raison, ou fausse. | $Q$ peut être vraie sans que $P$ le soit.}}
