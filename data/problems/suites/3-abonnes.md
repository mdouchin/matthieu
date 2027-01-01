---
id: su-prb-3
level: methodes
skill: su-prb
sheet: geometrique
draw: t = 10 | 20 | 25 | 50 ; m = 2..8 ; c = 1..5
let: q = 1 - t/100 ; k = 100*m ; b = k*t/100 ; s = k + 100*c ; w = 100*c ; d = q*s + b
where: b = round(b) ; d = round(d)
---

# Les abonnés du journal

Un journal a {s} abonnés. Chaque année, {t} % des abonnés partent, et {b} personnes s’abonnent. On note $u_n$ le nombre d’abonnés au bout de $n$ années. Ainsi, $u_0 = {s}$.

## Question

- question: Calculez $u_1$.
- expect: number
- answer: {d}
- wrong: {q*s}
- wrong: {t/100*s + b}
- wrong: {q*(s + b)}
- hint: D’abord les départs, puis les arrivées.
- solution: Perdre {t} %, c’est multiplier par {dec: q}. Puis on ajoute {b} :
- solution: $u_1 = {dec: q} × {s} + {b} = {q*s} + {b} = {d}$

## Question

- question: Exprimez $u_(n+1)$ en fonction de $u_n$.
- expect: sequence
- answer: {dec: q}u_n + {b}
- wrong: {dec: t/100}u_n + {b}
- wrong: u_n + {b}
- wrong: {dec: q}(u_n + {b})
- solution: On fait le même calcul, avec $u_n$ à la place de {s} :
- solution: $u_(n+1) = {dec: q}u_n + {b}$

## Question

- question: On pose $v_n = u_n - {k}$. Exprimez $v_(n+1)$ en fonction de $v_n$.
- expect: sequence
- answer: {dec: q}v_n
- wrong: {dec: q}v_n + {b}
- wrong: {dec: q}v_n - {k}
- wrong: v_n + {b}
- hint: $v_(n+1) = u_(n+1) - {k}$. Remplacez $u_(n+1)$, puis mettez {dec: q} en facteur.
- solution: On écrit $v_(n+1)$, puis on remplace $u_(n+1)$ :
- solution: $v_(n+1) = u_(n+1) - {k}$
- solution: $v_(n+1) = {dec: q}u_n + {b} - {k} = {dec: q}u_n - {k-b}$
- solution: Comme ${dec: q} × {k} = {k-b}$, on met {dec: q} en facteur :
- solution: $v_(n+1) = {dec: q}(u_n - {k}) = {dec: q}v_n$

## Question

- sheet: geometrique-terme
- question: Calculez $v_0$, puis écrivez $v_n$ en fonction de $n$. Déduisez-en $u_n$ en fonction de $n$.
- expect: sequence
- answer: {w} × {dec: q}^n + {k}
- wrong: {w} × {dec: q}^n
- wrong: {s} × {dec: q}^n
- wrong: {w} × {dec: q}^n - {k}
- hint: Calculez $v_0$, écrivez $v_n$, puis revenez à $u_n = v_n + {k}$.
- solution: La suite $v$ est géométrique, de raison {dec: q}. Son premier terme est :
- solution: $v_0 = u_0 - {k} = {s} - {k} = {w}$
- solution: Donc $v_n = {w} × {dec: q}^n$. On revient à $u_n$ :
- solution: $u_n = v_n + {k} = {w} × {dec: q}^n + {k}$

## Question

- sheet: limite
- question: Vers quel nombre d’abonnés le journal se dirige-t-il, à long terme ?
- expect: number
- answer: {k}
- wrong: 0
- wrong: {w}
- wrong: {b}
- solution: {dec: q} est entre 0 et 1, donc ${dec: q}^n$ se rapproche de 0, et ${w} × {dec: q}^n$ aussi.
- solution: La limite de $u_n$ est {k}.
