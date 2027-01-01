---
skill: su-sar
sheet: somme-arithmetique
---

# Somme arithmétique

## su-sar-01

- level: bases
- draw: n = 10..60
- question: Calculez $1 + 2 + ⋯ + {n}$.
- expect: number
- answer: {n*(n+1)/2}
- wrong: {n*(n-1)/2}
- wrong: {n*(n+1)}
- wrong: {n*n/2}
- hint: $1 + 2 + ⋯ + n = n(n + 1)/2$.
- solution: On utilise la formule, avec $n = {n}$ :
- solution: $({n} × ({n} + 1))/2 = ({n} × {n+1})/2 = {n*(n+1)/2}$

## su-sar-02

- level: bases
- draw: a = 1..9 ; b = 20..60 ; n = 6..20
- question: On ajoute {n} termes qui se suivent d’une suite arithmétique. Le premier est {a}, le dernier est {b}. Calculez la somme.
- expect: number
- answer: {n*(a+b)/2}
- wrong: {n*(a+b)}
- wrong: {(n+1)*(a+b)/2}
- wrong: {n*(b-a)/2}
- hint: Le nombre de termes, multiplié par la moyenne du premier et du dernier.
- solution: On multiplie le nombre de termes par la moyenne du premier et du dernier :
- solution: ${n} × ({a} + {b})/2 = {n} × {a+b}/2 = {n*(a+b)/2}$

## su-sar-03

- level: bases
- draw: p = 0..9 ; d = 5..30
- question: Combien y a-t-il de termes dans la somme $u_{p} + u_{p+1} + ⋯ + u_{p+d}$ ?
- expect: number
- answer: {d+1}
- wrong: {d}
- wrong: {p+d}
- wrong: {d+2}
- hint: Comptez pour $u_2 + u_3 + u_4$ : il y en a 3, et $4 - 2 = 2$.
- solution: On soustrait les rangs, puis on ajoute 1 pour compter le premier terme :
- solution: ${p+d} - {p} + 1 = {d+1}$

## su-sar-04

- level: methodes
- draw: a = -5..9 ; r = 2..6 ; n = 9..20
- where: a ≠ 0
- let: b = a + n*r
- question: Soit $u$ la suite arithmétique avec $u_0 = {a}$ et $r = {r}$. Calculez $u_0 + u_1 + ⋯ + u_{n}$.
- expect: number
- answer: {(n+1)*(a+b)/2}
- wrong: {n*(a+b)/2}
- wrong: {(n+1)*(a+b)}
- wrong: {b}
- hint: Calculez d’abord $u_{n}$, puis comptez les termes.
- solution: On calcule le dernier terme :
- solution: $u_{n} = u_0 + {n}r = {a} + {n} × {r} = {b}$
- solution: De $u_0$ à $u_{n}$, il y a {n+1} termes. La somme est :
- solution: ${n+1} × ({a} + {b})/2 = {(n+1)*(a+b)/2}$

## su-sar-05

- level: methodes
- draw: p = 11..30 ; n = 40..70
- question: Calculez ${p} + {p+1} + ⋯ + {n}$.
- expect: number
- answer: {n*(n+1)/2 - p*(p-1)/2}
- wrong: {n*(n+1)/2 - p*(p+1)/2}
- wrong: {n*(n+1)/2}
- wrong: {(n-p)*(n+p)/2}
- hint: Partez de la somme de 1 à {n}, et retirez ce qui est en trop.
- solution: On part de la somme de 1 à {n}, et on retire celle de 1 à {p-1} :
- solution: $({n} × {n+1})/2 - ({p-1} × {p})/2 = {n*(n+1)/2} - {p*(p-1)/2} = {n*(n+1)/2 - p*(p-1)/2}$

## su-sar-06

- level: methodes
- draw: k = 3..9 ; n = 10..40
- question: Calculez ${k} + {2*k} + {3*k} + ⋯ + {k*n}$ (tous les multiples de {k}, jusqu’à {k*n}).
- expect: number
- answer: {k*n*(n+1)/2}
- wrong: {k*n*(k*n+1)/2}
- wrong: {n*(n+1)/2}
- wrong: {k*n*(n-1)/2}
- hint: Mettez {k} en facteur.
- solution: On met {k} en facteur :
- solution: ${k} + {2*k} + ⋯ + {k*n} = {k}(1 + 2 + ⋯ + {n})$
- solution: On utilise la formule, avec $n = {k*n}/{k} = {n}$ :
- solution: ${k} × ({n} × {n+1})/2 = {k} × {n*(n+1)/2} = {k*n*(n+1)/2}$

## su-sar-07

- level: defis
- draw: n = 11..30
- let: s = n*(n+1)/2
- question: Trouvez l’entier $n$ tel que $1 + 2 + ⋯ + n = {s}$.
- expect: number
- answer: {n}
- wrong: {n+1}
- wrong: {n-1}
- wrong: {s/2}
- hint: Cherchez deux entiers qui se suivent, et dont le produit est {2*s}.
- solution: On utilise la formule :
- solution: $n(n + 1)/2 = {s}$
- solution: $n(n + 1) = {2*s}$
- solution: On cherche deux entiers qui se suivent et dont le produit est {2*s}. À la calculatrice, $√{2*s}$ est entre {n} et {n+1} :
- solution: ${n} × {n+1} = {2*s}$
- solution: Donc $n = {n}$.

## su-sar-08

- level: defis
- draw: a = 1..9
- question: Soit $u_k = 2k + {a}$. Exprimez $S_n = u_1 + u_2 + ⋯ + u_n$ en fonction de $n$.
- expect: sequence
- answer: n(n + {a+1})
- wrong: n(n + {a})
- wrong: n(2n + {2*a+2})
- wrong: n^2 + {a}
- hint: Il y a $n$ termes. Calculez le premier et le dernier.
- solution: Le premier terme est $u_1 = {a+2}$, le dernier est $u_n = 2n + {a}$. Il y a $n$ termes :
- solution: $S_n = n({a+2} + 2n + {a})/2 = n(2n + {2*a+2})/2 = n(n + {a+1})$

## su-sar-09

- level: defis
- draw: a = 1..9 ; r = 2..6 ; n = 5..12
- let: b = a + (n-1)*r ; s = n*(a+b)/2
- where: a ≠ r
- question: Une suite arithmétique commence par $u_1 = {a}$. La somme de ses {n} premiers termes est {s}. Quelle est sa raison ?
- expect: number
- answer: {r}
- wrong: {b}
- wrong: {(b-a)/n}
- wrong: {r+1}
- hint: Trouvez d’abord le dernier terme de la somme, $u_{n}$.
- solution: On note $b$ le dernier terme, $u_{n}$. Il y a {n} termes :
- solution: ${n} × ({a} + b)/2 = {s}$
- solution: ${a} + b = {2*s}/{n} = {a+b}$
- solution: $b = {b}$
- solution: De $u_1$ à $u_{n}$, il y a {n-1} pas :
- solution: $r = ({b} - {a})/{n-1} = {r}$
