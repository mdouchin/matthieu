---
skill: va-gra
sheet: courbe-derivee
---

# Courbes de f et de f′

## va-gra-01

- level: bases
- sheet: sens-derivee
- draw: a = 1 | -1 | 2 | -2 ; m = -3..3 ; n = 0 | 1
- where: m ≠ 0
- let: v = a*(2*n - 1)
- question: La droite est la courbe de la *dérivée* $f'$. Quel est le sens de variation de $f$ sur ${if: n = 0 | ]-∞ ; {m}] | [{m} ; +∞[}$ ?
- figure: curve: {a}(x - ({m})) | x: -5..5 | y: -5..5 | numbers
- expect: choice
- answer: {if: v > 0 | croissante | décroissante}
- wrong: {if: v > 0 | décroissante | croissante}
- wrong: elle change de sens dans cet intervalle
- hint: Regardez si la courbe de $f'$ est au-dessus ou en dessous de l’axe.
- solution: Sur cet intervalle, la courbe de $f'$ est {if: v > 0 | au-dessus | en dessous} de l’axe des abscisses.
- solution: $f'(x)$ y est donc {if: v > 0 | positif | négatif}, et $f$ est {if: v > 0 | croissante | décroissante}.
- solution: On ne regarde pas si la courbe de $f'$ monte ou descend, mais son signe.

## va-gra-02

- level: methodes
- draw: a = 1 | -1 | 1/2 | -1/2 ; m = -2 | -1 | 1 | 2 ; k = -2..2
- question: Voici la courbe de $f$. Quelle est celle de sa dérivée $f'$ ?
- figure: curve: {a}(x - ({m}))^2 + ({k}) | x: -5..5 | y: -5..5
- expect: choice
- answer: curve: {2*a}(x - ({m})) | x: -4..4 | y: -4..4
- wrong: curve: {-2*a}(x - ({m})) | x: -4..4 | y: -4..4
- wrong: curve: {2*a}(x + ({m})) | x: -4..4 | y: -4..4
- wrong: curve: {-a}(x - ({m}))^2 + ({-k}) | x: -4..4 | y: -4..4
- solution: $f$ est {if: a > 0 | décroissante, puis croissante | croissante, puis décroissante}. Elle change de sens en ${m}$.
- solution: $f'(x)$ est donc {if: a > 0 | négatif avant ${m}$, nul en ${m}$, positif après | positif avant ${m}$, nul en ${m}$, négatif après}.
- solution: Une seule courbe passe de cette façon {if: a > 0 | d’en dessous à au-dessus | d’au-dessus à en dessous} de l’axe.

## va-gra-03

- level: methodes
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1
- where: r + d ≤ 3
- let: s = r + d ; c = t*8/d^2 ; m = (r + s)/2
- question: Voici la courbe de la *dérivée* $f'$. En quelle valeur de $x$ la fonction $f$ a-t-elle un *maximum local* ?
- figure: curve: {c}(x - ({r}))(x - ({s})) | x: -5..5 | y: -5..5 | numbers
- expect: number
- answer: {if: t > 0 | {r} | {s}}
- wrong: {if: t > 0 | {s} | {r}}
- wrong: {m}
- wrong: {s + 2}
- hint: Cherchez où $f'(x)$ passe du positif au négatif.
- solution: $f'(x)$ s’annule en ${r}$ et en ${s}$.
- solution: En ${if: t > 0 | {r} | {s}}$, la courbe de $f'$ traverse l’axe vers le bas : $f'(x)$ passe du positif au négatif.
- solution: $f$ monte, puis descend : elle a un maximum local en ${if: t > 0 | {r} | {s}}$.

## va-gra-04

