---
id: sd-pro-6
level: defis
skill: sd-pro
sheet: troisieme
draw: e = 1 | -1 | 2 ; r = -4..4 ; s = -4..4
where: r < s ; r ≠ e ; s ≠ e ; r * s ≠ 0 ; r + s ≠ 0 ; e + r + s ≠ 0 ; e*r + e*s + r*s ≠ 0
let: b = -(e+r+s) ; c = e*r + e*s + r*s ; d = -e*r*s
---

# Une équation du troisième degré

On veut résoudre l’équation $x^3 + {b}x^2 + {c}x + {d} = 0$. On note $P(x)$ le membre de gauche.

## Question

- question: Calculez $P({e})$.
- expect: number
- answer: 0
- wrong: {d}
- wrong: 1
- wrong: {b + c + d}
- solution: On remplace $x$ par ${e}$ :
- solution: $P({e}) = ({e})^3 + ({b}) × ({e})^2 + ({c}) × ({e}) + ({d}) = {e^3} + ({b*e^2}) + ({c*e}) + ({d}) = 0$
- solution: ${e}$ est donc une racine de $P$.

## Question

- question: On peut donc écrire $P(x) = (x - {e})(x^2 + ux + v)$. Développez, puis comparez les termes sans $x$. Que vaut $v$ ?
- expect: number
- answer: {r*s}
- wrong: {d}
- wrong: {-r*s}
- wrong: {c}
- hint: Dans le produit, le terme sans $x$ est $-{e} × v$.
- solution: On développe le produit :
- solution: $(x - {e})(x^2 + ux + v) = x^3 + ux^2 + vx - ({e})x^2 - ({e})ux - ({e})v$
- solution: Le terme sans $x$ est $-({e})v$. Dans $P(x)$, il vaut ${d}$ :
- solution: $-({e})v = {d}$
- solution: $v = ({d})/({-e}) = {r*s}$

## Question

- question: Comparez maintenant les termes en $x^2$. Que vaut $u$ ?
- expect: number
- answer: {-(r+s)}
- wrong: {r+s}
- wrong: {b}
- wrong: {b - e}
- hint: Dans le produit, les termes en $x^2$ sont $ux^2$ et $-{e}x^2$.
- solution: On compare les termes en $x^2$. Dans le produit, leur coefficient est $u - ({e})$.
- solution: Dans $P(x)$, il vaut ${b}$ :
- solution: $u - ({e}) = {b}$
- solution: $u = {b} + ({e}) = {-(r+s)}$

## Question

- question: Quelles sont les trois solutions de $P(x) = 0$ ?
- expect: set
- answer: {e} ; {r} ; {s}
- wrong: {r} ; {s}
- wrong: {-e} ; {-r} ; {-s}
- wrong: {e}
- hint: Un produit est nul si l’un de ses facteurs est nul.
- solution: On remplace $u$ et $v$ :
- solution: $(x - {e})(x^2 + {-(r+s)}x + {r*s}) = 0$
- solution: $x - {e} = 0$ ou $x^2 + {-(r+s)}x + {r*s} = 0$
- solution: La première équation donne $x = {e}$. Pour la seconde :
- solution: $Δ = b^2 - 4ac = ({-(r+s)})^2 - 4 × 1 × ({r*s}) = {(s-r)^2}$
- solution: $x_1 = ({r+s} - {s-r})/2 = {r}$
- solution: $x_2 = ({r+s} + {s-r})/2 = {s}$
- solution: Les solutions sont ${e}$, ${r}$ et ${s}$.
