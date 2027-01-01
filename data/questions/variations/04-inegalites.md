---
skill: va-ine
sheet: inegalites
---

# Établir une inégalité

## va-ine-01

- level: bases
- draw: p = -5..-1 ; m = 0..3 ; q = 4..7 ; k = -6..8 ; a = 2..6 ; b = 2..6 ; t = -1 | 1
- where: k ≠ m
- let: y = k + t*a ; z = k + t*b
- question: Voici le tableau de variations de $f$. Quelle inégalité est vraie pour tout $x$ de $[{p} ; {q}]$ ?
- figure: table: {p} ; {m} ; {q} | {if: t > 0 | {y} ↘ {k} ↗ {z} | {y} ↗ {k} ↘ {z}}
- expect: choice
- answer: ${if: t > 0 | f(x) ≥ {k} | f(x) ≤ {k}}$
- wrong: ${if: t > 0 | f(x) ≤ {k} | f(x) ≥ {k}}$
- wrong: ${if: t > 0 | f(x) ≥ {m} | f(x) ≤ {m}}$
- wrong: ${if: t > 0 | f(x) ≥ {max(y;z)} | f(x) ≤ {min(y;z)}}$
- solution: $f$ est {if: t > 0 | décroissante, puis croissante : ${k}$ est son minimum | croissante, puis décroissante : ${k}$ est son maximum}.
- solution: Toutes les images sont donc {if: t > 0 | supérieures | inférieures} ou égales à ${k}$ :
- solution: ${if: t > 0 | f(x) ≥ {k} | f(x) ≤ {k}}$

## va-ine-02

- level: bases
- draw: p = -4..2 ; d = 2..5 ; y = -5..5 ; e = 2..7 ; t = -1 | 1
- let: q = p + d ; z = y + t*e ; m = min(y;z) ; k = max(y;z)
- question: $f$ est {if: t > 0 | croissante | décroissante} sur $[{p} ; {q}]$, avec $f({p}) = {y}$ et $f({q}) = {z}$. Quel encadrement est vrai pour tout $x$ de cet intervalle ?
- expect: choice
- answer: ${m} ≤ f(x) ≤ {k}$
- wrong: ${p} ≤ f(x) ≤ {q}$
- wrong: ${m - 1} ≤ f(x) ≤ {k - 1}$
- wrong: $f(x) ≥ {k}$
- solution: $f$ est {if: t > 0 | croissante | décroissante} : ses valeurs extrêmes sont aux bornes.
- solution: La plus petite image est ${m}$, la plus grande est ${k}$.
- solution: ${m} ≤ f(x) ≤ {k}$

## va-ine-03

