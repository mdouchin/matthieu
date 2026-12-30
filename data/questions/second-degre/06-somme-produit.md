---
skill: sd-som
sheet: somme
---

# Somme et produit des racines

## sd-som-01

- level: bases
- draw: a = 1 | 2 | 3 | -1 ; r = -6..6 ; s = -6..6
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0 ; r + s ≠ r * s
- let: b = -a*(r+s) ; c = a*r*s
- question: L’équation ${a}x^2 + {b}x + {c} = 0$ a deux solutions. Que vaut leur *somme* ? Répondez sans les calculer.
- expect: number
- answer: {r+s}
- wrong: {-(r+s)}
- wrong: {r*s}
- wrong: {-(r+s) - 1}
- hint: $x_1 + x_2 = -b/a$.
- solution: $x_1 + x_2 = -b/a = -({b})/({a}) = {r+s}$.

## sd-som-02

- level: bases
- draw: a = 1 | 2 | 3 | -1 ; r = -6..6 ; s = -6..6
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0 ; abs(r + s) ≠ abs(r * s)
- let: b = -a*(r+s) ; c = a*r*s
- question: L’équation ${a}x^2 + {b}x + {c} = 0$ a deux solutions. Que vaut leur *produit* ? Répondez sans les calculer.
- expect: number
- answer: {r*s}
- wrong: {-r*s}
- wrong: {r+s}
- wrong: {-(r+s)}
- hint: $x_1 x_2 = c/a$.
- solution: $x_1 x_2 = c/a = ({c})/({a}) = {r*s}$.

## sd-som-03

- level: methodes
- draw: a = 2 | 3 | -1 | -2 ; r = -4..4 ; s = -9..9
- where: r ≠ s ; r * s ≠ 0 ; r + s ≠ 0
- let: b = -a*(r+s) ; c = a*r*s
- question: ${r}$ est une solution de ${a}x^2 + {b}x + {c} = 0$. Quelle est l’autre ?
- expect: number
- answer: {s}
- wrong: {-s}
- wrong: {a*s}
- wrong: {c}
- hint: Le produit des solutions vaut $c/a$.
- solution: Le produit des solutions est $c/a = {r*s}$. L’autre solution est donc $({r*s})/({r}) = {s}$.

## sd-som-04

- level: methodes
- draw: r = -8..8 ; s = -8..8
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- question: Trouvez les deux nombres dont la somme est ${r+s}$ et le produit ${r*s}$.
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {r+s} ; {r*s}
- wrong: {r-1} ; {s+1}
- hint: Ce sont les solutions de $x^2 - Sx + P = 0$, où $S$ est la somme et $P$ le produit.
- solution: Ces nombres sont les solutions de $x^2 - {r+s}x + {r*s} = 0$. $Δ = {(s-r)^2}$, et l’on trouve ${r}$ et ${s}$.

## sd-som-05

- level: defis
- draw: r = 3..12 ; s = 4..15
- where: r < s
- question: Un rectangle a un périmètre de ${2*(r+s)}$ cm et une aire de ${r*s}$ cm². Quelles sont ses dimensions, en centimètres ?
- expect: set
- answer: {r} ; {s}
- wrong: {r-1} ; {s+1}
- wrong: {2*r} ; {2*s}
- wrong: {r+1} ; {s-1}
- hint: La somme des deux dimensions est la moitié du périmètre.
- solution: Leur somme est ${r+s}$ et leur produit ${r*s}$. Elles sont solutions de $x^2 - {r+s}x + {r*s} = 0$ : ${r}$ cm et ${s}$ cm.

## sd-som-06

- level: defis
- draw: S = -6..6 ; P = -7..7
- where: S ≠ 0 ; P ≠ 0 ; S^2 - 4*P > 0
- question: On note $x_1$ et $x_2$ les solutions de $x^2 + {-S}x + {P} = 0$. Que vaut $x_1^2 + x_2^2$ ?
- expect: number
- answer: {S^2 - 2*P}
- wrong: {S^2}
- wrong: {S^2 + 2*P}
- wrong: {S^2 - 4*P}
- hint: Développez $(x_1 + x_2)^2$.
- solution: $(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$. La somme vaut ${S}$ et le produit ${P}$, donc $x_1^2 + x_2^2 = ({S})^2 - 2 × ({P}) = {S^2 - 2*P}$.
