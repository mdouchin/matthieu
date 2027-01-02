---
id: lo-prb-2
level: bases
skill: lo-prb
sheet: lo-couples
draw: a = 4..10 ; n = 4..9
---

# Le code du cadenas

Un cadenas s’ouvre avec un code : une lettre parmi {a}, puis deux chiffres, chacun parmi les {n} chiffres de 1 à {n}. Les deux chiffres peuvent être égaux.

## Question

- question: Combien y a-t-il de couples de chiffres possibles ?
- expect: number
- answer: {n^2}
- wrong: {2*n}
- wrong: {n*(n - 1)}
- wrong: {n}
- hint: Le couple est un élément de $A × A$, avec $A = \{1 ; ⋯ ; {n}\}$.
- solution: {n} choix pour le premier chiffre, et {n} pour le second :
- solution: ${n} × {n} = {n^2}$

## Question

- question: Combien y a-t-il de codes en tout ?
- expect: number
- answer: {a*n^2}
- wrong: {a + n^2}
- wrong: {a + 2*n}
- wrong: {a*n}
- hint: Un code est une lettre, puis l’un des {n^2} couples.
- solution: Pour chacune des {a} lettres, il y a {n^2} couples de chiffres :
- solution: ${a} × {n^2} = {a*n^2}$

## Question

- question: Combien de codes ont deux chiffres *différents* ?
- expect: number
- answer: {a*n*(n - 1)}
- wrong: {n*(n - 1)}
- wrong: {a*n}
- wrong: {a*n^2 - n}
- hint: Parmi les {n^2} couples, combien ont deux chiffres égaux ?
- solution: {n} couples ont deux chiffres égaux. Il en reste ${n^2} - {n} = {n^2 - n}$.
- solution: Avec la lettre : ${a} × {n^2 - n} = {a*n*(n - 1)}$

## Question

- question: Tom essaie tous les codes, un par un, à raison de 10 codes par minute. En combien de minutes est-il sûr d’ouvrir le cadenas ?
- expect: number
- answer: {dec: a*n^2/10}
- wrong: {a*n^2*10}
- wrong: {dec: a*n*(n - 1)/10}
- wrong: {dec: a*n^2/20}
- hint: Dans le pire des cas, il essaie les {a*n^2} codes.
- solution: Pour être sûr, il faut pouvoir essayer les {a*n^2} codes :
- solution: ${a*n^2}/10 = {dec: a*n^2/10}$
- solution: Il a souvent plus de chance que cela, mais ce n’est pas certain.