- level: methodes
- draw: a = 1..8
- let: m = a^2
- question: Quel est le plus grand nombre $m$ tel que $x + {m}/x ≥ m$ pour tout $x > 0$ ?
- expect: number
- answer: {2*a}
- wrong: {a}
- wrong: {m + 1}
- wrong: 0
- hint: Ce nombre est le minimum de $f(x) = x + {m}/x$ sur $]0 ; +∞[$.
- solution: On étudie $f(x) = x + {m}/x$ sur $]0 ; +∞[$ :
- solution: $f'(x) = 1 - {m}/x^2 = (x^2 - {m})/x^2$
- solution: $f'(x)$ est négatif avant ${a}$, positif après : le minimum est atteint en ${a}$.
- solution: $f({a}) = {a} + {m}/{a} = {a} + {a} = {2*a}$
- solution: Donc $x + {m}/x ≥ {2*a}$ pour tout $x > 0$. Il y a égalité pour $x = {a}$.

## va-ine-04

- level: methodes
- draw: r = -3..3 ; a = 1..6
- where: r ≠ 0
- let: c = -(r^3 + a*r)
- question: Soit $f(x) = x^3 + {a}x + {c}$. On remarque que $f({r}) = 0$. Résolvez $f(x) ≥ 0$.
- expect: interval
- answer: [{r} ; +∞[
- wrong: ]-∞ ; {r}]
- wrong: ]{r} ; +∞[
- wrong: [{-r} ; +∞[
- hint: Montrez que $f$ est strictement croissante.
- solution: On dérive :
- solution: $f'(x) = 3x^2 + {a}$
- solution: $f'(x) ≥ {a} > 0$ : $f$ est strictement croissante sur $ℝ$.
- solution: Si $x ≥ {r}$, alors $f(x) ≥ f({r})$, c’est-à-dire $f(x) ≥ 0$.
- solution: Si $x < {r}$, alors $f(x) < 0$.
- solution: $S = [{r} ; +∞[$

## va-ine-05

- level: defis
- draw: a = 1 | 2 | 3 ; n = -8..8
- where: n ≠ 0
- let: b = 3*a^2 ; c = n + 2*a^3
- question: Quel est le plus grand nombre $m$ tel que $x^3 - {b}x + {c} ≥ m$ pour tout $x ≥ 0$ ?
- expect: number
- answer: {n}
- wrong: {c}
- wrong: {a}
- wrong: {n + 4*a^3}
- hint: Cherchez le minimum de $f(x) = x^3 - {b}x + {c}$ sur $[0 ; +∞[$.
- solution: On étudie $f(x) = x^3 - {b}x + {c}$ sur $[0 ; +∞[$ :
- solution: $f'(x) = 3x^2 - {b} = 3(x - {a})(x + {a})$
- solution: Pour $x ≥ 0$, $f'(x)$ est négatif avant ${a}$ et positif après : le minimum est $f({a})$.
- solution: $f({a}) = {a}^3 - {b} × {a} + ({c}) = {a^3} - {b*a} + ({c}) = {n}$
- solution: Donc $x^3 - {b}x + {c} ≥ {n}$ pour tout $x ≥ 0$.

## va-ine-06

- level: defis
- draw: y = -8..-2 ; a = 4..12 ; b = 4..12 ; c = 3..9 ; r = -2..0 ; s = 1..3 ; v = -8..8
- let: z = y + a ; w = z - b ; g = w + c ; n = max(0;sign((v-y)*(z-v))) + max(0;sign((v-w)*(z-v))) + max(0;sign((v-w)*(g-v)))
- where: v ≠ y ; v ≠ z ; v ≠ w ; v ≠ g
- question: Voici le tableau de variations de $f$. Combien l’équation $f(x) = {v}$ a-t-elle de solutions sur $[-5 ; 5]$ ?
- figure: table: -5 ; {r} ; {s} ; 5 | {y} ↗ {z} ↘ {w} ↗ {g}
- expect: choice
- answer: {n}
- wrong: {if: n = 0 | 1 | 0}
- wrong: {if: n = 2 | 1 | 2}
- wrong: {if: n = 3 | 1 | 3}
- hint: Pour chaque flèche, regardez si $f(x)$ passe par ${v}$.
- solution: De ${y}$ à ${z}$ : {if: (v-y)*(z-v) > 0 | $f(x)$ passe une fois par ${v}$ | $f(x)$ ne passe pas par ${v}$}.
- solution: De ${z}$ à ${w}$ : {if: (v-w)*(z-v) > 0 | $f(x)$ passe une fois par ${v}$ | $f(x)$ ne passe pas par ${v}$}.
- solution: De ${w}$ à ${g}$ : {if: (v-w)*(g-v) > 0 | $f(x)$ passe une fois par ${v}$ | $f(x)$ ne passe pas par ${v}$}.
- solution: Nombre de solutions : ${n}$.

## va-ine-07

- level: bases
- draw: a = -5..4 ; d = 1..4 ; t = -1 | 1
- let: b = a + d
- question: $f$ est strictement {if: t > 0 | croissante | décroissante} sur $ℝ$. Comparez $f({a})$ et $f({b})$.
- expect: choice
- answer: ${if: t > 0 | f({a}) < f({b}) | f({a}) > f({b})}$
- wrong: ${if: t > 0 | f({a}) > f({b}) | f({a}) < f({b})}$
- wrong: $f({a}) = f({b})$
- wrong: on ne peut pas savoir
- solution: On range les nombres : ${a} < {b}$.
- solution: Une fonction strictement {if: t > 0 | croissante garde l’ordre | décroissante change l’ordre} :
- solution: ${if: t > 0 | f({a}) < f({b}) | f({a}) > f({b})}$

## va-ine-08

- level: methodes
- draw: m = 3..9
- question: Quelle est la plus petite valeur de $c$ telle que $x^2 - {2*m}x + c ≥ 0$ pour tout réel $x$ ?
- expect: number
- answer: {m^2}
- wrong: {2*m}
- wrong: {m}
- wrong: {m^2 + 1}
- hint: Étudiez $f(x) = x^2 - {2*m}x + c$. Que vaut son minimum ?
- solution: On étudie $f(x) = x^2 - {2*m}x + c$. Sa dérivée est $f'(x) = 2x - {2*m}$, négative avant {m}, positive après.
- solution: Le minimum est atteint en {m} :
- solution: $f({m}) = {m^2} - {2*m^2} + c = c - {m^2}$
- solution: Il faut que ce minimum soit positif ou nul : $c ≥ {m^2}$. La plus petite valeur est {m^2}.

## va-ine-09

- level: defis
- draw: c = -5..6 ; p = 1..9 ; y = -9..9 ; t = 1 | -1
- where: 2*c - p ≠ 0
- let: a = 2*c - p
- question: $f$ est strictement {if: t > 0 | croissante | décroissante} sur $ℝ$, et $f({a}) = {y}$. Résolvez $f(2x - {p}) < {y}$.
- expect: interval
- answer: {if: t > 0 | ]-∞ ; {c}[ | ]{c} ; +∞[}
- wrong: {if: t > 0 | ]{c} ; +∞[ | ]-∞ ; {c}[}
- wrong: {if: t > 0 | ]-∞ ; {a}[ | ]{a} ; +∞[}
- wrong: {if: t > 0 | ]-∞ ; {c}] | [{c} ; +∞[}
- hint: Remplacez ${y}$ par $f({a})$, puis comparez $2x - {p}$ et ${a}$.
- solution: On remplace ${y}$ par $f({a})$ : on cherche les $x$ tels que $f(2x - {p}) < f({a})$.
- solution: $f$ est strictement {if: t > 0 | croissante : elle garde l’ordre. | décroissante : elle change l’ordre.}
- solution: $2x - {p} {if: t > 0 | < | >} {a}$
- solution: $2x {if: t > 0 | < | >} {a+p}$
- solution: $x {if: t > 0 | < | >} {c}$
- solution: $S = {if: t > 0 | ]-∞ ; {c}[ | ]{c} ; +∞[}$
