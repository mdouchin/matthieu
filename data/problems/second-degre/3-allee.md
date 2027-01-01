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
- solution: L’allée ajoute une largeur $x$ de chaque côté du jardin.
- solution: La longueur totale est ${p} + x + x$, donc ${p} + 2x$.
- solution: La largeur totale est ${q} + x + x$, donc ${q} + 2x$.
- solution: L’aire totale est $({p} + 2x)({q} + 2x)$.

## Question

- question: On obtient l’aire de l’allée seule en retirant celle du jardin. Exprimez-la en fonction de $x$, sous forme développée.
- expect: expanded
- answer: 4x^2 + {S}x
- wrong: 4x^2 + {S}x + {p*q}
- wrong: 2x^2 + {p+q}x
- wrong: 4x^2 + {p+q}x
- hint: Développez $({p} + 2x)({q} + 2x)$, puis retirez ${p*q}$.
- solution: On développe l’aire totale :
- solution: $({p} + 2x)({q} + 2x) = {p*q} + {2*p}x + {2*q}x + 4x^2 = 4x^2 + {S}x + {p*q}$
- solution: L’aire du jardin est ${p} × {q} = {p*q}$. On la retire :
- solution: $4x^2 + {S}x + {p*q} - {p*q} = 4x^2 + {S}x$

## Question

- question: L’aire de l’allée est ${T}$ m², donc $4x^2 + {S}x = {T}$. Résolvez l’équation $4x^2 + {S}x - {T} = 0$.
- expect: set
- answer: {o} ; {w}
- wrong: {-w} ; {-o}
- wrong: {w}
- wrong: ∅
- hint: Vous pouvez d’abord diviser par 2.
- solution: On repère les coefficients : $a = 4$, $b = {S}$ et $c = -{T}$.
- solution: $Δ = b^2 - 4ac = {S}^2 - 4 × 4 × (-{T}) = {S^2} + {16*T} = {S^2 + 16*T}$
- solution: $√Δ = √{S^2 + 16*T} = {8*w + S}$
- solution: $x_1 = (-b - √Δ)/(2a) = (-{S} - {8*w+S})/8 = {-2*S-8*w}/8 = {o}$
- solution: $x_2 = (-b + √Δ)/(2a) = (-{S} + {8*w+S})/8 = {8*w}/8 = {w}$

## Question

- question: Quelle est la largeur de l’allée, en mètres ?
- expect: number
- answer: {w}
- wrong: {o}
- wrong: {2*w}
- wrong: {w + 3}
- solution: Les solutions de l’équation sont ${o}$ et ${w}$.
- solution: Une largeur est positive, donc on ne garde que ${w}$.
- solution: L’allée mesure ${w}$ m de large.
