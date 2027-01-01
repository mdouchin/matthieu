---
skill: su-ari
sheet: arithmetique
---

# Suites arithmétiques

## su-ari-01

- level: bases
- draw: a = -9..20 ; r = -8..9
- where: abs(r) > 1 ; a ≠ 0 ; a + r ≠ 0
- question: Une suite arithmétique commence par $u_0 = {a}$ et $u_1 = {a+r}$. Quelle est sa raison ?
- expect: number
- answer: {r}
- wrong: {-r}
- wrong: {2*a + r}
- wrong: {a+r}
- hint: La raison est ce que l’on ajoute à $u_0$ pour obtenir $u_1$.
- solution: On soustrait un terme de celui qui le suit :
- solution: $r = u_1 - u_0 = {a+r} - ({a}) = {r}$

## su-ari-02

- level: bases
- sheet: arithmetique-terme
- draw: a = -9..20 ; r = -7..8
- where: abs(r) > 1 ; a ≠ 0
- question: Soit $u$ la suite arithmétique avec $u_0 = {a}$ et $r = {r}$. Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {a} + {r}n
- wrong: {r} + {a}n
- wrong: {a} × ({r})^n
- wrong: {a} + {r}(n - 1)
- hint: On ajoute $n$ fois la raison.
- solution: De $u_0$ à $u_n$, on ajoute $n$ fois la raison :
- solution: $u_n = u_0 + nr$
- solution: $u_n = {a} + {r}n$

## su-ari-03

- level: bases
- sheet: arithmetique-terme
- draw: a = -9..20 ; r = -7..8 ; n = 12..40
- where: abs(r) > 1 ; a ≠ 0
- question: Soit $u$ la suite arithmétique avec $u_0 = {a}$ et $r = {r}$. Calculez $u_{n}$.
- expect: number
- answer: {a + n*r}
- wrong: {a + (n+1)*r}
- wrong: {a + r}
- wrong: {a - n*r}
- hint: $u_n = u_0 + nr$.
- solution: On utilise la formule $u_n = u_0 + nr$ :
- solution: $u_{n} = {a} + {n} × ({r}) = {a} + ({n*r}) = {a + n*r}$

## su-ari-04

- level: bases
- draw: a = 1..9 ; r = 2..6 ; d = 0 | 1 | -1
- let: b = a + r ; c = b + r + d
- question: Une suite commence par {a}, {b}, {c}. Que peut-on dire ?
- expect: choice
- answer: {if: d = 0 | Elle peut être arithmétique, mais trois termes ne le prouvent pas. | Elle n’est pas arithmétique.}
- wrong: {if: d = 0 | Elle n’est pas arithmétique. | Elle peut être arithmétique, mais trois termes ne le prouvent pas.}
- wrong: Elle est arithmétique, c’est certain.
- hint: Comparez les deux différences.
- solution: On calcule les deux différences :
- solution: ${b} - {a} = {b-a}$
- solution: ${c} - {b} = {c-b}$
- solution: {if: d = 0 | Elles sont égales. Mais on ne sait rien des termes suivants : il faudrait le vérifier pour tous les rangs. | Elles ne sont pas égales : la suite n’est pas arithmétique.}

## su-ari-05

- level: methodes
- sheet: arithmetique-terme
- draw: a = -9..12 ; r = -6..7
- where: abs(r) > 1 ; a ≠ 0 ; a ≠ r
- question: Soit $u$ la suite arithmétique avec $u_1 = {a}$ et $r = {r}$. Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {r}n + {a - r}
- wrong: {r}n + {a}
- wrong: {r}n + {a + r}
- wrong: {a}n + {r}
- hint: Combien y a-t-il de pas de $u_1$ à $u_n$ ?
- solution: De $u_1$ à $u_n$, il y a $n - 1$ pas :
- solution: $u_n = u_1 + (n - 1)r$
- solution: $u_n = {a} + {r}(n - 1) = {r}n + {a - r}$

## su-ari-06

- level: methodes
- sheet: arithmetique-terme
- draw: p = 2..6 ; d = 3..8 ; r = -5..7 ; b = -9..20
- where: abs(r) > 1 ; b ≠ 0 ; b + d*r ≠ 0
- let: n = p + d ; c = b + d*r
- question: Une suite arithmétique vérifie $u_{p} = {b}$ et $u_{n} = {c}$. Quelle est sa raison ?
- expect: number
- answer: {r}
- wrong: {c - b}
- wrong: {-r}
- wrong: {(c-b)/(d+1)}
- hint: Combien y a-t-il de pas entre les deux rangs ?
- solution: On divise la différence des termes par la différence des rangs :
- solution: $r = (u_{n} - u_{p})/({n} - {p}) = ({c} - ({b}))/{d} = {c-b}/{d} = {r}$

