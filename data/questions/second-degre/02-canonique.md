---
skill: sd-can
sheet: canonique
---

# Forme canonique

## sd-can-01

- level: bases
- draw: a = 1..4 ; m = -6..6 ; k = -8..8 ; t = -1 | 1
- where: m ≠ 0 ; k ≠ 0 ; abs(m) ≠ abs(k)
- question: Soit $f(x) = {t*a}(x - {m})^2 + {k}$. Quelle est l’abscisse du sommet de sa parabole ?
- expect: number
- answer: {m}
- wrong: {-m}
- wrong: {k}
- wrong: {-k}
- hint: Comparez avec $a(x - α)^2 + β$. Attention au signe devant $α$.
- solution: On compare avec la forme canonique $a(x - α)^2 + β$, dont le sommet est $(α ; β)$.
- solution: $f(x) = {t*a}(x - {m})^2 + {k}$
- solution: On lit $x - α = x - {m}$, donc $α = {m}$.
- solution: L’abscisse du sommet est ${m}$.

## sd-can-02

- level: bases
- draw: m = -7..7
- where: m ≠ 0 ; abs(m) ≠ 1 ; abs(m) ≠ 2 ; abs(m) ≠ 4
- question: Complétez : $x^2 + {2*m}x = (x + {m})^2 - …$
- expect: number
- answer: {m^2}
- wrong: {2*m}
- wrong: {4*m^2}
- wrong: {abs(m)}
- hint: Développez $(x + {m})^2$ : qu’y a-t-il en trop ?
- solution: On développe le carré :
- solution: $(x + {m})^2 = x^2 + {2*m}x + {m^2}$
- solution: Il y a ${m^2}$ en trop par rapport à $x^2 + {2*m}x$. On le retire :
- solution: $x^2 + {2*m}x = (x + {m})^2 - {m^2}$

## sd-can-03

- level: methodes
- draw: m = -6..6 ; k = -9..9
- where: m ≠ 0 ; k ≠ 0 ; m^2 + k ≠ 0
- let: b = -2*m ; c = m^2 + k
- question: Mettez $f(x) = x^2 + {b}x + {c}$ sous forme canonique.
- expect: canonical
- answer: (x - {m})^2 + {k}
- wrong: (x + {m})^2 + {k}
- wrong: (x - {m})^2 + {c}
- wrong: (x - {m})^2 + {-k}
- hint: $x^2 + {b}x$ est le début du développement de $(x - {m})^2$.
- solution: La moitié de ${b}$ est ${-m}$. On écrit le début du carré :
- solution: $x^2 + {b}x = (x - {m})^2 - {m^2}$
- solution: On remplace dans $f(x)$, puis on réduit :
- solution: $f(x) = x^2 + {b}x + {c} = (x - {m})^2 - {m^2} + {c} = (x - {m})^2 + {k}$

## sd-can-04

- level: bases
- draw: a = 1..4 ; m = -6..6 ; k = -8..8 ; t = -1 | 1
- where: m ≠ 0 ; k ≠ 0 ; abs(m) ≠ abs(k)
- question: Quelles sont les coordonnées du sommet de la parabole d’équation $y = {t*a}(x - {m})^2 + {k}$ ?
- expect: choice
- answer: $({m} ; {k})$
- wrong: $({-m} ; {k})$
- wrong: $({k} ; {m})$
- wrong: $({m} ; {-k})$
- solution: On compare avec la forme canonique $a(x - α)^2 + β$, dont le sommet est $(α ; β)$.
- solution: On lit $x - α = x - {m}$, donc $α = {m}$.
- solution: On lit $β = {k}$.
- solution: Le sommet est $({m} ; {k})$.

## sd-can-05

- level: defis
- draw: a = 2 | 3 | -1 | -2 ; m = -4..4 ; k = -9..9
- where: m ≠ 0 ; k ≠ 0 ; a * m^2 + k ≠ 0
- let: b = -2*a*m ; c = a*m^2 + k
- question: Mettez $f(x) = {a}x^2 + {b}x + {c}$ sous forme canonique.
- expect: canonical
- answer: {a}(x - {m})^2 + {k}
- wrong: {a}(x + {m})^2 + {k}
- wrong: {a}(x - {m})^2 + {c}
- wrong: {a}(x - {m})^2 + {-k}
- hint: Mettez d’abord ${a}$ en facteur dans les deux premiers termes.
- solution: On met ${a}$ en facteur dans les deux premiers termes :
- solution: $f(x) = {a}x^2 + {b}x + {c} = {a}(x^2 - {2*m}x) + {c}$
- solution: On complète le carré dans la parenthèse :
- solution: $x^2 - {2*m}x = (x - {m})^2 - {m^2}$
- solution: On remplace, on distribue ${a}$, puis on réduit :
- solution: $f(x) = {a}((x - {m})^2 - {m^2}) + {c} = {a}(x - {m})^2 - {a*m^2} + {c} = {a}(x - {m})^2 + {k}$

