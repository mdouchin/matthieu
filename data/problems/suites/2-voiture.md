---
id: su-prb-2
level: bases
skill: su-prb
sheet: geometrique-terme
draw: a = 10..30 ; t = 10 | 20
let: q = 1 - t/100 ; k = 1000*a
---

# La voiture d’occasion

Une voiture neuve coûte {k} €. Chaque année, elle perd {t} % de sa valeur. On note $u_n$ sa valeur, en euros, au bout de $n$ années. Ainsi, $u_0 = {k}$.

## Question

- question: Par quel nombre multiplie-t-on la valeur chaque année ?
- expect: number
- answer: {dec: q}
- wrong: {dec: t/100}
- wrong: {dec: 1 + t/100}
- wrong: {-t}
- hint: Quel pourcentage de la valeur reste-t-il ?
- solution: Il reste {100 - t} % de la valeur :
- solution: $1 - {t}/100 = {dec: q}$

## Question

- question: Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {k} × {dec: q}^n
- wrong: {k} × {dec: t/100}^n
- wrong: {k} - {dec: q}n
- wrong: {k} × {dec: q}n
- hint: On reconnaît une suite géométrique : $u_n = u_0 × q^n$.
- solution: On multiplie par le même nombre à chaque étape : la suite est géométrique, de raison {dec: q}.
- solution: $u_n = u_0 × q^n$
- solution: $u_n = {k} × {dec: q}^n$

## Question

- question: Quelle est la valeur de la voiture au bout de 2 ans, en euros ?
- expect: number
- answer: {k*q^2}
- wrong: {k*(1 - 2*t/100)}
- wrong: {k*q}
- wrong: {k*q^3}
- solution: On remplace $n$ par 2 :
- solution: $u_2 = {k} × {dec: q}^2 = {k} × {dec: q^2} = {k*q^2}$

## Question

- question: La suite $u$ est-elle croissante ou décroissante ?
- expect: choice
- answer: décroissante, car $u_0 > 0$ et la raison est entre 0 et 1
- wrong: décroissante, car la raison est négative
- wrong: croissante, car la raison est positive
- wrong: croissante, car $u_0 > 0$
- solution: Le premier terme est positif, et la raison, {dec: q}, est entre 0 et 1 : la suite est décroissante.
