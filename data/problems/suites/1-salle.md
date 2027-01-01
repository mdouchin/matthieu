---
id: su-prb-1
level: bases
skill: su-prb
sheet: arithmetique-terme
draw: a = 3..9 ; r = 12..24 ; n = 5..11
let: k = 10*a
---

# La salle de sport

Une salle de sport demande {k} € d’inscription, puis {r} € par mois. On note $u_n$ le prix total payé, en euros, au bout de $n$ mois. Ainsi, $u_0 = {k}$.

## Question

- question: Exprimez $u_(n+1)$ en fonction de $u_n$.
- expect: sequence
- answer: u_n + {r}
- wrong: {r}u_n
- wrong: u_n + {r}n
- wrong: u_n + {k}
- solution: Chaque mois, on paie {r} € de plus :
- solution: $u_(n+1) = u_n + {r}$

## Question

- question: Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {k} + {r}n
- wrong: {r} + {k}n
- wrong: {k} × {r}^n
- wrong: {k + r}n
- hint: On reconnaît une suite arithmétique : $u_n = u_0 + nr$.
- solution: On ajoute le même nombre à chaque étape : la suite est arithmétique, de raison {r} et de premier terme $u_0 = {k}$.
- solution: $u_n = u_0 + nr$
- solution: $u_n = {k} + {r}n$

## Question

- question: Combien paie-t-on en tout pour un an, soit 12 mois ?
- expect: number
- answer: {k + 12*r}
- wrong: {12*r}
- wrong: {k + 11*r}
- wrong: {12*(k + r)}
- solution: On remplace $n$ par 12 :
- solution: $u_12 = {k} + {r} × 12 = {k} + {12*r} = {k + 12*r}$

## Question

- question: Une personne a payé {k + n*r} € en tout. Pendant combien de mois est-elle venue ?
- expect: number
- answer: {n}
- wrong: {n+1}
- wrong: {n-1}
- wrong: {n*r}
- hint: Résolvez $u_n = {k + n*r}$.
- solution: On résout l’équation $u_n = {k + n*r}$ :
- solution: ${k} + {r}n = {k + n*r}$
- solution: ${r}n = {n*r}$
- solution: $n = {n*r}/{r} = {n}$
