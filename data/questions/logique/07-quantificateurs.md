---
skill: lo-qua
sheet: lo-quantificateurs
---

# « Pour tout », « il existe »

## lo-qua-01

- level: bases
- draw: t = 0..3
- question: Quelle est la négation de « {if: t = 0 | tous les élèves ont un vélo | {if: t = 1 | toutes les portes sont fermées | {if: t = 2 | il existe un cygne noir | au moins un train est en retard}}} » ?
- expect: choice
- answer: {if: t = 0 | au moins un élève n’a pas de vélo | {if: t = 1 | au moins une porte n’est pas fermée | {if: t = 2 | aucun cygne n’est noir | aucun train n’est en retard}}}
- wrong: {if: t = 0 | aucun élève n’a de vélo | {if: t = 1 | aucune porte n’est fermée | {if: t = 2 | tous les cygnes sont noirs | tous les trains sont en retard}}}
- wrong: {if: t = 0 | au moins un élève a un vélo | {if: t = 1 | au moins une porte est fermée | {if: t = 2 | au moins un cygne n’est pas noir | au moins un train n’est pas en retard}}}
- hint: Quand cette phrase est-elle fausse ?
- solution: {if: t < 2 | « Tous » est fausse dès qu’il y a *une* exception. | « Il existe », ou « au moins un », est fausse s’il n’y en a *aucun*.}
- solution: La négation est : « {if: t = 0 | au moins un élève n’a pas de vélo | {if: t = 1 | au moins une porte n’est pas fermée | {if: t = 2 | aucun cygne n’est noir | aucun train n’est en retard}}} ».

## lo-qua-02

- level: bases
- draw: k = 2..9
- question: « Pour tout réel $x$, $x^2 > {k}x$. » Quel nombre est un contre-exemple ?
- expect: choice
- answer: $x = 1$
- wrong: $x = {k + 1}$
- wrong: $x = -1$
- wrong: $x = {2*k}$
- hint: Calculez $x^2$ et ${k}x$ pour chaque nombre proposé.
- solution: Un contre-exemple est un nombre pour lequel l’inégalité est fausse.
- solution: Pour $x = 1$ : $x^2 = 1$ et ${k}x = {k}$. Or $1 < {k}$ : l’inégalité est fausse.
- solution: Pour les trois autres nombres, elle est vraie : ils ne prouvent rien.

## lo-qua-03

- level: bases
- draw: k = 3..12 ; d = 0 | 1
- question: « Il existe un entier $n$ tel que $n^2 = {k^2 + d}$. » Cette proposition est…
- expect: choice
- answer: {if: d = 0 | vraie | fausse}
- wrong: {if: d = 0 | fausse | vraie}
- hint: Cherchez autour de {k}.
- solution: {if: d = 0 | Un seul exemple suffit : $n = {k}$ convient, car ${k}^2 = {k^2}$. | ${k}^2 = {k^2}$ est trop petit, et ${k + 1}^2 = {(k + 1)^2}$ est trop grand. Entre {k} et {k + 1}, il n’y a pas d’entier.}
- solution: La proposition est {if: d = 0 | vraie | fausse}.

## lo-qua-04

