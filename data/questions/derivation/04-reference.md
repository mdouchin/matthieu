---
skill: de-fon
sheet: derivees
---

# Dérivées des fonctions de référence

## de-fon-01

- level: bases
- draw: n = 3..8
- question: Soit $f(x) = x^{n}$. Donnez $f'(x)$.
- expect: function
- answer: {n}x^{n-1}
- wrong: x^{n-1}
- wrong: {n}x^{n}
- wrong: {n-1}x^{n-1}
- hint: L’exposant descend devant, puis il perd 1.
- solution: La dérivée de $x^n$ est $nx^(n-1)$. Ici, $n = {n}$ :
- solution: $f'(x) = {n}x^({n} - 1) = {n}x^{n-1}$

## de-fon-02

- level: bases
- draw: a = -7..7 ; b = -9..9
- where: a ≠ 0 ; b ≠ 0 ; a ≠ b ; a + b ≠ 0
- question: Soit $f(x) = {a}x + {b}$. Donnez $f'(x)$.
- expect: function
- answer: {a}
- wrong: {a}x
- wrong: {a + b}
- wrong: {b}
- solution: La courbe de $f$ est une droite de pente ${a}$. Sa tangente, en chaque point, est la droite elle-même.
- solution: $f'(x) = {a}$

## de-fon-03

- level: bases
- draw: k = 1..9
- question: Soit $f(x) = {k}/x$. Donnez $f'(x)$ pour $x ≠ 0$.
- expect: function
- answer: -{k}/x^2
- wrong: {k}/x^2
- wrong: -{k}/x
- wrong: -{k}x^2
- hint: La dérivée de $1/x$ est $-1/x^2$.
- solution: $f(x) = {k} × (1/x)$
- solution: La dérivée de $1/x$ est $-1/x^2$. On la multiplie par ${k}$ :
- solution: $f'(x) = {k} × (-1/x^2) = -{k}/x^2$

## de-fon-04

- level: methodes
- draw: k = 3 | 5 | 7 | 9
- question: Soit $f(x) = {k}√x$. Donnez $f'(x)$ pour $x > 0$.
- expect: function
- answer: {k}/(2√x)
- wrong: {2*k}√x
- wrong: {k}/√x
- wrong: -{k}/(2√x)
- hint: La dérivée de $√x$ est $1/(2√x)$.
- solution: La dérivée de $√x$ est $1/(2√x)$. On la multiplie par ${k}$ :
- solution: $f'(x) = {k} × (1/(2√x)) = {k}/(2√x)$

## de-fon-05

- level: methodes
- draw: n = 2..6
- question: Soit $f(x) = 1/x^{n}$. Donnez $f'(x)$ pour $x ≠ 0$.
- expect: function
- answer: -{n}/x^{n+1}
- wrong: {n}/x^{n+1}
- wrong: -{n}/x^{n-1}
- wrong: 1/({n}x^{n-1})
- hint: Écrivez $f(x) = x^(-{n})$.
- solution: On écrit $f$ comme une puissance de $x$ :
- solution: $f(x) = 1/x^{n} = x^(-{n})$
- solution: La règle de $x^n$ vaut aussi pour un exposant négatif :
- solution: $f'(x) = -{n}x^(-{n} - 1) = -{n}x^(-{n+1}) = -{n}/x^{n+1}$

## de-fon-06

- level: bases
- draw: n = 4..8
- question: Quelle fonction a pour dérivée ${n}x^{n-1}$ ?
- expect: choice
- answer: $x^{n}$
- wrong: $x^{n-1}$
- wrong: ${n}x^{n}$
- wrong: ${n*(n-1)}x^{n-2}$
- solution: La dérivée de $x^n$ est $nx^(n-1)$.
- solution: On reconnaît cette forme avec $n = {n}$ : la fonction est $x^{n}$.

## de-fon-07

- level: methodes
- draw: r = 2..9
- let: a = r^2
- question: Soit $f(x) = √x$. Calculez $f'({a})$.
- expect: number
- answer: {1/(2*r)}
- wrong: {r}
- wrong: {1/r}
- wrong: {r/2}
- solution: $f'(x) = 1/(2√x)$
- solution: On remplace $x$ par ${a}$ :
- solution: $f'({a}) = 1/(2√{a}) = 1/(2 × {r}) = {1/(2*r)}$

## de-fon-08

- level: defis
- sheet: non-derivable
- draw: n = 1..3 ; k = 2..9
- question: Sur quel ensemble la fonction $f(x) = {if: n = 1 | {k}√x | {if: n = 2 | {k}/x | {k}x^3}}$ est-elle dérivable ?
- expect: choice
- answer: {if: n = 1 | $]0 ; +∞[$ | {if: n = 2 | $]-∞ ; 0[$ et $]0 ; +∞[$ | $ℝ$}}
- wrong: {if: n = 1 | $[0 ; +∞[$ | $[0 ; +∞[$}
- wrong: {if: n = 1 | $ℝ$ | $]0 ; +∞[$ seulement}
- wrong: {if: n = 3 | $]-∞ ; 0[$ et $]0 ; +∞[$ | {if: n = 1 | $]-∞ ; 0[$ | $ℝ$}}
- solution: {if: n = 1 | $√x$ est définie sur $[0 ; +∞[$. | {if: n = 2 | $1/x$ est définie pour $x ≠ 0$. | $x^3$ est définie sur $ℝ$.}}
- solution: {if: n = 1 | En 0, son taux de variation $1/√h$ devient aussi grand que l’on veut : elle n’est pas dérivable en 0. | {if: n = 2 | Sa dérivée $-1/x^2$ existe pour tout $x ≠ 0$. | Sa dérivée $3x^2$ existe pour tout réel $x$.}}
- solution: {if: n = 1 | Elle est donc dérivable sur $]0 ; +∞[$ : on retire 0. | {if: n = 2 | Elle est dérivable sur chacun des deux intervalles. | Elle est dérivable sur $ℝ$.}}
- solution: Multiplier par ${k}$ n’y change rien.

## de-fon-09

- level: defis
- sheet: non-derivable
- draw: a = -6..6
- where: a ≠ 0
- question: En quelle valeur de $x$ la fonction $f(x) = |x - {a}|$ n’est-elle pas dérivable ?
- expect: number
- answer: {a}
- wrong: 0
- wrong: {-a}
- wrong: 1
- hint: Où la courbe fait-elle un angle ?
- solution: Une valeur absolue change d’écriture là où son contenu s’annule :
- solution: $x - {a} = 0$
- solution: $x = {a}$
- solution: Avant ${a}$, $f(x) = -x + {a}$ : la pente est $-1$.
- solution: Après ${a}$, $f(x) = x - {a}$ : la pente est 1.
- solution: En ${a}$, le taux de variation vaut $-1$ d’un côté et 1 de l’autre : il n’a pas de limite.
- solution: $f$ n’est pas dérivable en ${a}$.
