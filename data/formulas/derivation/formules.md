---
level: bases
---

# Formules à connaître

## fo-de-01

- sheet: taux
- name: Le taux de variation entre $a$ et $b$
- left: T
- answer: (f(b) - f(a))/(b - a)
- gap: (f(b) - f(a))/(…)
- fill: b - a
- gap: (…)/(b - a)
- fill: f(b) - f(a)
- wrong: (f(b) - f(a))/(a - b)
- wrong: (b - a)/(f(b) - f(a))
- wrong: f(b) - f(a)
- note: C’est la pente de la sécante.

## fo-de-02

- sheet: taux
- name: Le taux de variation entre $a$ et $a + h$
- left: T
- answer: (f(a + h) - f(a))/h
- gap: (f(a + h) - …)/h
- fill: f(a)
- gap: (f(a + h) - f(a))/…
- fill: h
- wrong: (f(a + h) - f(a))/a
- wrong: (f(h) - f(a))/h
- wrong: f(a + h) - f(a)
- note: Le dénominateur est $(a + h) - a = h$.

## fo-de-03

- sheet: nombre-derive
- question: Qu’est-ce que $f'(a)$ ?
- answer: la limite du taux de variation entre $a$ et $a + h$, quand $h$ tend vers 0
- wrong: l’image de $a$ par $f$
- wrong: le taux de variation entre 0 et $a$
- wrong: la limite de $f(a + h)$ quand $h$ tend vers 0
- note: On simplifie d’abord par $h$, puis on le fait tendre vers 0.

## fo-de-04

- sheet: nombre-derive
- question: Sur la courbe de $f$, que représente $f'(a)$ ?
- answer: la pente de la tangente au point d’abscisse $a$
- wrong: l’ordonnée du point d’abscisse $a$
- wrong: la hauteur où la tangente coupe l’axe vertical
- note: L’ordonnée du point, c’est $f(a)$.

## fo-de-05

- sheet: lire-derivee
- question: Au point d’abscisse $a$, la tangente est horizontale. Que vaut $f'(a)$ ?
- answer: 0
- wrong: 1
- wrong: $f(a)$
- wrong: on ne peut pas savoir
- note: Une droite horizontale a une pente nulle.

## fo-de-06

- sheet: tangente
- name: L’équation de la tangente au point d’abscisse $a$
- left: y
- answer: f(a) + f'(a)(x - a)
- gap: f(a) + …(x - a)
- fill: f'(a)
- gap: … + f'(a)(x - a)
- fill: f(a)
- gap: f(a) + f'(a)(…)
- fill: x - a
- wrong: f'(a) + f(a)(x - a)
- wrong: f(a) + f'(a)(x + a)
- wrong: f(a) + f'(a)x
- note: Elle passe par $(a ; f(a))$, avec la pente $f'(a)$.

## fo-de-07

- sheet: derivees
- name: La dérivée de $x^2$
- left: (x^2)'
- answer: 2x
- gap: 2…
- fill: x
- gap: …x
- fill: 2
- wrong: x
- wrong: 2x^2
- wrong: x^2
- note: C’est le cas $n = 2$ de $nx^(n-1)$.

## fo-de-08

- sheet: derivees
- name: La dérivée de $x^3$
- left: (x^3)'
- answer: 3x^2
- gap: 3…
- fill: x^2
- gap: …x^2
- fill: 3
- wrong: 3x
- wrong: x^2
- wrong: 3x^3
- note: C’est le cas $n = 3$ de $nx^(n-1)$.

## fo-de-09

- sheet: derivees
- name: La dérivée de $x^n$
- left: (x^n)'
- answer: nx^(n-1)
- gap: nx^…
- fill: n - 1
- gap: …x^(n-1)
- fill: n
- wrong: x^(n-1)
- wrong: nx^n
- wrong: (n-1)x^n
- note: L’exposant descend devant, puis il perd 1.

## fo-de-10

- sheet: derivees
- name: La dérivée de $1/x$
- left: (1/x)'
- answer: -1/x^2
- gap: -1/…
- fill: x^2
- wrong: 1/x^2
- wrong: -1/x
- wrong: -x^2
- note: Attention au signe moins.

## fo-de-11

- sheet: derivees
- name: La dérivée de $√x$
- left: (√x)'
- answer: 1/(2√x)
- gap: 1/(2…)
- fill: √x
- gap: 1/(…√x)
- fill: 2
- wrong: 2√x
- wrong: 1/√x
- wrong: -1/(2√x)
- note: Elle existe seulement pour $x > 0$.

## fo-de-12

- sheet: operations
- name: La dérivée d’une somme
- left: (u + v)'
- answer: u' + v'
- gap: u' + …
- fill: v'
- gap: … + v'
- fill: u'
- gap: u' … v'
- fill: +
- wrong: u'v'
- wrong: u'v + uv'
- wrong: u + v'
- note: On dérive terme par terme.

## fo-de-13

- sheet: operations
- name: La dérivée de $ku$, où $k$ est une constante
- left: (ku)'
- answer: ku'
- gap: k…
- fill: u'
- gap: …u'
- fill: k
- wrong: u'
- wrong: k + u'
- wrong: k'u'
- note: Une constante qui multiplie reste devant.

## fo-de-14

- sheet: produit-derivee
- name: La dérivée d’un produit
- left: (uv)'
- answer: u'v + uv'
- gap: u'v + …
- fill: uv'
- gap: … + uv'
- fill: u'v
- gap: u'v … uv'
- fill: +
- wrong: u'v'
- wrong: u'v - uv'
- wrong: u' + v'
- note: Chaque facteur est dérivé à son tour.

## fo-de-15

- sheet: quotient-derivee
- name: La dérivée d’un inverse
- left: (1/v)'
- answer: -v'/v^2
- gap: -…/v^2
- fill: v'
- gap: -v'/…
- fill: v^2
- wrong: v'/v^2
- wrong: -1/v^2
- wrong: 1/v'
- note: Exemple : $1/x$ a pour dérivée $-1/x^2$.

## fo-de-16

- sheet: quotient-derivee
- name: La dérivée d’un quotient
- left: (u/v)'
- answer: (u'v - uv')/v^2
- gap: (u'v - …)/v^2
- fill: uv'
- gap: (u'v - uv')/…
- fill: v^2
- gap: (u'v … uv')/v^2
- fill: −
- wrong: (u'v + uv')/v^2
- wrong: u'/v'
- wrong: (uv' - u'v)/v^2
- note: L’ordre compte : $u'v$ d’abord.

## fo-de-17

- sheet: approximation
- name: L’approximation affine de $f(a + h)$, pour $h$ proche de 0
- left: f(a + h)
- answer: f(a) + f'(a)h
- gap: f(a) + …h
- fill: f'(a)
- gap: … + f'(a)h
- fill: f(a)
- wrong: f(a) + f(h)
- wrong: f'(a) + f(a)h
- wrong: f(a) + h
- note: Près du point de contact, la courbe et la tangente sont presque confondues.
- sign: ≈

## fo-de-18

- sheet: non-derivable
- question: En quelle valeur la fonction $√x$ est-elle définie, mais pas dérivable ?
- answer: 0
- wrong: 1
- wrong: $-1$
- wrong: aucune : elle est dérivable partout
- note: Sa tangente en 0 est verticale : elle n’a pas de pente.