- level: defis
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1
- where: r + d ≤ 3 ; 2*r + d ≠ 0
- let: s = r + d ; c = t*24/d^3 ; m = (r + s)/2 ; k = -c*(m^3/3 - (r+s)*m^2/2 + r*s*m)
- question: Voici la courbe de $f$. Quelle est celle de sa dérivée $f'$ ?
- figure: curve: {c/3}x^3 - ({c*(r+s)/2})x^2 + ({c*r*s})x + ({k}) | x: -5..5 | y: -5..5
- expect: choice
- answer: curve: {c}(x - ({r}))(x - ({s})) | x: -4..4 | y: -4..4
- wrong: curve: {-c}(x - ({r}))(x - ({s})) | x: -4..4 | y: -4..4
- wrong: curve: {c}(x + ({r}))(x + ({s})) | x: -4..4 | y: -4..4
- wrong: curve: {t}(x - ({m})) | x: -4..4 | y: -4..4
- hint: Cherchez d’abord où $f'(x)$ s’annule.
- solution: Les tangentes horizontales de $f$ sont en ${r}$ et en ${s}$ : $f'(x)$ s’y annule.
- solution: $f$ {if: t > 0 | monte, descend, puis monte | descend, monte, puis descend} : $f'(x)$ est {if: t > 0 | positif, négatif, puis positif | négatif, positif, puis négatif}.
- solution: Une seule courbe a ces zéros et ces signes.

## va-gra-05

