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

## de-fon-10

- level: defis
- draw: k = 2..9
- question: Soit $f(x) = √x$. Pour quel nombre $a > 0$ a-t-on $f'(a) = 1/{2*k}$ ?
- expect: number
- answer: {k^2}
- wrong: {k}
- wrong: {4*k^2}
- wrong: {2*k}
- hint: Écrivez $f'(a)$, puis cherchez $√a$.
- solution: La dérivée de $√x$ est $f'(x) = 1/(2√x)$. On cherche $a$ tel que :
- solution: $1/(2√a) = 1/{2*k}$
- solution: Les deux fractions ont le même numérateur, donc le même dénominateur :
- solution: $2√a = {2*k}$
- solution: $√a = {k}$
- solution: $a = {k}^2 = {k^2}$

## de-fon-11

- level: defis
- draw: n = 2 | 3 | 4 ; k = 2 | 3 | 5
- where: k^(n+1) < 700
- question: Soit $f(x) = 1/x^{n}$. Pour quel nombre $a > 0$ a-t-on $f'(a) = -{n}/{k^(n+1)}$ ?
- expect: number
- answer: {k}
- wrong: {k^(n+1)}
- wrong: {1/k}
- wrong: {k*n}
- hint: Écrivez $f'(a)$, puis comparez les dénominateurs.
- solution: La dérivée de $1/x^n$ est $-n/x^(n+1)$, avec ici $n = {n}$ :
- solution: $f'(a) = -{n}/a^{n+1}$
- solution: On compare avec $-{n}/{k^(n+1)}$. Les dénominateurs sont égaux :
- solution: $a^{n+1} = {k^(n+1)}$
- solution: Comme ${k}^{n+1} = {k^(n+1)}$ et $a > 0$, on a $a = {k}$.

## de-fon-12

- level: defis
- draw: n = 2..7
- question: Soit $f(x) = x^{n}$ et $g(x) = x^{n+1}$. Pour quel nombre $a > 0$ a-t-on $f'(a) = g'(a)$ ?
- expect: number
- answer: {n/(n+1)}
- wrong: 1
- wrong: {(n+1)/n}
- wrong: {1/n}
- hint: Dérivez les deux fonctions, puis simplifiez l’équation par une puissance de $a$.
- solution: On dérive les deux fonctions :
- solution: $f'(a) = {n}a^{n-1}$ et $g'(a) = {n+1}a^{n}$
- solution: On cherche $a$ tel que :
- solution: ${n}a^{n-1} = {n+1}a^{n}$
- solution: Comme $a$ n’est pas nul, on divise par $a^{n-1}$ :
- solution: ${n} = {n+1}a$
- solution: $a = {n}/{n+1}$

## de-fon-13

- level: bases
- sheet: non-derivable
- draw: t = 1 | -1 ; k = 1 | 2
- question: Quelle courbe est celle d’une fonction qui n’est *pas* dérivable en 0 ?
- expect: choice
- answer: curve: {t*k}abs(x) | x: -3..3 | y: -3..3
- wrong: curve: {t/k}x^2 | x: -3..3 | y: -3..3
- wrong: curve: {t/4}x^3 | x: -3..3 | y: -3..3
- wrong: curve: {t*k/2}x | x: -3..3 | y: -3..3
- hint: Cherchez un angle.
- solution: La courbe a un angle en 0 : la pente n’est pas la même des deux côtés.
- solution: Les autres courbes n’ont pas d’angle. Elles ont une tangente en 0, avec une pente.

## de-fon-14

- level: bases
- sheet: non-derivable
- draw: k = 2..9 ; t = 1 | -1
- question: Soit $f(x) = |x|$. Calculez le taux de variation de $f$ entre 0 et ${t*k}$.
- expect: number
- answer: {t}
- wrong: {-t}
- wrong: 0
- wrong: {t*k}
- hint: La valeur absolue de ${t*k}$ est {k}.
- solution: On calcule les deux images : $f(0) = 0$ et $f({t*k}) = {k}$.
- solution: $(f({t*k}) - f(0))/({t*k} - 0) = {k}/({t*k}) = {t}$

## de-fon-15

