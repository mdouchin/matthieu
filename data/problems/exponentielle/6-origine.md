---
id: ex-prb-6
level: defis
skill: ex-prb
sheet: exp-etudier
draw: k = 2..6
---

# Une tangente qui passe par l’origine

On cherche si une tangente à la courbe de $f(x) = e^({k}x)$ passe par l’origine du repère. On note $a$ l’abscisse du point de contact.

## Question

- sheet: exp-deriver
- question: Dérivez $f$. Quelle est la pente de la tangente au point d’abscisse $a$ ?
- expect: choice
- answer: ${k}e^({k}a)$
- wrong: $e^({k}a)$
- wrong: ${k}ae^({k}a)$
- wrong: ${k}a$
- hint: La dérivée de $e^({k}x)$ est ${k}e^({k}x)$.
- solution: $f'(x) = {k}e^({k}x)$, donc la pente est $f'(a) = {k}e^({k}a)$.

## Question

- question: L’équation de cette tangente est $y = f(a) + f'(a)(x - a)$. Quelle est son ordonnée pour $x = 0$ ?
- expect: choice
- answer: $(1 - {k}a)e^({k}a)$
- wrong: $(1 + {k}a)e^({k}a)$
- wrong: $e^({k}a) - a$
- wrong: $(1 - a)e^({k}a)$
- hint: Remplacez $x$ par 0, puis mettez $e^({k}a)$ en facteur.
- solution: $y = e^({k}a) + {k}e^({k}a)(0 - a)$
- solution: $y = e^({k}a) - {k}ae^({k}a) = (1 - {k}a)e^({k}a)$

## Question

- sheet: exp-equations
- question: La tangente passe par l’origine quand cette ordonnée, $(1 - {k}a)e^({k}a)$, est nulle. Pour quelle valeur de $a$ ?
- expect: number
- answer: {1/k}
- wrong: {k}
- wrong: 0
- wrong: {-1/k}
- hint: Une exponentielle n’est jamais nulle.
- solution: $e^({k}a)$ n’est jamais nul, donc $1 - {k}a = 0$.
- solution: $a = {1/k}$ : il y a une seule tangente qui convient.

## Question

- question: Calculez la pente ${k}e^({k}a)$ pour cette valeur de $a$. Quelle est l’équation de la tangente ?
- expect: line
- answer: {k}ex
- wrong: {k}x
- wrong: ex
- wrong: {k}ex + 1
- hint: L’exposant vaut ${k} × {1/k}$.
- solution: ${k}a = {k} × {1/k} = 1$, donc la pente est ${k}e^1 = {k}e$.
- solution: La droite passe par l’origine : $y = {k}ex$.

## Question

- sheet: exp-signe
- question: On étudie $g(x) = e^({k}x) - {k}ex$. Sa dérivée est ${k}(e^({k}x) - e)$. Quel est le minimum de $g$ ?
- expect: number
- answer: 0
- wrong: 1
- wrong: e
- wrong: -e
- hint: $e^({k}x) = e$ quand ${k}x = 1$.
- solution: $e^({k}x) < e$ quand ${k}x < 1$ : $g$ décroît jusqu’à ${1/k}$, puis croît.
- solution: $g({1/k}) = e^1 - {k}e × {1/k} = e - e = 0$
- solution: Donc $e^({k}x) ≥ {k}ex$ pour tout $x$ : la courbe est au-dessus de cette tangente.