- level: defis
- draw: a = 1 | -1 | 1/2 | -1/2 ; m = -2..2 ; n = 0 | 1 | 2
- let: k = a*(n - 1)*2 ; v = 2*max(0;1 - n)
- question: Voici la courbe de la *dérivée* $f'$. Combien $f$ a-t-elle d’extremums locaux ?
- figure: curve: {a}(x - ({m}))^2 + ({k}) | x: -5..5 | y: -5..5
- expect: choice
- answer: {v}
- wrong: 1
- wrong: {2 - v}
- wrong: 3
- hint: Un extremum demande que $f'(x)$ change de signe.
- solution: On regarde si la courbe de $f'$ traverse l’axe des abscisses.
- solution: {if: n = 0 | Elle le traverse deux fois : $f'(x)$ change deux fois de signe. | {if: n = 1 | Elle le touche sans le traverser : $f'(x)$ s’annule, mais ne change pas de signe. | Elle ne le rencontre pas : $f'(x)$ garde le même signe.}}
- solution: $f$ {if: n = 0 | a donc deux extremums locaux | garde toujours le même sens : elle n’a pas d’extremum}.

## va-gra-06

- level: bases
- draw: a = 1 | -1 | 2 | -2 ; m = -2..2 ; p = -3..3
- where: p ≠ m ; abs(a*(p - m)) ≤ 4 ; p ≠ 0 ; a*(p - m) ≠ p
- let: y = a*(p - m)
- question: La droite est la courbe de la *dérivée* $f'$. Quelle est la pente de la tangente à la courbe de $f$ au point d’abscisse ${p}$ ?
- figure: curve: {a}(x - ({m})) | x: -5..5 | y: -5..5 | points: ({p} ; {y}) | numbers
- expect: number
- answer: {y}
- wrong: {a}
- wrong: {-y}
- wrong: {p}
- hint: La pente de la tangente est $f'({p})$.
- solution: La pente de la tangente à la courbe de $f$ est $f'({p})$.
- solution: On lit cette valeur sur la courbe de $f'$ : c’est l’ordonnée du point marqué.
- solution: $f'({p}) = {y}$

## va-gra-07

- level: bases
- draw: a = 1 | -1 | 2 | -2 ; m = -3..3 ; t = 1 | -1
- where: m ≠ 0
- question: La droite est la courbe de la *dérivée* $f'$. Sur quel intervalle, borne comprise, $f$ est-elle {if: t > 0 | croissante | décroissante} ?
- figure: curve: {a}(x - ({m})) | x: -5..5 | y: -5..5 | numbers
- expect: interval
- answer: {if: a*t > 0 | [{m} ; +∞[ | ]-∞ ; {m}]}
- wrong: {if: a*t > 0 | ]-∞ ; {m}] | [{m} ; +∞[}
- wrong: ]-∞ ; +∞[
- wrong: [0 ; +∞[
- hint: Cherchez où la droite est {if: t > 0 | au-dessus | en dessous} de l’axe des abscisses.
- solution: $f$ est {if: t > 0 | croissante là où $f'(x)$ est positif | décroissante là où $f'(x)$ est négatif} : on regarde où la droite est {if: t > 0 | au-dessus | en dessous} de l’axe.
- solution: C’est {if: a*t > 0 | à droite | à gauche} de ${m}$ : sur ${if: a*t > 0 | [{m} ; +∞[ | ]-∞ ; {m}]}$.

## va-gra-08

- level: bases
- draw: a = 1 | -1 ; m = -2..2 ; d = 1..3 ; t = 1 | -1
- let: p = m + t*d
- where: abs(p) ≤ 4 ; p ≠ 0
- question: La droite est la courbe de la *dérivée* $f'$. Un point est marqué, à l’abscisse ${p}$. Que fait la fonction $f$ autour de cette valeur ?
- figure: curve: {a}(x - ({m})) | x: -5..5 | y: -5..5 | points: ({p} ; {a*t*d}) | numbers
- expect: choice
- answer: {if: a*t > 0 | elle est croissante | elle est décroissante}
- wrong: {if: a*t > 0 | elle est décroissante | elle est croissante}
- wrong: elle a un maximum
- wrong: elle a un minimum
- hint: Le point est-il au-dessus ou en dessous de l’axe des abscisses ?
- solution: Le point marqué est {if: a*t > 0 | au-dessus | en dessous} de l’axe : $f'({p}) = {a*t*d}$, un nombre {if: a*t > 0 | positif | négatif}.
- solution: Donc $f$ est {if: a*t > 0 | croissante | décroissante} autour de ${p}$. Que la droite monte ou descende ne compte pas.

## va-gra-09

- level: methodes
- draw: r = -3..1 ; d = 2 | 4 ; t = -1 | 1
- where: r + d ≤ 3
- let: s = r + d ; c = t*8/d^2
- question: Voici la courbe de la *dérivée* $f'$. Sur quel intervalle, bornes comprises, $f$ est-elle {if: t > 0 | décroissante | croissante} ?
- figure: curve: {c}(x - ({r}))(x - ({s})) | x: -5..5 | y: -5..5 | numbers
- expect: interval
- answer: [{r} ; {s}]
- wrong: ]-∞ ; {r}] ∪ [{s} ; +∞[
- wrong: ]-∞ ; {(r+s)/2}]
- wrong: [{(r+s)/2} ; +∞[
- hint: Regardez où la courbe est {if: t > 0 | en dessous | au-dessus} de l’axe des abscisses.
- solution: $f$ est {if: t > 0 | décroissante là où $f'(x)$ est négatif | croissante là où $f'(x)$ est positif}.
- solution: La courbe de $f'$ est {if: t > 0 | en dessous | au-dessus} de l’axe entre ${r}$ et ${s}$ : sur $[{r} ; {s}]$.

## va-gra-10

- level: defis
- draw: a = 1/2 | -1/2 | 1 | -1 ; m = -2..2 ; k = -7..7
- where: m ≠ 0 ; k ≠ 0
- question: La droite est la courbe de la *dérivée* $f'$, et $f(0) = {k}$. $f$ est du second degré. Donnez la forme développée de $f(x)$.
- figure: curve: {2*a}(x - ({m})) | x: -5..5 | y: -5..5 | numbers
- expect: expanded
- answer: {a}x^2 + {-2*a*m}x + {k}
- wrong: {2*a}x^2 + {-2*a*m}x + {k}
- wrong: {a}x^2 + {2*a*m}x + {k}
- wrong: {a}x^2 + {-2*a*m}x
- hint: Lisez l’équation de la droite. Si $f(x) = ax^2 + bx + c$, alors $f'(x) = 2ax + b$.
- solution: On lit la pente et l’ordonnée à l’origine de la droite : $f'(x) = {2*a}x + {-2*a*m}$.
- solution: Si $f(x) = ax^2 + bx + c$, alors $f'(x) = 2ax + b$. On compare :
- solution: $2a = {2*a}$, donc $a = {a}$
- solution: $b = {-2*a*m}$
- solution: Et $c = f(0) = {k}$ :
- solution: $f(x) = {a}x^2 + {-2*a*m}x + {k}$
