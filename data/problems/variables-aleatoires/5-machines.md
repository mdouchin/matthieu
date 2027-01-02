---
id: al-prb-5
level: methodes
skill: al-prb
sheet: al-variance
draw: p = 1..3 ; q = 1..3 ; c = 20 | 30 | 50
where: p ≠ 4*q
figure: group: law: -1 {dec: p/10} ; 0 {dec: 1 - p/5} ; 1 {dec: p/10} | x: -2..2 | small => Machine A // law: -2 {dec: q/10} ; 0 {dec: 1 - q/5} ; 2 {dec: q/10} | x: -2..2 | small => Machine B
---

# Deux machines à couper

Deux machines coupent des tiges qui doivent mesurer {c} cm. L’erreur, en millimètres, est $X$ pour la machine A, et $Y$ pour la machine B. La figure donne leurs lois.

## Question

- sheet: al-esperance
- question: Combien vaut l’erreur moyenne de chaque machine, $E(X)$ et $E(Y)$ ?
- expect: choice
- answer: 0 pour les deux
- wrong: 1 pour A, et 2 pour B
- wrong: {dec: p/10} pour A, et {dec: q/10} pour B
- hint: Les deux lois sont symétriques.
- solution: Les deux lois sont symétriques autour de 0 : $E(X) = 0$ et $E(Y) = 0$.
- solution: En moyenne, les deux machines sont bien réglées.

## Question

- question: Calculez la variance $V(X)$ de la machine A.
- expect: number
- answer: {dec: p/5}
- wrong: {dec: p/10}
- wrong: 0
- wrong: 1
- hint: L’espérance est 0 : les écarts sont les valeurs elles-mêmes.
- solution: $V(X) = (-1)^2 × {dec: p/10} + 0^2 × {dec: 1 - p/5} + 1^2 × {dec: p/10} = {dec: p/5}$

## Question

- question: Calculez la variance $V(Y)$ de la machine B.
- expect: number
- answer: {dec: 4*q/5}
- wrong: {dec: 2*q/5}
- wrong: {dec: q/5}
- wrong: 4
- hint: Les écarts valent $-2$, 0 et 2.
- solution: $V(Y) = (-2)^2 × {dec: q/10} + 0^2 × {dec: 1 - q/5} + 2^2 × {dec: q/10} = {dec: 4*q/5}$

## Question

- question: Quelle machine est la plus régulière ?
- expect: choice
- answer: {if: p < 4*q | la machine A, car $V(X) < V(Y)$ | la machine B, car $V(Y) < V(X)$}
- wrong: {if: p < 4*q | la machine B, car $V(Y) > V(X)$ | la machine A, car $V(X) > V(Y)$}
- wrong: aucune, car les erreurs moyennes sont égales
- hint: Une machine régulière a des erreurs peu étalées.
- solution: Les erreurs moyennes sont égales : on compare les variances, {dec: p/5} et {dec: 4*q/5}.
- solution: La plus petite est celle de la machine {if: p < 4*q | A | B} : ses erreurs restent plus proches de 0.
