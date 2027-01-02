---
id: su-prb-6
level: defis
extra: oui
skill: su-prb
sheet: geometrique
draw: n = 5..10 ; s = 2 | 3 | 5
---

# Les tours de Hanoï

Des disques de tailles différentes sont empilés sur un piquet, le plus grand en bas. Il y a trois piquets. On déplace un disque à la fois, sans jamais le poser sur un plus petit. Pour déplacer $n + 1$ disques, on déplace les $n$ plus petits sur le piquet libre, puis le grand, puis de nouveau les $n$ petits par-dessus. On note $u_n$ le nombre de déplacements pour $n$ disques. Ainsi, $u_1 = 1$.

## Question

- sheet: modeliser
- question: Exprimez $u_(n+1)$ en fonction de $u_n$.
- expect: sequence
- answer: 2u_n + 1
- wrong: u_n + 1
- wrong: 2u_n
- wrong: u_n + 2
- hint: On déplace deux fois les $n$ petits disques, et une fois le grand.
- solution: On déplace deux fois les $n$ petits disques, soit $2u_n$ déplacements, et une fois le grand :
- solution: $u_(n+1) = 2u_n + 1$

## Question

- sheet: termes
- question: Combien faut-il de déplacements pour 4 disques ?
- expect: number
- answer: 15
- wrong: 7
- wrong: 16
- wrong: 9
- solution: On part de $u_1 = 1$ et on calcule les termes un par un :
- solution: $u_2 = 2 × 1 + 1 = 3$
- solution: $u_3 = 2 × 3 + 1 = 7$
- solution: $u_4 = 2 × 7 + 1 = 15$

## Question

- question: On pose $v_n = u_n + 1$. Exprimez $v_(n+1)$ en fonction de $v_n$.
- expect: sequence
- answer: 2v_n
- wrong: 2v_n + 1
- wrong: v_n + 2
- wrong: 2v_n + 2
- hint: $v_(n+1) = u_(n+1) + 1$.
- solution: On remplace $u_(n+1)$, puis on met 2 en facteur :
- solution: $v_(n+1) = u_(n+1) + 1$
- solution: $v_(n+1) = 2u_n + 1 + 1 = 2u_n + 2 = 2(u_n + 1)$
- solution: $v_(n+1) = 2v_n$

## Question

- sheet: geometrique-terme
- question: Calculez $v_1$, puis écrivez $v_n$ en fonction de $n$. Déduisez-en $u_n$, pour $n ≥ 1$.
- expect: sequence
- answer: 2^n - 1
- wrong: 2^(n-1) - 1
- wrong: 2^n + 1
- wrong: 2n - 1
- hint: $v$ est géométrique et commence à $v_1$ : $v_n = v_1 × q^(n-1)$.
- solution: La suite $v$ est géométrique, de raison 2, et $v_1 = u_1 + 1 = 2$ :
- solution: $v_n = 2 × 2^(n-1) = 2^n$
- solution: On revient à $u_n$ :
- solution: $u_n = v_n - 1 = 2^n - 1$

## Question

- sheet: geometrique-terme
- question: Un déplacement prend {s} secondes. Combien de secondes faut-il pour {n} disques ?
- expect: number
- answer: {s*(2^n - 1)}
- wrong: {s*2^n}
- wrong: {2^n - 1}
- wrong: {s*(2^(n-1) - 1)}
- solution: On calcule le nombre de déplacements :
- solution: $u_{n} = 2^{n} - 1 = {2^n - 1}$
- solution: On multiplie par la durée d’un déplacement :
- solution: ${s} × {2^n - 1} = {s*(2^n - 1)}$