## su-ari-07

- level: methodes
- sheet: arithmetique-terme
- draw: a = -9..20 ; r = 2..8 ; k = 15..60
- where: a ≠ 0
- question: Soit $u$ la suite arithmétique avec $u_0 = {a}$ et $r = {r}$. Quel est le rang du terme {a + k*r} ?
- expect: number
- answer: {k}
- wrong: {k+1}
- wrong: {k-1}
- wrong: {k*r}
- hint: Écrivez $u_n$ en fonction de $n$, puis résolvez une équation.
- solution: $u_n = {a} + {r}n$. On résout :
- solution: ${a} + {r}n = {a + k*r}$
- solution: ${r}n = {a + k*r} - ({a}) = {k*r}$
- solution: $n = {k*r}/{r} = {k}$

## su-ari-08

- level: methodes
- draw: a = -7..8 ; b = -9..9
- where: abs(a) > 1 ; b ≠ 0
- question: Soit $u_n = {a}n + {b}$. Calculez $u_(n+1) - u_n$.
- expect: number
- answer: {a}
- wrong: {a + b}
- wrong: 1
- wrong: {2*b + a}
- hint: Écrivez d’abord $u_(n+1)$, avec des parenthèses.
- solution: $u_(n+1) = {a}(n + 1) + {b} = {a}n + {a} + {b}$
- solution: On soustrait $u_n$ :
- solution: $u_(n+1) - u_n = {a}n + {a} + {b} - ({a}n + {b}) = {a}$
- solution: Ce nombre ne dépend pas de $n$ : la suite est arithmétique, de raison ${a}$.

## su-ari-09

- level: methodes
- draw: a = 1..6
- question: Soit $u_n = n^2 + {a}n$. Cette suite est-elle arithmétique ?
- expect: choice
- answer: Non : $u_1 - u_0 = {a+1}$, mais $u_2 - u_1 = {a+3}$.
- wrong: Oui, de raison {a}, le nombre devant $n$.
- wrong: Oui, de raison {a+1}, car $u_1 - u_0 = {a+1}$.
- wrong: Non, car $u_0 = 0$.
- hint: Calculez $u_0$, $u_1$ et $u_2$.
- solution: $u_0 = 0$, $u_1 = {a+1}$ et $u_2 = 4 + {2*a} = {2*a+4}$.
- solution: Les deux différences sont $u_1 - u_0 = {a+1}$ et $u_2 - u_1 = {2*a+4} - {a+1} = {a+3}$.
- solution: Elles ne sont pas égales : la suite n’est pas arithmétique.

## su-ari-10

- level: defis
- sheet: arithmetique-terme
- draw: p = 2..5 ; d = 3..7 ; r = -5..6 ; k = -9..9
- where: abs(r) > 1 ; k ≠ 0 ; k + p*r ≠ 0
- let: n = p + d ; b = k + p*r ; c = k + n*r
- question: Une suite arithmétique vérifie $u_{p} = {b}$ et $u_{n} = {c}$. Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {r}n + {k}
- wrong: {r}n + {b}
- wrong: {k}n + {r}
- wrong: {r}n + {c}
- hint: Trouvez la raison, puis utilisez $u_n = u_p + (n - p)r$.
- solution: On calcule la raison :
- solution: $r = ({c} - ({b}))/({n} - {p}) = {c-b}/{d} = {r}$
- solution: On part de $u_{p}$ :
- solution: $u_n = {b} + {r}(n - {p}) = {r}n + {k}$

## su-ari-11

- level: defis
- sheet: arithmetique-terme
- draw: m = 4..20 ; r = 2..7
- question: Trois termes qui se suivent d’une suite arithmétique de raison {r} ont pour somme {3*m}. Quel est le premier des trois ?
- expect: number
- answer: {m - r}
- wrong: {m}
- wrong: {m + r}
- wrong: {3*m - r}
- hint: Notez $m$ le terme du milieu.
- solution: On note $m$ le terme du milieu. Les trois termes sont $m - {r}$, $m$ et $m + {r}$.
- solution: Leur somme est $3m$ :
- solution: $3m = {3*m}$
- solution: $m = {m}$
- solution: Le premier terme est ${m} - {r} = {m - r}$.

## su-ari-12

