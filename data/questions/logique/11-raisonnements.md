---
skill: lo-rai
sheet: lo-raisonnements
---

# Types de raisonnement

## lo-rai-01

- level: bases
- draw: t = 0..3
- question: {if: t = 0 | « Si $n$ est pair… Si $n$ est impair… Dans tous les cas, la propriété est vraie. » | {if: t = 1 | « Supposons que $√2$ soit un quotient d’entiers… C’est impossible. Donc $√2$ n’est pas rationnel. » | {if: t = 2 | « On veut montrer : si $n^2$ est pair, $n$ est pair. Supposons que $n$ est impair… Alors $n^2$ est impair. » | « Pour $x = -2$, l’égalité est fausse. Elle n’est donc pas vraie pour tout réel. »}}} Quel est ce raisonnement ?
- expect: choice
- answer: {if: t = 0 | par disjonction de cas | {if: t = 1 | par l’absurde | {if: t = 2 | par contraposée | par contre-exemple}}}
- wrong: {if: t = 0 | par l’absurde | {if: t = 1 | par contraposée | {if: t = 2 | par disjonction de cas | par l’absurde}}}
- wrong: {if: t = 0 | par contraposée | {if: t = 1 | par contre-exemple | {if: t = 2 | par contre-exemple | par contraposée}}}
- wrong: {if: t = 0 | par contre-exemple | {if: t = 1 | par disjonction de cas | {if: t = 2 | par une vérification sur des exemples | par disjonction de cas}}}
- hint: Que suppose-t-on au départ ?
- solution: {if: t = 0 | On partage les entiers en deux cas, et on traite chacun : c’est une disjonction de cas. | {if: t = 1 | On suppose le contraire de ce que l’on veut montrer, et on tombe sur une impossibilité : c’est l’absurde. | {if: t = 2 | On part de « $n$ n’est pas pair », et on arrive à « $n^2$ n’est pas pair » : c’est la contraposée. | Une seule valeur suffit pour montrer qu’un « pour tout » est faux : c’est un contre-exemple.}}}

## lo-rai-02

- level: bases
- draw: t = 0..3
- question: On veut montrer *par l’absurde* la propriété suivante : {if: t = 0 | $√3$ n’est pas rationnel | {if: t = 1 | l’équation $x^2 = x - 1$ n’a pas de solution réelle | {if: t = 2 | il n’existe pas de plus petit réel strictement positif | deux droites données sont parallèles}}}. Par quoi commence-t-on ?
- expect: choice
- answer: {if: t = 0 | on suppose que $√3$ est rationnel | {if: t = 1 | on suppose qu’il existe une solution réelle | {if: t = 2 | on suppose qu’il en existe un | on suppose qu’elles se coupent en un seul point}}}
- wrong: {if: t = 0 | on suppose que $√3$ n’est pas rationnel | {if: t = 1 | on suppose qu’il n’y a pas de solution | {if: t = 2 | on suppose qu’il n’en existe pas | on suppose qu’elles sont parallèles}}}
- wrong: {if: t = 0 | on calcule une valeur approchée de $√3$ | {if: t = 1 | on essaie avec $x = 0$ et $x = 1$ | {if: t = 2 | on essaie avec $0,001$ | on trace une figure}}}
- hint: On suppose le contraire de ce que l’on veut montrer.
- solution: Par l’absurde, on suppose la négation de ce que l’on veut montrer, puis on cherche une contradiction.
- solution: Ici, {if: t = 0 | on suppose que $√3$ est rationnel | {if: t = 1 | on suppose qu’il existe une solution réelle | {if: t = 2 | on suppose qu’il en existe un | on suppose qu’elles se coupent en un seul point}}}.

## lo-rai-03

- level: bases
- draw: a = 2..9
- question: On veut écrire sans valeur absolue l’expression $|x - {a}|$. Quels cas faut-il distinguer ?
- expect: choice
- answer: $x ≥ {a}$, et $x < {a}$
- wrong: $x ≥ 0$, et $x < 0$
- wrong: $x ≥ {-a}$, et $x < {-a}$
- wrong: $x > {a}$, et $x < {a}$
- hint: Où $x - {a}$ change-t-il de signe ?
- solution: $|x - {a}|$ dépend du signe de $x - {a}$, qui change en {a}.
- solution: Les deux cas sont $x ≥ {a}$ et $x < {a}$. Ensemble, ils couvrent tous les réels.
- solution: Avec $x > {a}$ et $x < {a}$, on oublierait $x = {a}$.

## lo-rai-04