- level: methodes
- draw: t = 0..3 ; a = -5..9
- question: Quelle est la négation de « {if: t < 2 | pour tout réel $x$, | il existe un réel $x$ tel que} $f(x) {if: t = 0 | ≤ | {if: t = 1 | > | {if: t = 2 | ≥ | =}}} {a}$ » ?
- expect: choice
- answer: {if: t < 2 | il existe un réel $x$ tel que | pour tout réel $x$,} $f(x) {if: t = 0 | > | {if: t = 1 | ≤ | {if: t = 2 | < | ≠}}} {a}$
- wrong: {if: t < 2 | pour tout réel $x$, | il existe un réel $x$ tel que} $f(x) {if: t = 0 | > | {if: t = 1 | ≤ | {if: t = 2 | < | ≠}}} {a}$
- wrong: {if: t < 2 | il existe un réel $x$ tel que | pour tout réel $x$,} $f(x) {if: t = 0 | ≥ | {if: t = 1 | < | {if: t = 2 | ≤ | >}}} {a}$
- wrong: {if: t < 2 | il existe un réel $x$ tel que | pour tout réel $x$,} $f(x) {if: t = 0 | ≤ | {if: t = 1 | > | {if: t = 2 | ≥ | =}}} {a}$
- hint: On change le quantificateur, *et* on nie ce qui suit.
- solution: La négation de « {if: t < 2 | pour tout | il existe} » commence par « {if: t < 2 | il existe | pour tout} ».
- solution: La négation de $f(x) {if: t = 0 | ≤ | {if: t = 1 | > | {if: t = 2 | ≥ | =}}} {a}$ est $f(x) {if: t = 0 | > | {if: t = 1 | ≤ | {if: t = 2 | < | ≠}}} {a}$.

## lo-qua-05

- level: methodes
- draw: t = 0..3
- question: Que faut-il pour montrer que « {if: t < 2 | pour tout entier $n$, $P$ | il existe un entier $n$ tel que $P$} » est *{if: t = 0 | fausse | {if: t = 1 | vraie | {if: t = 2 | vraie | fausse}}}* ?
- expect: choice
- answer: {if: t = 0 | un entier pour lequel $P$ est fausse | {if: t = 1 | une preuve avec un entier quelconque | {if: t = 2 | un entier pour lequel $P$ est vraie | une preuve que $P$ est fausse pour tout entier}}}
- wrong: {if: t = 0 | une preuve que $P$ est fausse pour tout entier | {if: t = 1 | un entier pour lequel $P$ est vraie | {if: t = 2 | une preuve avec un entier quelconque | un entier pour lequel $P$ est fausse}}}
- wrong: {if: t = 1 | beaucoup d’exemples | {if: t = 3 | beaucoup d’exemples | deux exemples au moins}}
- hint: Un seul exemple suffit-il ?
- solution: {if: t = 0 | Une seule exception rend « pour tout » fausse : c’est un contre-exemple. | {if: t = 1 | « Pour tout » concerne tous les entiers : des exemples, même nombreux, ne suffisent pas. | {if: t = 2 | « Il existe » demande un seul exemple. | Dire qu’il n’en existe aucun, c’est dire que $P$ est fausse pour *tous* les entiers.}}}

## lo-qua-06

- level: methodes
- draw: t = 0..3
- question: Quel quantificateur est sous-entendu dans « {if: t = 0 | le carré d’un réel est positif ou nul | {if: t = 1 | l’équation $x^2 = 2$ a une solution réelle | {if: t = 2 | un entier pair a un carré pair | la courbe de $f$ coupe l’axe des abscisses}}} » ?
- expect: choice
- answer: {if: t = 0 | pour tout réel | {if: t = 1 | il existe un réel | {if: t = 2 | pour tout entier pair | il existe un point}}}
- wrong: {if: t = 0 | il existe un réel | {if: t = 1 | pour tout réel | {if: t = 2 | il existe un entier pair | pour tout point}}}
- hint: Parle-t-on de tous, ou d’un au moins ?
- solution: {if: t = 0 | « Le carré d’un réel » parle de *n’importe quel* réel : pour tout réel $x$, $x^2 ≥ 0$. | {if: t = 1 | « A une solution » veut dire : il existe un réel $x$ tel que $x^2 = 2$. | {if: t = 2 | « Un entier pair » parle de *n’importe quel* entier pair : pour tout entier pair $n$, $n^2$ est pair. | « Coupe » veut dire : il existe un point de la courbe qui est sur l’axe.}}}

## lo-qua-07

