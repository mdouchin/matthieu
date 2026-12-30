---
id: sd-pro-3
level: methodes
skill: sd-pro
sheet: delta
draw: w = 1 | 2 | 3 ; p = 6..12 ; q = 4..8
where: p > q
let: S = 2*(p+q) ; T = 4*w^2 + 2*w*(p+q) ; o = -(p+q)/2 - w
---

# L’allée autour du jardin

Un jardin rectangulaire mesure ${p}$ m sur ${q}$ m. On l’entoure d’une allée de largeur constante $x$, en mètres. L’aire de l’allée est ${T}$ m².

## Question

- question: Quelle est l’aire totale, jardin et allée compris ?
- expect: choice
- answer: $({p} + 2x)({q} + 2x)$
- wrong: $({p} + x)({q} + x)$
- wrong: ${p} × {q} + 2x$
- wrong: $({p} - 2x)({q} - 2x)$
- hint: L’allée est présente de chaque côté.
- solution: Chaque dimension augmente de $2x$ : une largeur d’allée de chaque côté.

## Question

- question: Exprimez l’aire de l’allée seule en fonction de $x$, sous forme développée.
- expect: expanded
- answer: 4x^2 + {S}x
- wrong: 4x^2 + {S}x + {p*q}
- wrong: 2x^2 + {p+q}x
- wrong: 4x^2 + {p+q}x
- hint: Retirez l’aire du jardin à l’aire totale.
- solution: $({p} + 2x)({q} + 2x) = 4x^2 + {S}x + {p*q}$. On retire l’aire du jardin, ${p*q}$ : il reste $4x^2 + {S}x$.

## Question

- question: Résolvez l’équation $4x^2 + {S}x - {T} = 0$.
- expect: set
- answer: {o} ; {w}
- wrong: {-w} ; {-o}
- wrong: {w}
- wrong: ∅
- hint: Vous pouvez d’abord diviser par 2.
- solution: $Δ = {S}^2 - 4 × 4 × (-{T}) = {S^2 + 16*T}$ et $√Δ = {8*w + S}$. Les solutions sont $(-{S} - {8*w+S})/8 = {o}$ et $(-{S} + {8*w+S})/8 = {w}$.

## Question

- question: Quelle est la largeur de l’allée, en mètres ?
- expect: number
- answer: {w}
- wrong: {o}
- wrong: {2*w}
- wrong: {w + 3}
- solution: Une largeur est positive : on ne garde que $x = {w}$. L’allée mesure ${w}$ m de large.
