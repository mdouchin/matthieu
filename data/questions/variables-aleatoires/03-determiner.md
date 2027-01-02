---
skill: al-mod
sheet: al-determiner
---

# Trouver une loi

## al-mod-01

- level: bases
- draw: a = 2..6 ; b = 2..6 ; c = 1..5
- where: a ≠ b ; b ≠ c
- question: Une urne contient {a} boules qui portent le nombre 1, {b} boules qui portent le 2 et {if: c = 1 | une boule qui porte | {c} boules qui portent} le 5. On tire une boule, et $X$ est son nombre. Calculez $P(X = 2)$.
- expect: number
- answer: {b/(a + b + c)}
- wrong: {1/3}
- wrong: {2/(a + b + c)}
- wrong: {b/(a + c)}
- hint: Comptez toutes les boules.
- solution: Il y a ${a} + {b} + {c} = {a + b + c}$ boules, et {b} portent le nombre 2.
- solution: Toutes ont la même chance d’être tirées : $P(X = 2) = {b/(a + b + c)}$.

## al-mod-02

- level: bases
- draw: k = 2..5 ; g = 5..20 ; m = 1..4
- question: On lance un dé équilibré. Si le résultat est supérieur ou égal à {k}, on gagne {g} €. Sinon, on perd {m} €. On note $X$ le gain. Calculez $P(X = {-m})$.
- expect: number
- answer: {(k - 1)/6}
- wrong: {(7 - k)/6}
- wrong: {k/6}
- wrong: {1/2}
- hint: Pour quels résultats du dé perd-on ?
- solution: On perd quand le dé donne {if: k = 2 | 1 | un résultat de 1 à {k - 1}} : {if: k = 2 | un résultat | {k - 1} résultats} sur 6.
- solution: $P(X = {-m}) = {(k - 1)/6}$

## al-mod-03

- level: bases
- draw: k = 0 | 1 | 2 | 3
- question: On lance trois fois une pièce équilibrée, et $X$ est le nombre de « pile ». Calculez $P(X = {k})$.
- expect: number
- answer: {if: k = 0 | 1/8 | {if: k = 3 | 1/8 | 3/8}}
- wrong: 1/4
- wrong: {if: k = 0 | 3/8 | {if: k = 3 | 3/8 | 1/8}}
- wrong: 1/2
- hint: Il y a 8 résultats, comme PPF ou FPF.
- solution: Les trois lancers donnent $2 × 2 × 2 = 8$ résultats, de même probabilité.
- solution: Ceux qui conviennent : {if: k = 0 | FFF | {if: k = 1 | PFF, FPF et FFP | {if: k = 2 | PPF, PFP et FPP | PPP}}}.
- solution: $P(X = {k}) = {if: k = 0 | 1/8 | {if: k = 3 | 1/8 | 3/8}}$

## al-mod-04

- level: methodes
- draw: r = 1..5 ; b = 1..5
- where: r ≠ b
- let: n = r + b
- question: Une urne contient {r} {if: r = 1 | boule rouge | boules rouges} et {b} {if: b = 1 | bleue | bleues}. On tire deux boules, avec remise, et $X$ est le nombre de rouges. Calculez $P(X = 1)$.
- expect: number
- answer: {2*r*b/n^2}
- wrong: {r*b/n^2}
- wrong: {r/n}
- wrong: {r^2/n^2}
- hint: Deux chemins de l’arbre donnent une seule rouge.
- solution: Deux chemins donnent une seule rouge : rouge puis bleue, ou bleue puis rouge.
- solution: $P(X = 1) = {r}/{n} × {b}/{n} + {b}/{n} × {r}/{n} = {2*r*b/n^2}$

## al-mod-05

- level: methodes
- draw: k = 2..5
- question: On lance deux dés équilibrés, et $X$ est le plus grand des deux résultats. Calculez $P(X = {k})$.
- expect: number
- answer: {(2*k - 1)/36}
- wrong: {k/36}
- wrong: {1/6}
- wrong: {k^2/36}
- hint: L’un des dés donne {k}, et l’autre {k} ou moins.
- solution: Il y a 36 couples. $X = {k}$ quand l’un des dés donne {k}, et l’autre {k} ou moins.
- solution: Premier dé à {k} : {k} couples. Second dé à {k} : {k} couples. Le couple $({k} ; {k})$ est compté deux fois.
- solution: ${k} + {k} - 1 = {2*k - 1}$ couples, donc $P(X = {k}) = {(2*k - 1)/36}$.