- level: bases
- sheet: non-derivable
- draw: a = 2..7 ; b = 1..9
- question: Laquelle de ces fonctions est dérivable sur $ℝ$ tout entier ?
- expect: choice
- answer: ${a}x^2 + {b}$
- wrong: ${a}√x$
- wrong: $|x - {b}|$
- wrong: ${a}/x$
- hint: Écartez celles qui ne sont pas définies partout, et celle qui a un angle.
- solution: ${a}√x$ n’est pas définie si $x$ est négatif, et ${a}/x$ n’est pas définie en 0.
- solution: $|x - {b}|$ a un angle en {b}.
- solution: ${a}x^2 + {b}$ est dérivable en tout réel : sa dérivée est ${2*a}x$.

## de-fon-16

- level: methodes
- sheet: non-derivable
- draw: a = -4..5 ; d = 1..4 ; t = 1 | -1
- where: a ≠ 0
- let: c = a + t*d
- question: Soit $f(x) = |x - {a}|$. Que vaut $f'({c})$ ?
- expect: number
- answer: {t}
- wrong: {-t}
- wrong: {t*d}
- wrong: 0
- hint: En ${c}$, est-on à gauche ou à droite de l’angle ?
- solution: L’angle est en ${a}$. Le nombre ${c}$ est {if: t > 0 | à droite | à gauche}.
- solution: {if: t > 0 | À droite, $x - {a}$ est positif, donc $f(x) = x - {a}$. | À gauche, $x - {a}$ est négatif, donc $f(x) = -(x - {a}) = -x + {a}$.}
- solution: C’est une droite de pente ${t}$ : $f'({c}) = {t}$.

## de-fon-17

- level: methodes
- sheet: non-derivable
- draw: k = 2..9 ; t = 1 | -1
- question: Soit $f(x) = {k}|x|$. Que vaut le taux de variation de $f$ entre 0 et $h$, quand $h {if: t > 0 | > | <} 0$ ?
- expect: number
- answer: {t*k}
- wrong: {-t*k}
- wrong: 0
- wrong: {t}
- hint: Si $h$ est négatif, $|h| = -h$.
- solution: Comme $f(0) = 0$, le taux est $f(h)/h$.
- solution: {if: t > 0 | Si $h > 0$, la valeur absolue de $h$ est $h$ : le taux vaut {k}. | Si $h < 0$, la valeur absolue de $h$ est $-h$ : le taux vaut ${-k}$.}
- solution: De l’autre côté de 0, il vaut ${-t*k}$ : $f$ n’est donc pas dérivable en 0.

## de-fon-18

- level: methodes
- sheet: non-derivable
- draw: k = 2..9
- question: Soit $f(x) = {k}√x$. Pourquoi $f$ n’est-elle pas dérivable en 0 ?
- expect: choice
- answer: le taux de variation ${k}/√h$ devient aussi grand que l’on veut quand $h$ tend vers 0
- wrong: le taux de variation ${k}√h$ tend vers 0 quand $h$ tend vers 0
- wrong: le taux de variation change de signe quand $h$ passe d’un côté de 0 à l’autre
- wrong: la fonction n’est pas définie en 0, donc le taux de variation n’existe pas
- hint: Calculez le taux entre 0 et $h$, puis simplifiez avec $h = √h × √h$.
- solution: On calcule le taux entre 0 et $h$, avec $h > 0$ :
- solution: $(f(h) - f(0))/h = ({k}√h)/h = {k}/√h$
- solution: Quand $h$ tend vers 0, $√h$ aussi : le taux devient aussi grand que l’on veut. La tangente est verticale.

## de-fon-19

- level: methodes
- draw: n = 3..8 ; k = 2..9
- where: k ≠ n
- question: On a $y = x^{n} + {k}$. Calculez $(dy)/(dx)$.
- expect: function
- answer: {n}x^{n - 1}
- wrong: {n}x^{n - 1} + {k}
- wrong: x^{n - 1}
- wrong: {n}x^{n}
- hint: $(dy)/(dx)$ est une autre écriture de la dérivée.
- solution: $(dy)/(dx)$ est la dérivée de $x^{n} + {k}$.
- solution: La dérivée de $x^{n}$ est ${n}x^{n - 1}$, et celle d’une constante est 0.
- solution: $(dy)/(dx) = {n}x^{n - 1}$
