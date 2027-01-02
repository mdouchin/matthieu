---
id: gr-prb-9
level: defis
skill: gr-prb
extra: oui
sheet: gr-aller-plus-loin
draw: f = 1..4 ; k = 1..3
---

# L’antenne parabolique

Dans un repère orthonormé, le récepteur d’une antenne est au point $F(0 ; {2*f})$. Le bord de l’antenne est formé des points $M(x ; y)$, avec $y > 0$, qui sont à la même distance de $F$ et de l’axe des abscisses.

## Question

- question: Le point $S(0 ; y)$ de l’antenne est entre l’origine et $F$. Quelle est son ordonnée ?
- expect: number
- answer: {f}
- wrong: {2*f}
- wrong: {f/2}
- wrong: 0
- hint: $S$ est à la même distance de l’origine et de $F$.
- solution: $S$ est au milieu, entre l’axe et $F$ : $y = {2*f}/2 = {f}$.

## Question

- question: Pour un point $M(x ; y)$ de l’antenne, $MF^2 = y^2$. Exprimez $y$ en fonction de $x$.
- expect: function
- answer: x^2/{4*f} + {f}
- wrong: x^2/{4*f} - {f}
- wrong: x^2/{2*f} + {f}
- wrong: x^2 + {f}
- hint: $MF^2 = x^2 + (y - {2*f})^2$. Développez : $y^2$ s’élimine.
- solution: $x^2 + (y - {2*f})^2 = y^2$
- solution: $x^2 + y^2 - {4*f}y + {4*f^2} = y^2$
- solution: ${4*f}y = x^2 + {4*f^2}$
- solution: $y = x^2/{4*f} + {f}$ : c’est l’équation d’une parabole.

## Question

- question: Quelle est l’ordonnée du point de l’antenne d’abscisse ${2*f*k}$ ?
- expect: number
- answer: {f*k^2 + f}
- wrong: {f*k^2}
- wrong: {2*f*k^2 + f}
- wrong: {f*k + f}
- hint: Remplacez $x$ par ${2*f*k}$.
- solution: $y = {2*f*k}^2/{4*f} + {f} = {f*k^2} + {f} = {f*k^2 + f}$

## Question

- question: L’antenne s’arrête à la hauteur $y = {f*k^2 + f}$. Quelles sont les abscisses de ses deux bords ?
- expect: set
- answer: {-2*f*k} ; {2*f*k}
- wrong: {2*f*k}
- wrong: {-k} ; {k}
- wrong: {-4*f*k} ; {4*f*k}
- hint: Résolvez $x^2/{4*f} + {f} = {f*k^2 + f}$.
- solution: $x^2/{4*f} = {f*k^2}$, donc $x^2 = {4*f^2*k^2}$.
- solution: $x = {-2*f*k}$ ou $x = {2*f*k}$