- level: defis
- draw: x = 2..9 ; c = 1..5
- let: a = x + c ; b = 2*c
- question: Les nombres $x$, $2x + {a}$ et $5x + {b}$ sont, dans cet ordre, trois termes qui se suivent d’une suite arithmétique. Trouvez $x$.
- expect: number
- answer: {x}
- wrong: {a - b}
- wrong: {x + c}
- wrong: {-x}
- hint: Écrivez que les deux différences sont égales.
- solution: On passe de chaque nombre au suivant en ajoutant la même raison. Les deux différences sont donc égales :
- solution: $2x + {a} - x = 5x + {b} - (2x + {a})$
- solution: $x + {a} = 3x + {b-a}$
- solution: $2x = {a} - ({b-a}) = {2*a-b}$
- solution: $x = {2*a-b}/2 = {x}$

## su-ari-13

- level: defis
- draw: k = 2..9 ; c = 2..6
- question: Soit $u_0 = 1/{c}$ et $u_(n+1) = u_n/(1 + {k}u_n)$. Tous les termes sont strictement positifs. On pose $v_n = 1/u_n$. La suite $v$ est arithmétique : quelle est sa raison ?
- expect: number
- answer: {k}
- wrong: {k+1}
- wrong: {1/k}
- wrong: {c}
- hint: Écrivez $v_(n+1) = 1/u_(n+1)$, puis inversez la fraction.
- solution: On écrit $v_(n+1)$, puis on inverse la fraction :
- solution: $v_(n+1) = 1/u_(n+1) = (1 + {k}u_n)/u_n$
- solution: On sépare en deux fractions :
- solution: $v_(n+1) = 1/u_n + ({k}u_n)/u_n = v_n + {k}$
- solution: On ajoute {k} à chaque étape : la raison est {k}.

## su-ari-14

- level: defis
- draw: k = 2..6 ; b = 1..9
- where: b ≠ k ; b ≠ 2*k
- question: Soit $u_n = {k}n^2 + {b}n$. On pose $v_n = u_(n+1) - u_n$. La suite $v$ est arithmétique : quelle est sa raison ?
- expect: number
- answer: {2*k}
- wrong: {k}
- wrong: {k+b}
- wrong: {b}
- hint: Développez $u_(n+1) = {k}(n + 1)^2 + {b}(n + 1)$, puis retirez $u_n$.
- solution: On développe $u_(n+1)$ :
- solution: $u_(n+1) = {k}(n + 1)^2 + {b}(n + 1) = {k}n^2 + {2*k+b}n + {k+b}$
- solution: On retire $u_n$ :
- solution: $v_n = {2*k}n + {k+b}$
- solution: Quand $n$ augmente de 1, $v_n$ augmente de {2*k} : c’est la raison.

## su-ari-15

- level: bases
- sheet: arithmetique-terme
- draw: a = 5..20 ; r = 2..9 ; n = 3..8
- where: a ≠ r
- question: Louer un vélo coûte {a} €, plus {r} € par heure. Combien paie-t-on pour {n} heures ?
- expect: number
- answer: {a + n*r}
- wrong: {a + (n-1)*r}
- wrong: {n*(a+r)}
- wrong: {n*r}
- hint: Notez $u_n$ le prix pour $n$ heures. Que valent $u_0$ et la raison ?
- solution: On note $u_n$ le prix pour $n$ heures. On ajoute {r} € par heure : la suite est arithmétique, avec $u_0 = {a}$ et $r = {r}$.
- solution: $u_{n} = {a} + {n} × {r} = {a} + {n*r} = {a + n*r}$

## su-ari-16

- level: defis
- sheet: arithmetique-terme
- draw: a = -9..15 ; r = 2..7 ; p = 2..5 ; q = 6..9
- where: a ≠ 0
- let: s = 2*a + (p+q)*r
- question: Une suite arithmétique de raison {r} vérifie $u_{p} + u_{q} = {s}$. Que vaut $u_0$ ?
- expect: number
- answer: {a}
- wrong: {2*a}
- wrong: {s/2}
- wrong: {a + r}
- hint: Écrivez $u_{p}$ et $u_{q}$ en fonction de $u_0$.
- solution: On écrit les deux termes en fonction de $u_0$ :
- solution: $u_{p} = u_0 + {p*r}$ et $u_{q} = u_0 + {q*r}$
- solution: On les ajoute :
- solution: $2u_0 + {(p+q)*r} = {s}$
- solution: $2u_0 = {2*a}$
- solution: $u_0 = {a}$
