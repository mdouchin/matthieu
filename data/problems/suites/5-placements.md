---
id: su-prb-5
level: methodes
skill: su-prb
sheet: seuil
draw: s = 1..5 ; t = 4 | 5 ; d = 1 | 2 ; n = 8..25
let: k = 1000*s ; r = 10*s*(t+d) ; q = 1 + t/100 ; b = k*q^(n-1) - k - r*(n-1) ; c = k*q^n - k - r*n ; w = round(k*q^(n-1)) ; x = round(k*q^n)
where: b < 0 ; c > 0 ; c > 1 ; b < -1
---

# Deux placements

On veut placer {k} €. L’offre A ajoute {r} € chaque année. L’offre B augmente la somme de {t} % chaque année. On note $u_n$ la somme avec l’offre A au bout de $n$ années, et $v_n$ la somme avec l’offre B.

## Question

- sheet: arithmetique-terme
- question: Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {k} + {r}n
- wrong: {r} + {k}n
- wrong: {k} × {r}^n
- wrong: {k + r}n
- solution: On ajoute {r} à chaque étape : la suite $u$ est arithmétique.
- solution: $u_n = u_0 + nr$
- solution: $u_n = {k} + {r}n$

## Question

- sheet: geometrique-terme
- question: Exprimez $v_n$ en fonction de $n$.
- expect: sequence
- answer: {k} × {dec: q}^n
- wrong: {k} × {dec: t/100}^n
- wrong: {k} + {dec: q}n
- wrong: {k} × {dec: q}n
- hint: Par quel nombre multiplie-t-on pour augmenter de {t} % ?
- solution: Augmenter de {t} %, c’est multiplier par {dec: q} : la suite $v$ est géométrique.
- solution: $v_n = v_0 × q^n$
- solution: $v_n = {k} × {dec: q}^n$

## Question

- sheet: termes
- question: Quelle offre donne la plus grande somme au bout d’un an ?
- expect: choice
- answer: l’offre A
- wrong: l’offre B
- wrong: les deux offres donnent la même somme
- solution: On calcule les deux sommes :
- solution: $u_1 = {k} + {r} = {k + r}$
- solution: $v_1 = {k} × {dec: q} = {k*q}$
- solution: C’est l’offre A.

## Question

- question: À la calculatrice, trouvez au bout de combien d’années l’offre B devient plus intéressante que l’offre A.
- expect: number
- answer: {n}
- wrong: {n-1}
- wrong: {n+1}
- wrong: {round(r/t)}
- hint: Faites un tableau avec $u_n$ et $v_n$, pour $n = 1$, 2, 3…
- solution: On calcule les deux suites, année par année, jusqu’à ce que $v_n$ dépasse $u_n$.
- solution: Pour $n = {n-1}$ : $u_{n-1} = {k + r*(n-1)}$ et $v_{n-1} ≈ {w}$. L’offre A est encore meilleure.
- solution: Pour $n = {n}$ : $u_{n} = {k + r*n}$ et $v_{n} ≈ {x}$. L’offre B est meilleure.
- solution: C’est au bout de {n} ans.
