---
skill: ex-mod
sheet: exp-modeliser
---

# Modéliser une évolution

## ex-mod-01

- level: bases
- draw: a = -6..9 ; k = 1..7
- where: abs(a) > 1
- question: La suite $u_n = {k}e^({a}n)$ est géométrique. Quelle est sa raison ?
- expect: number
- answer: e^({a})
- wrong: {a}
- wrong: {k}e^({a})
- wrong: {a}e
- hint: Calculez $u_(n+1)$, et faites apparaître $u_n$.
- solution: $u_(n+1) = {k}e^({a}(n+1)) = {k}e^({a}n) × e^({a})$
- solution: $u_(n+1) = u_n × e^({a})$ : la raison est $e^({a})$.

## ex-mod-02

- level: bases
- draw: a = 2..60 ; k = -9..9
- where: k ≠ 0
- question: Une colonie contient $f(x) = {100*a}e^({dec: k/100}x)$ bactéries après $x$ heures. Combien y en a-t-il au départ ?
- expect: number
- answer: {100*a}
- wrong: {abs(k)*a}
- wrong: 1
- wrong: 0
- hint: Au départ, $x = 0$.
- solution: Au départ, $x = 0$, et $e^0 = 1$ :
- solution: $f(0) = {100*a} × 1 = {100*a}$

## ex-mod-03

- level: bases
- draw: k = -50..50 ; n = 1..3
- where: k ≠ 0
- question: {if: n = 1 | Une population, en milliers, | {if: n = 2 | Un capital, en milliers d’euros, | Une masse, en grammes,}} est donnée par $f(x) = 8e^({dec: k/1000}x)$, où $x$ est le temps en années. Comment évolue-t-elle ?
- expect: choice
- answer: {if: k > 0 | elle augmente | elle diminue}
- wrong: {if: k > 0 | elle diminue | elle augmente}
- wrong: elle ne change presque pas, puis devient négative
- hint: Regardez le signe du coefficient de $x$.
- solution: Le coefficient de $x$ est ${dec: k/1000}$ : il est {if: k > 0 | positif | négatif}.
- solution: La fonction est {if: k > 0 | croissante : la quantité augmente | décroissante : la quantité diminue, mais elle reste positive}.

## ex-mod-04

- level: methodes
- draw: a = 2..9 ; k = -40..40
- where: k ≠ 0 ; abs(k) ≠ 10
- question: Une quantité est donnée par $f(x) = {10*a}e^({dec: k/100}x)$. Sa vitesse d’évolution vérifie $f'(x) = c × f(x)$ pour tout $x$. Que vaut $c$ ?
- expect: number
- answer: {dec: k/100}
- wrong: {dec: a*k/10}
- wrong: {10*a}
- wrong: {dec: -k/100}
- hint: Dérivez, puis faites apparaître $f(x)$.
- solution: $f'(x) = {10*a} × ({dec: k/100})e^({dec: k/100}x)$
- solution: On reconnaît $f(x)$ : $f'(x) = {dec: k/100} × f(x)$.
- solution: Donc $c = {dec: k/100}$.

## ex-mod-05

- level: methodes
- draw: m = 1..9 ; n = 2..5 ; d = 3 | 5 | 6 | 8 | 12
- let: s = m*2^n
- question: La masse d’un corps radioactif est divisée par 2 tous les {d} jours. Il y en a {s} g au départ. Quelle masse reste-t-il après {n*d} jours, en grammes ?
- expect: number
- answer: {m}
- wrong: {s/(2*n)}
- wrong: {2*m}
- wrong: {m/2}
- hint: Combien de fois la masse est-elle divisée par 2 ?
- solution: ${n*d}/{d} = {n}$ : la masse est divisée {n} fois par 2.
- solution: ${s} × (1/2)^{n} = {s}/{2^n} = {m}$

## ex-mod-06

- level: methodes
- draw: a = 2..9 ; k = 2..9
- where: a ≠ k
- question: Une suite géométrique a pour premier terme $u_0 = {a}$ et pour raison $e^{k}$. Quelle est l’expression de $u_n$ ?
- expect: choice
- answer: $u_n = {a}e^({k}n)$
- wrong: $u_n = e^({a*k}n)$
- wrong: $u_n = {a}e^(n + {k})$
- wrong: $u_n = {a} + ne^{k}$
- hint: $u_n = u_0 × q^n$.
- solution: $u_n = u_0 × q^n$, donc $u_n = {a} × (e^{k})^n$.
- solution: Une puissance multiplie l’exposant : $(e^{k})^n = e^({k}n)$.
- solution: $u_n = {a}e^({k}n)$

## ex-mod-07

- level: defis
- draw: k = -12..12 ; a = 2..9
- where: k ≠ 0
- let: v = round(exp(k/100);4)
- question: Une population est donnée par $f(x) = {100*a}e^({dec: k/100}x)$, où $x$ est en années. On donne $e^({dec: k/100}) ≈ {dec: v}$. Quel est son taux d’évolution en un an, en pourcentage ?
- expect: percent
- answer: {dec: (v - 1)*100} %
- wrong: {dec: v*100} %
- wrong: {dec: (1 - v)*100} %
- wrong: {k} %
- hint: En un an, la population est multipliée par $e^({dec: k/100})$.
- solution: $f(x + 1) = {100*a}e^({dec: k/100}x) × e^({dec: k/100})$, soit $f(x) × e^({dec: k/100})$.
- solution: En un an, la population est multipliée par environ ${dec: v}$.
- solution: Le taux d’évolution est :
- solution: ${dec: v} - 1 = {dec: v - 1}$
- solution: Soit ${dec: (v - 1)*100}$ %. Il est proche de {k} %, mais pas égal.

## ex-mod-08

- level: defis
- draw: a = 2..9 ; d = 2..12 ; t = -1 | 1
- question: Soit $f(x) = {a}e^(kx)$. On sait que $f({d}) = {if: t > 0 | {a}e | {a}/e}$. Trouvez $k$.
- expect: number
- answer: {t/d}
- wrong: {t*d}
- wrong: {-t/d}
- wrong: {t/(a*d)}
- hint: Écrivez {if: t > 0 | $e = e^1$ | $1/e = e^(-1)$}, puis comparez les exposants.
- solution: ${a}e^({d}k) = {if: t > 0 | {a}e | {a}/e}$
- solution: On divise par {a} : $e^({d}k) = {if: t > 0 | e^1 | e^(-1)}$.
- solution: Les exposants sont égaux : ${d}k = {t}$.
- solution: $k = {t/d}$

## ex-mod-09

- level: defis
- draw: a = 2..9 ; d = 2..9
- question: La concentration d’un produit est $f(x) = {a}e^(-x/{d})$ après $x$ heures. La tangente à la courbe en 0 coupe l’axe des abscisses au bout de combien d’heures ?
- expect: number
- answer: {d}
- wrong: {1/d}
- wrong: {a*d}
- wrong: {a/d}
- hint: Écrivez l’équation de la tangente en 0, puis résolvez $y = 0$.
- solution: $f(0) = {a}$ et $f'(x) = -{a}/{d} × e^(-x/{d})$, donc $f'(0) = {-a/d}$.
- solution: La tangente a pour équation $y = {a} - {a/d}x$.
- solution: $y = 0$ quand ${a/d}x = {a}$, donc $x = {d}$.
- solution: En physique, cette durée s’appelle la *constante de temps*. Elle ne dépend pas de la quantité de départ.