## sd-can-06

- level: defis
- draw: b = -7 | -5 | -3 | -1 | 1 | 3 | 5 | 7 ; c = -4..6
- where: c ≠ 0 ; b^2 ≠ 4*c
- let: k = c - b^2/4
- question: Mettez $f(x) = x^2 + {b}x + {c}$ sous forme canonique.
- expect: canonical
- answer: (x + {b/2})^2 + {k}
- wrong: (x - {b/2})^2 + {k}
- wrong: (x + {b/2})^2 + {c}
- wrong: (x + {b/2})^2 + {c - b^2}
- hint: La moitié de ${b}$ est ${b/2}$, et son carré ${b^2/4}$.
- solution: La moitié de ${b}$ est ${b/2}$. On écrit le début du carré :
- solution: $x^2 + {b}x = (x + {b/2})^2 - ({b/2})^2 = (x + {b/2})^2 - {b^2/4}$
- solution: On remplace dans $f(x)$, puis on réduit au même dénominateur :
- solution: $f(x) = (x + {b/2})^2 - {b^2/4} + {c} = (x + {b/2})^2 - {b^2}/4 + ({4*c})/4 = (x + {b/2})^2 + {k}$

## sd-can-07

- level: methodes
- draw: a = 1 | 2 | -1 | -2 ; m = -4..4 ; k = -6..6 ; d = 1 | 2
- where: m ≠ 0 ; k ≠ 0
- let: p = m + d ; v = a*d^2 + k
- question: La parabole de $f$ a pour sommet $S({m} ; {k})$ et passe par $A({p} ; {v})$. Quelle est la forme canonique de $f$ ?
- expect: canonical
- answer: {a}(x - {m})^2 + {k}
- wrong: {a}(x + {m})^2 + {k}
- wrong: {-a}(x - {m})^2 + {k}
- wrong: {a+3}(x - {m})^2 + {k}
- hint: $f(x) = a(x - {m})^2 + {k}$ : il reste à trouver $a$ avec le point $A$.
- solution: Le sommet est $S({m} ; {k})$, donc $α = {m}$ et $β = {k}$ :
- solution: $f(x) = a(x - {m})^2 + {k}$
- solution: Le point $A$ est sur la parabole, donc $f({p}) = {v}$ :
- solution: $a({p} - ({m}))^2 + {k} = {v}$
- solution: ${d^2}a + {k} = {v}$
- solution: ${d^2}a = {v-k}$
- solution: $a = {a}$
- solution: On remplace $a$ :
- solution: $f(x) = {a}(x - {m})^2 + {k}$

## sd-can-08

- level: methodes
- draw: m = 2..6 ; c = 1..9
- where: c ≠ m^2
- question: Un élève écrit $x^2 + {2*m}x + {c} = (x + {m})^2 + {c}$. Quelle est son erreur ?
- expect: choice
- answer: il a oublié de retirer ${m^2}$
- wrong: il fallait écrire $x + {2*m}$ dans la parenthèse
- wrong: il fallait écrire $x - {m}$ dans la parenthèse
- wrong: aucune, sa forme canonique est juste
- hint: Développez $(x + {m})^2$.
- solution: On développe : $(x + {m})^2 = x^2 + {2*m}x + {m^2}$.
- solution: Il y a ${m^2}$ de trop. On le retire :
- solution: $x^2 + {2*m}x + {c} = (x + {m})^2 - {m^2} + {c} = (x + {m})^2 + {c - m^2}$

## sd-can-09

- level: defis
- draw: m = 2..7 ; k = -9..9
- where: k ≠ 0 ; m^2 + k ≠ 0 ; k ≠ m^2
- question: Soit $f(x) = x^2 - {2*m}x + c$. Pour quelle valeur de $c$ le minimum de $f$ est-il égal à ${k}$ ?
- expect: number
- answer: {m^2 + k}
- wrong: {k - m^2}
- wrong: {k}
- wrong: {m^2}
- hint: Écrivez la forme canonique, avec la lettre $c$.
- solution: On complète le carré :
- solution: $f(x) = (x - {m})^2 - {m^2} + c$
- solution: Le minimum est $c - {m^2}$. On veut qu’il soit égal à ${k}$ :
- solution: $c = {k} + {m^2} = {m^2 + k}$