## al-mod-06

- level: methodes
- draw: r = 2..5 ; b = 2..5
- let: n = r + b
- where: r ≠ b
- question: Un sac contient {r} jetons gagnants et {b} perdants. On en tire deux, *sans remise*, et $X$ est le nombre de gagnants. Calculez $P(X = 2)$.
- expect: number
- answer: {r*(r - 1)/(n*(n - 1))}
- wrong: {r^2/n^2}
- wrong: {r*(r - 1)/n^2}
- wrong: {b*(b - 1)/(n*(n - 1))}
- hint: Au second tirage, il reste {n - 1} jetons, dont {r - 1} {if: r = 2 | gagnant | gagnants}.
- solution: Premier jeton gagnant : ${r}/{n}$. Il reste ensuite {n - 1} jetons, dont {r - 1} {if: r = 2 | gagnant | gagnants} : ${r - 1}/{n - 1}$.
- solution: $P(X = 2) = {r}/{n} × {r - 1}/{n - 1} = {r*(r - 1)/(n*(n - 1))}$

## al-mod-07

- level: defis
- draw: p = 1..9
- where: p ≠ 5
- question: Un joueur réussit un tir avec la probabilité {dec: p/10}. Il tire trois fois, de façon indépendante, et $X$ est le nombre de tirs réussis. Calculez $P(X = 2)$.
- expect: number
- answer: {dec: 3*p*p*(10 - p)/1000}
- wrong: {dec: p*p*(10 - p)/1000}
- wrong: {dec: p*p/100}
- wrong: {dec: 3*p*(10 - p)*(10 - p)/1000}
- hint: Le tir raté peut être le premier, le deuxième ou le troisième.
- solution: Un chemin avec deux réussites et un échec a la probabilité ${dec: p/10} × {dec: p/10} × {dec: 1 - p/10} = {dec: p*p*(10 - p)/1000}$.
- solution: Le tir raté peut être le premier, le deuxième ou le troisième : il y a 3 chemins.
- solution: $P(X = 2) = 3 × {dec: p*p*(10 - p)/1000} = {dec: 3*p*p*(10 - p)/1000}$

## al-mod-08

- level: defis
- draw: k = 1..5
- question: On lance deux dés équilibrés, et $X$ est l’écart entre les deux résultats, toujours positif ou nul. Calculez $P(X = {k})$.
- expect: number
- answer: {(6 - k)/18}
- wrong: {(6 - k)/36}
- wrong: {1/6}
- wrong: {(7 - k)/36}
- hint: Comptez les couples où le premier dé est le plus grand, puis les autres.
- solution: Si le premier dé est le plus grand, il vaut de {k + 1} à 6, et le second vaut {k} de moins : {6 - k} {if: k = 5 | couple | couples}.
- solution: Il y en a autant si le second est le plus grand : $2 × {6 - k} = {12 - 2*k}$ couples sur 36.
- solution: $P(X = {k}) = {12 - 2*k}/36 = {(6 - k)/18}$

## al-mod-09

- level: defis
- draw: a = 1..4 ; n = 3..6
- where: a < n ; 2*a ≠ n ; gcd(a;n) = 1
- question: À chaque essai, on réussit avec la probabilité ${a}/{n}$. On s’arrête au premier succès, ou après trois essais. $X$ est le nombre d’essais faits. Calculez $P(X = 3)$.
- expect: number
- answer: {(n - a)^2/n^2}
- wrong: {(n - a)^2*a/n^3}
- wrong: {(n - a)^3/n^3}
- wrong: {a/n}
- hint: On fait un troisième essai dès que les deux premiers ont échoué.
- solution: On fait trois essais quand les deux premiers ont échoué. Peu importe le résultat du troisième.
- solution: $P(X = 3) = {n - a}/{n} × {n - a}/{n} = {(n - a)^2/n^2}$
