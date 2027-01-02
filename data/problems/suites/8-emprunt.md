---
id: su-prb-8
level: defis
extra: oui
skill: su-prb
sheet: geometrique
draw: t = 5 | 10 | 20 ; m = 2..9 ; c = 1..6
let: q = 1 + t/100 ; k = 1000*m ; b = k*t/100 ; s = k - 1000*c ; w = 1000*c ; d = q*s - b
where: s > 0 ; w*q^2 < k
---

# Rembourser un emprunt

On emprunte {s} €. À la fin de chaque année, la banque ajoute {t} % d’intérêts à la somme due, puis on rembourse {b} €. On note $u_n$ la somme due, en euros, au bout de $n$ années. Ainsi, $u_0 = {s}$.

## Question

- sheet: modeliser
- question: Exprimez $u_(n+1)$ en fonction de $u_n$.
- expect: sequence
- answer: {dec: q}u_n - {b}
- wrong: {dec: t/100}u_n - {b}
- wrong: {dec: q}u_n + {b}
- wrong: {dec: q}(u_n - {b})
- hint: D’abord les intérêts, puis le remboursement.
- solution: Avec les intérêts, on multiplie par {dec: q}. Puis on retire {b} :
- solution: $u_(n+1) = {dec: q}u_n - {b}$

## Question

- sheet: termes
- question: Calculez $u_1$.
- expect: number
- answer: {d}
- wrong: {q*s}
- wrong: {s - b}
- wrong: {q*s + b}
- solution: $u_1 = {dec: q} × {s} - {b} = {q*s} - {b} = {d}$

## Question

- question: On pose $v_n = u_n - {k}$. Exprimez $v_(n+1)$ en fonction de $v_n$.
- expect: sequence
- answer: {dec: q}v_n
- wrong: {dec: q}v_n - {b}
- wrong: {dec: q}v_n - {k}
- wrong: v_n - {b}
- hint: $v_(n+1) = u_(n+1) - {k}$. Remplacez $u_(n+1)$, puis mettez {dec: q} en facteur.
- solution: On remplace $u_(n+1)$ :
- solution: $v_(n+1) = u_(n+1) - {k}$
- solution: $v_(n+1) = {dec: q}u_n - {b} - {k} = {dec: q}u_n - {k+b}$
- solution: Comme ${dec: q} × {k} = {k+b}$, on met {dec: q} en facteur :
- solution: $v_(n+1) = {dec: q}(u_n - {k}) = {dec: q}v_n$

## Question

- sheet: geometrique-terme
- question: Calculez $v_0$, puis écrivez $v_n$ en fonction de $n$. Déduisez-en $u_n$ en fonction de $n$.
- expect: sequence
- answer: {k} - {w} × {dec: q}^n
- wrong: {k} + {w} × {dec: q}^n
- wrong: {-w} × {dec: q}^n
- wrong: {s} × {dec: q}^n
- hint: Calculez $v_0$. Il est négatif.
- solution: La suite $v$ est géométrique, de raison {dec: q}. Son premier terme est :
- solution: $v_0 = u_0 - {k} = {s} - {k} = {s-k}$
- solution: Donc $v_n = {s-k} × {dec: q}^n$. On revient à $u_n = v_n + {k}$ :
- solution: $u_n = {k} - {w} × {dec: q}^n$

## Question

- sheet: limite
- question: Que devient cette expression quand $n$ est très grand, et qu’en conclure ?
- expect: choice
- answer: Sa limite est $-∞$ : la dette finit par être remboursée.
- wrong: Sa limite est {k} : la dette n’est jamais remboursée.
- wrong: Sa limite est $+∞$ : la dette augmente toujours.
- wrong: Sa limite est 0 : la dette se rapproche de 0 sans l’atteindre.
- hint: Quelle est la limite de ${dec: q}^n$ ?
- solution: {dec: q} est plus grand que 1, donc ${dec: q}^n$ a pour limite $+∞$.
- solution: On le multiplie par ${-w}$, un nombre négatif : la limite est $-∞$.
- solution: L’expression passe donc sous 0 : à ce moment, tout est remboursé.