- level: methodes
- draw: m = 1 | 2
- question: On montre une propriété pour tout entier $n$, en séparant les cas selon le reste de la division par 3. On a traité $n = 3k$ et $n = 3k + {3 - m}$. Quel cas reste-t-il ?
- expect: choice
- answer: $n = 3k + {m}$
- wrong: $n = 3k + 3$
- wrong: $n = 2k + 1$
- wrong: aucun
- hint: Quels sont les restes possibles dans une division par 3 ?
- solution: Les restes possibles sont 0, 1 et 2.
- solution: On a traité 0 et {3 - m} : il manque $n = 3k + {m}$.
- solution: $3k + 3 = 3(k + 1)$ est un multiple de 3 : c’est le premier cas.

## lo-rai-05

- level: methodes
- draw: a = 2..12 ; t = 0 | 1
- question: Écrivez $|x - {a}|$ sans valeur absolue, quand ${if: t = 0 | x < {a} | x ≥ {a}}$.
- expect: expanded
- answer: {if: t = 0 | {a} - x | x - {a}}
- wrong: {if: t = 0 | x - {a} | {a} - x}
- wrong: x + {a}
- wrong: -x - {a}
- hint: La valeur absolue d’un nombre négatif est son opposé.
- solution: Quand ${if: t = 0 | x < {a} | x ≥ {a}}$, $x - {a}$ est {if: t = 0 | négatif : sa valeur absolue est son opposé | positif ou nul : il est égal à sa valeur absolue}.
- solution: Elle vaut donc ${if: t = 0 | -(x - {a}) = {a} - x | x - {a}}$.

## lo-rai-06

- level: methodes
- draw: k = 2..8 ; r = 1..5
- question: Dans un groupe de {12*k + r} personnes, on veut montrer que {k + 1} personnes au moins sont nées le même mois. On suppose, par l’absurde, que chaque mois a *au plus* {k} naissances. Combien y aurait-il alors de personnes, au maximum ?
- expect: number
- answer: {12*k}
- wrong: {12*k + r}
- wrong: {12*(k + 1)}
- wrong: {12 + k}
- hint: Il y a 12 mois.
- solution: Chacun des 12 mois a au plus {k} naissances :
- solution: $12 × {k} = {12*k}$
- solution: Or il y a {12*k + r} personnes, et ${12*k + r} > {12*k}$ : c’est une contradiction. La propriété est donc vraie.

## lo-rai-07

- level: defis
- draw: m = 3..9 ; t = 0 | 1
- let: j = 7 + 5*t
- question: Combien faut-il réunir de personnes, au minimum, pour être *sûr* que {m} d’entre elles sont nées le même {if: t = 0 | jour de la semaine | mois} ?
- expect: number
- answer: {j*(m - 1) + 1}
- wrong: {j*m}
- wrong: {j*(m - 1)}
- wrong: {j*m + 1}
- hint: Combien peut-on en réunir, au maximum, sans que cela arrive ?
- solution: Cela n’arrive pas si chaque {if: t = 0 | jour | mois} a au plus {m - 1} naissances, donc avec au plus :
- solution: ${j} × {m - 1} = {j*(m - 1)}$
- solution: Avec une personne de plus, c’est impossible à éviter : ${j*(m - 1)} + 1 = {j*(m - 1) + 1}$.

## lo-rai-08

- level: defis
- draw: r = 2..9 ; n = 2 | 3 | 5 | 7
- question: On sait que $√{n}$ n’est pas rationnel. On suppose, par l’absurde, que le nombre $s = {r} + √{n}$ est rationnel. Quelle est la contradiction ?
- expect: choice
- answer: $√{n} = s - {r}$ serait rationnel
- wrong: $s$ serait un entier
- wrong: $s - {r}$ serait négatif
- wrong: $√{n}$ serait égal à {r}
- hint: Exprimez $√{n}$ avec $s$.
- solution: On isole la racine : $√{n} = s - {r}$.
- solution: $s$ et {r} sont rationnels, et la différence de deux rationnels est un rationnel. Donc $√{n}$ serait rationnel.
- solution: C’est faux : $s$ n’est donc pas rationnel.

## lo-rai-09

- level: defis
- draw: a = 3 | 6 | 9 | 12 | 15
- question: Résolvez l’équation $|x - {a}| = 2x$, en distinguant deux cas.
- expect: set
- answer: {a/3}
- wrong: {-a} ; {a/3}
- wrong: {-a}
- wrong: {a}
- hint: Dans chaque cas, vérifiez que la solution trouvée est bien dans ce cas.
- solution: Premier cas, $x ≥ {a}$ : l’équation devient $x - {a} = 2x$, donc $x = {-a}$.
- solution: Mais ${-a}$ n’est pas plus grand que {a} : on l’écarte.
- solution: Second cas, $x < {a}$ : l’équation devient ${a} - x = 2x$, donc $3x = {a}$ et $x = {a/3}$.
- solution: ${a/3} < {a}$ : cette solution convient. Il n’y en a qu’une, {a/3}.
