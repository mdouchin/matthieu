---
skill: va-ext
sheet: extremums
---

# Minimum et maximum

## va-ext-01

- level: bases
- draw: a = -6..6 ; t = -1 | 1
- where: a ≠ 0
- question: $f'(x)$ s’annule en ${a}$, en passant {if: t > 0 | du négatif au positif | du positif au négatif}. Que peut-on dire de $f$ ?
- expect: choice
- answer: {if: t > 0 | elle a un minimum local en ${a}$ | elle a un maximum local en ${a}$}
- wrong: {if: t > 0 | elle a un maximum local en ${a}$ | elle a un minimum local en ${a}$}
- wrong: elle s’annule en ${a}$
- wrong: elle n’a ni minimum ni maximum en ${a}$
- solution: Avant ${a}$, $f'(x)$ est {if: t > 0 | négatif : $f$ descend | positif : $f$ monte}.
- solution: Après ${a}$, $f'(x)$ est {if: t > 0 | positif : $f$ monte | négatif : $f$ descend}.
- solution: $f$ a donc un {if: t > 0 | minimum | maximum} local en ${a}$.

## va-ext-02

- level: methodes
- draw: y = -5..4 ; a = 2..8 ; b = 2..8 ; c = 2..8 ; p = -5..-3 ; r = -2..0 ; s = 1..3 ; q = 4..6
- let: z = y + a ; w = z - b ; v = w + c
- where: v ≠ z ; w ≠ y
- question: Voici le tableau de variations de $f$. Quel est le *maximum* de $f$ sur $[{p} ; {q}]$ ?
- figure: table: {p} ; {r} ; {s} ; {q} | {y} ↗ {z} ↘ {w} ↗ {v}
- expect: number
- answer: {max(z;v)}
- wrong: {min(z;v)}
- wrong: {if: z > v | {r} | {q}}
- wrong: {z + v}
- hint: Comparez aussi les images aux bornes de l’intervalle.
- solution: $f$ monte jusqu’à ${z}$, puis redescend, puis remonte jusqu’à ${v}$.
- solution: On compare ces deux valeurs : la plus grande est ${max(z;v)}$.
- solution: Le maximum de $f$ est ${max(z;v)}$, atteint en ${if: z > v | {r} | {q}}$.

## va-ext-03

- level: methodes
- draw: d = 1 | 2 ; c = -6..6 ; n = 1 | 2 | 3
- where: c ≠ 0 ; n ≠ 2*d - 1
- let: q = d + n ; y = c + 2*d^3 ; z = q^3 - 3*d^2*q + c ; w = c - 2*d^3
- question: Soit $f(x) = x^3 - {3*d^2}x + {c}$ sur $[0 ; {q}]$. Quel est le minimum de $f$ sur cet intervalle ?
- expect: number
- answer: {w}
- wrong: {c}
- wrong: {d}
- wrong: {z}
- hint: Cherchez où $f'(x)$ s’annule dans l’intervalle.
- solution: $f'(x) = 3x^2 - {3*d^2} = 3(x - {d})(x + {d})$
- solution: Dans $[0 ; {q}]$, $f'(x)$ s’annule seulement en ${d}$. Il est négatif avant, positif après.
- solution: $f$ est donc décroissante, puis croissante : son minimum est $f({d})$.
- solution: $f({d}) = {d}^3 - {3*d^2} × {d} + ({c}) = {d^3} - {3*d^3} + ({c}) = {w}$

## va-ext-04

- level: methodes
- draw: a = 1..7 ; k = 1..4
- let: m = k*a^2
- question: Pour $x > 0$, soit $f(x) = {k}x + {m}/x$. Quel est le minimum de $f$ ?
- expect: number
- answer: {2*k*a}
- wrong: {a}
- wrong: {k*a}
- wrong: {k + m + 1}
- hint: Cherchez pour quel $x > 0$ la dérivée s’annule, puis calculez l’image.
- solution: $f'(x) = {k} - {m}/x^2 = ({k}x^2 - {m})/x^2$
- solution: $f'(x) = 0$ pour $x^2 = {a^2}$, donc $x = {a}$ puisque $x > 0$.
- solution: $f'(x)$ est négatif avant ${a}$ et positif après : $f$ a un minimum en ${a}$.
- solution: $f({a}) = {k} × {a} + {m}/{a} = {k*a} + {k*a} = {2*k*a}$

