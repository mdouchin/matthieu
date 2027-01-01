---
skill: au-vol
method: Prisme et cylindre : aire de la base fois hauteur. Pyramide et cône : le tiers. Boule : $4/3 πr^3$.
---

# Volumes

## au-vol-01

- draw: a = 2..6 ; b = 2..6 ; c = 2..10
- where: a ≠ b ; b ≠ c
- question: Un pavé droit mesure {a} cm, {b} cm et {c} cm. Quel est son volume, en centimètres cubes ?
- expect: number
- answer: {a*b*c}
- wrong: {a + b + c}
- wrong: {2*(a*b + b*c + a*c)}
- wrong: {a*b + c}
- solution: ${a} × {b} × {c} = {a*b*c}$

## au-vol-02

- draw: b = 6 | 9 | 12 | 15 | 20 | 30 ; h = 3..12
- where: v = round(v)
- let: v = b*h/3
- question: Une pyramide a une base d’aire {b} cm² et une hauteur de {h} cm. Quel est son volume, en centimètres cubes ?
- expect: number
- answer: {v}
- wrong: {b*h}
- wrong: {dec: b*h/2}
- wrong: {b + h}
- solution: On prend le tiers de l’aire de la base fois la hauteur :
- solution: $({b} × {h})/3 = {v}$

## au-vol-03

- draw: r = 2..6 ; h = 3..10
- where: r ≠ h
- question: Quel est le volume, en centimètres cubes, d’un cylindre de rayon {r} cm et de hauteur {h} cm ?
- expect: choice
- answer: ${r^2*h}π$
- wrong: ${2*r*h}π$
- wrong: ${r*h}π$
- wrong: ${r*h^2}π$
- solution: L’aire de la base est ${r}^2 × π = {r^2}π$. On la multiplie par ${h}$.
