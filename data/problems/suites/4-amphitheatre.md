---
id: su-prb-4
level: methodes
skill: su-prb
sheet: somme-arithmetique
draw: a = 12..25 ; r = 2..4 ; n = 10..16 ; k = 5..9
let: b = a + (n-1)*r ; c = a + (k-1)*r
---

# L’amphithéâtre

La première rangée d’un amphithéâtre a {a} places. Chaque rangée a {r} places de plus que celle de devant. Il y a {n} rangées. On note $u_n$ le nombre de places de la rangée numéro $n$. Ainsi, $u_1 = {a}$.

## Question

- sheet: arithmetique-terme
- question: Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {r}n + {a-r}
- wrong: {r}n + {a}
- wrong: {a}n + {r}
- wrong: {r}n + {a+r}
- hint: La suite commence à $u_1$ : $u_n = u_1 + (n - 1)r$.
- solution: La suite est arithmétique, de raison {r}. De $u_1$ à $u_n$, il y a $n - 1$ pas :
- solution: $u_n = {a} + {r}(n - 1) = {r}n + {a-r}$

## Question

- sheet: arithmetique-terme
- question: Combien la dernière rangée a-t-elle de places ?
- expect: number
- answer: {b}
- wrong: {b+r}
- wrong: {b-r}
- wrong: {a*n}
- solution: C’est la rangée numéro {n} :
- solution: $u_{n} = {r} × {n} + {a-r} = {r*n} + {a-r} = {b}$

## Question

- sheet: arithmetique-terme
- question: Quel est le numéro de la rangée qui a {c} places ?
- expect: number
- answer: {k}
- wrong: {k-1}
- wrong: {k+1}
- wrong: {(k-1)*r}
- hint: Résolvez $u_n = {c}$.
- solution: On résout l’équation $u_n = {c}$ :
- solution: ${r}n + {a-r} = {c}$
- solution: ${r}n = {c} - {a-r} = {r*k}$
- solution: $n = {r*k}/{r} = {k}$

## Question

- question: Combien l’amphithéâtre a-t-il de places en tout ?
- expect: number
- answer: {n*(a+b)/2}
- wrong: {n*(a+b)}
- wrong: {(n+1)*(a+b)/2}
- wrong: {n*a}
- hint: Le nombre de termes, multiplié par la moyenne du premier et du dernier.
- solution: Il y a {n} termes, de {a} à {b} :
- solution: ${n} × ({a} + {b})/2 = {n} × {a+b}/2 = {n*(a+b)/2}$
