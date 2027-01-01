---
skill: au-air
method: Triangle : $(b × h)/2$. Disque de rayon $r$ : l’aire est $πr^2$ et le périmètre est $2πr$.
---

# Périmètres et aires

## au-air-01

- draw: a = 3..9 ; b = 2..8 ; w = 1 | 2
- where: a > b ; a*b ≠ 2*(a + b)
- question: Un rectangle mesure {a} cm sur {b} cm. Quel est {if: w = 1 | son périmètre, en centimètres | son aire, en centimètres carrés} ?
- expect: number
- answer: {if: w = 1 | {2*(a + b)} | {a*b}}
- wrong: {if: w = 1 | {a*b} | {2*(a + b)}}
- wrong: {a + b}
- wrong: {2*a*b}
- solution: {if: w = 1 | $2 × ({a} + {b}) = {2*(a + b)}$ | ${a} × {b} = {a*b}$}

## au-air-02

- draw: b = 3..12 ; h = 2..10
- where: b*h/2 = round(b*h/2)
- question: Un triangle a une base de {b} cm et une hauteur de {h} cm. Quelle est son aire, en centimètres carrés ?
- expect: number
- answer: {b*h/2}
- wrong: {b*h}
- wrong: {b + h}
- wrong: {2*(b + h)}
- solution: $({b} × {h})/2 = {b*h/2}$

## au-air-03

- draw: r = 3..10 ; w = 1 | 2
- question: {if: w = 1 | Quelle est l’aire, en centimètres carrés, | Quel est le périmètre, en centimètres,} d’un disque de rayon {r} cm ?
- expect: choice
- answer: ${if: w = 1 | {r^2} | {2*r}}π$
- wrong: ${if: w = 1 | {2*r} | {r^2}}π$
- wrong: ${r}π$
- wrong: ${4*r^2}π$
- solution: {if: w = 1 | L’aire est $πr^2$, avec ${r}^2 = {r^2}$. | Le périmètre est $2πr$, avec $2 × {r} = {2*r}$.}