## va-ext-05

- level: bases
- draw: a = 1 | 2 | 3 | -1 | -2 ; m = -6..6 ; c = -9..9
- where: m ≠ 0 ; c ≠ 0 ; c ≠ m
- let: b = -2*a*m
- question: Soit $f(x) = {a}x^2 + {b}x + {c}$. Avec la dérivée, trouvez en quelle valeur de $x$ la fonction $f$ a un {if: a > 0 | minimum | maximum}.
- expect: number
- answer: {m}
- wrong: {-m}
- wrong: {2*m}
- wrong: {c}
- hint: Résolvez $f'(x) = 0$.
- solution: On dérive :
- solution: $f'(x) = {2*a}x + {b}$
- solution: On résout $f'(x) = 0$ :
- solution: ${2*a}x + {b} = 0$
- solution: $x = {-b}/({2*a}) = {m}$
- solution: $f'(x)$ change de signe en ${m}$ : c’est bien un {if: a > 0 | minimum | maximum}. On retrouve $α = -b/(2a)$.

## va-ext-06

- level: defis
- draw: a = -5..5 ; b = -9..9
- where: a ≠ 0 ; b ≠ 0
- question: Soit $f(x) = (x - {a})^3 + {b}$. On admet que $f'(x) = 3(x - {a})^2$. $f$ a-t-elle un extremum en ${a}$ ?
- expect: choice
- answer: Non : $f'({a}) = 0$, mais $f'(x)$ ne change pas de signe.
- wrong: Oui, un minimum, car $f'({a}) = 0$.
- wrong: Oui, un maximum, car $f'({a}) = 0$.
- wrong: Non, car $f'({a})$ n’est pas nul.
- solution: $f'({a}) = 0$ : la tangente est horizontale en ${a}$.
- solution: Mais $3(x - {a})^2$ est positif avant ${a}$ comme après.
- solution: $f$ est croissante des deux côtés : elle n’a pas d’extremum en ${a}$.

## va-ext-07

- level: methodes
- draw: r = -4..3 ; d = 2 | 4 ; c = -5..5
- where: r ≠ 0 ; r + d ≠ 0 ; 2*r + d ≠ 0 ; c ≠ 0
- let: s = r + d ; b = -3*(r + s)/2 ; m = 3*r*s
- question: Soit $f(x) = x^3 + {b}x^2 + {m}x + {c}$. En quelle valeur de $x$ a-t-elle un *maximum local* ?
- expect: number
- answer: {r}
- wrong: {s}
- wrong: {-r}
- wrong: {(r + s)/2}
- hint: Cherchez où $f'(x)$ s’annule en passant du positif au négatif.
- solution: $f'(x) = 3x^2 + {2*b}x + {m} = 3(x - {r})(x - {s})$
- solution: $f'(x)$ est positif avant ${r}$, négatif entre ${r}$ et ${s}$, positif après.
- solution: En ${r}$, $f$ monte puis descend : c’est un maximum local.
- solution: En ${s}$, elle descend puis monte : c’est un minimum local.

## va-ext-08

- level: defis
- draw: p = 1..9
- question: Pour $x > 0$, soit $f(x) = x + a/x$, où $a$ est un nombre positif. Pour quelle valeur de $a$ le minimum de $f$ est-il atteint en ${p}$ ?
- expect: number
- answer: {p^2}
- wrong: {p}
- wrong: {2*p}
- wrong: {p^2 + 1}
- hint: Écrivez que $f'({p}) = 0$.
- solution: On dérive en gardant la lettre $a$ :
- solution: $f'(x) = 1 - a/x^2$
- solution: Au minimum, la dérivée s’annule : $f'({p}) = 0$.
- solution: $1 - a/{p^2} = 0$
- solution: $a = {p^2}$
- solution: On vérifie : $f'(x)$ est négatif avant ${p}$, positif après.