- level: defis
- draw: c = -9..9 ; t = 0 | 1
- where: c ≠ 0
- question: Pour quelles valeurs du nombre $m$ la proposition « {if: t = 0 | pour tout réel $x$, $x^2 + {c} ≥ m$ | il existe un réel $x$ tel que $x^2 + {c} ≤ m$} » est-elle vraie ?
- expect: interval
- answer: {if: t = 0 | ]-∞ ; {c}] | [{c} ; +∞[}
- wrong: {if: t = 0 | [{c} ; +∞[ | ]-∞ ; {c}]}
- wrong: {if: t = 0 | ]-∞ ; {c}[ | ]{c} ; +∞[}
- wrong: {if: t = 0 | ]-∞ ; 0] | [0 ; +∞[}
- hint: Quelle est la plus petite valeur de $x^2 + {c}$ ?
- solution: $x^2 ≥ 0$, donc la plus petite valeur de $x^2 + {c}$ est ${c}$, atteinte pour $x = 0$.
- solution: {if: t = 0 | Toutes les valeurs dépassent $m$ si la plus petite le fait : $m ≤ {c}$. | Il suffit que la plus petite valeur ne dépasse pas $m$ : $m ≥ {c}$.}
- solution: L’ensemble cherché est ${if: t = 0 | ]-∞ ; {c}] | [{c} ; +∞[}$.

## lo-qua-08

- level: defis
- draw: k = 2..9 ; t = 0..2
- question: « {if: t = 0 | Pour tout entier $n$, il existe un entier $m$ tel que $m = n + {k}$. | {if: t = 1 | Il existe un entier $m$ tel que, pour tout entier $n$, $m = n + {k}$. | Pour tout entier *naturel* $n$, il existe un entier *naturel* $m$ tel que $n = m + {k}$.}} » Cette proposition est…
- expect: choice
- answer: {if: t = 0 | vraie | fausse}
- wrong: {if: t = 0 | fausse | vraie}
- hint: {if: t = 1 | Le même $m$ doit convenir pour tous les $n$. | Quand $n$ est donné, peut-on trouver $m$ ?}
- solution: {if: t = 0 | Quand $n$ est donné, $n + {k}$ est un entier : on prend $m = n + {k}$. | {if: t = 1 | Un même $m$ devrait convenir pour $n = 0$, donc $m = {k}$, et pour $n = 1$, donc $m = {k + 1}$. C’est impossible. | Pour $n = 0$, il faudrait $m = {-k}$, qui n’est pas un entier naturel : c’est un contre-exemple.}}
- solution: La proposition est {if: t = 0 | vraie | fausse}.

## lo-qua-09

- level: defis
- draw: t = 0..2
- question: Quelle est la négation de « pour tout réel $x$, il existe un réel $y$ tel que ${if: t = 0 | y^2 = x | {if: t = 1 | y > x | xy = 1}}$ » ?
- expect: choice
- answer: il existe un réel $x$ tel que, pour tout réel $y$, ${if: t = 0 | y^2 ≠ x | {if: t = 1 | y ≤ x | xy ≠ 1}}$
- wrong: pour tout réel $x$, il existe un réel $y$ tel que ${if: t = 0 | y^2 ≠ x | {if: t = 1 | y ≤ x | xy ≠ 1}}$
- wrong: il existe un réel $x$ et un réel $y$ tels que ${if: t = 0 | y^2 ≠ x | {if: t = 1 | y ≤ x | xy ≠ 1}}$
- wrong: il existe un réel $x$ tel que, pour tout réel $y$, ${if: t = 0 | y^2 = x | {if: t = 1 | y < x | xy = 1}}$
- hint: On change chaque quantificateur, dans l’ordre, puis on nie la fin.
- solution: « Pour tout $x$ » devient « il existe $x$ ».
- solution: « Il existe $y$ » devient « pour tout $y$ ».
- solution: ${if: t = 0 | y^2 = x | {if: t = 1 | y > x | xy = 1}}$ devient ${if: t = 0 | y^2 ≠ x | {if: t = 1 | y ≤ x | xy ≠ 1}}$.
- solution: {if: t = 1 | Ici, c’est la proposition de départ qui est vraie : $y = x + 1$ convient. | Ici, c’est la négation qui est vraie : prenez {if: t = 0 | $x = -1$ | $x = 0$}.}
