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
- solution: On repère $a = {a}$ et $b = {b}$, puis on applique la formule :
- solution: $x_1 + x_2 = -b/a = -({b})/({a}) = {-b}/{a} = {r+s}$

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
- solution: On repère $a = {a}$ et $c = {c}$, puis on applique la formule :
- solution: $x_1 x_2 = c/a = ({c})/({a}) = {r*s}$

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
- solution: On calcule le produit des solutions :
- solution: $x_1 x_2 = c/a = ({c})/({a}) = {r*s}$
- solution: Une solution est ${r}$, donc l’autre vérifie :
- solution: $({r}) × x_2 = {r*s}$
- solution: $x_2 = ({r*s})/({r}) = {s}$

## sd-som-04

- level: methodes
- extra: oui
- draw: r = -8..8 ; s = -8..8
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- question: Trouvez les deux nombres dont la somme est ${r+s}$ et le produit ${r*s}$.
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {r+s} ; {r*s}
- wrong: {r-1} ; {s+1}
- hint: Ce sont les solutions de $x^2 - Sx + P = 0$, où $S$ est la somme et $P$ le produit.
- solution: Deux nombres de somme $S$ et de produit $P$ sont les solutions de $x^2 - Sx + P = 0$.
- solution: Ici, $S = {r+s}$ et $P = {r*s}$ :
- solution: $x^2 - ({r+s})x + {r*s} = 0$
- solution: $Δ = b^2 - 4ac = ({-(r+s)})^2 - 4 × 1 × ({r*s}) = {(r+s)^2} - ({4*r*s}) = {(s-r)^2}$
- solution: $√Δ = √{(s-r)^2} = {s-r}$
- solution: $x_1 = ({r+s} - {s-r})/2 = {2*r}/2 = {r}$
- solution: $x_2 = ({r+s} + {s-r})/2 = {2*s}/2 = {s}$
- solution: Les deux nombres sont ${r}$ et ${s}$.

## sd-som-05

- level: defis
- extra: oui
- draw: r = 3..12 ; s = 4..15
- where: r < s
- question: Un rectangle a un périmètre de ${2*(r+s)}$ cm et une aire de ${r*s}$ cm². Quelles sont ses dimensions, en centimètres ?
- expect: set
- answer: {r} ; {s}
- wrong: {r-1} ; {s+1}
- wrong: {2*r} ; {2*s}
- wrong: {r+1} ; {s-1}
- hint: La somme des deux dimensions est la moitié du périmètre.
- solution: On note $x$ et $y$ les dimensions, en centimètres.
- solution: Le périmètre donne $2(x + y) = {2*(r+s)}$, donc $x + y = {r+s}$.
- solution: L’aire donne $xy = {r*s}$.
- solution: $x$ et $y$ sont donc les solutions de :
- solution: $x^2 - {r+s}x + {r*s} = 0$
- solution: $Δ = b^2 - 4ac = ({-(r+s)})^2 - 4 × 1 × {r*s} = {(r+s)^2} - {4*r*s} = {(s-r)^2}$
- solution: $x_1 = ({r+s} - {s-r})/2 = {r}$
- solution: $x_2 = ({r+s} + {s-r})/2 = {s}$
- solution: Le rectangle mesure ${r}$ cm sur ${s}$ cm.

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
- solution: On connaît la somme et le produit, sans résoudre l’équation :
- solution: $x_1 + x_2 = -b/a = {S}$
- solution: $x_1 x_2 = c/a = {P}$
- solution: On développe le carré de la somme :
- solution: $(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$
- solution: On isole ce que l’on cherche, puis on remplace :
- solution: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = ({S})^2 - 2 × ({P}) = {S^2} - ({2*P}) = {S^2 - 2*P}$

## sd-som-07

- level: bases
- draw: r = 2..6 ; s = 3..9
- where: r < s
- question: Quelle équation a deux solutions de somme {r+s} et de produit {r*s} ?
- expect: choice
- answer: $x^2 - {r+s}x + {r*s} = 0$
- wrong: $x^2 + {r+s}x + {r*s} = 0$
- wrong: $x^2 - {r*s}x + {r+s} = 0$
- wrong: $x^2 - {r+s}x - {r*s} = 0$
- hint: Avec $a = 1$, la somme est $-b$ et le produit est $c$.
- solution: Avec $a = 1$, la somme des solutions est $-b$, et leur produit est $c$.
- solution: Donc $b = -{r+s}$ et $c = {r*s}$. Les solutions sont {r} et {s}.

## sd-som-08

- level: methodes
- draw: r = 2..7 ; s = 3..9 ; t = 0 | 1
- where: r < s
- question: Un élève trouve que les solutions de $x^2 - {r+s}x + {r*s} = 0$ sont {if: t = 1 | {r} et {s} | ${-s}$ et ${-r}$}. Vérifiez avec la somme et le produit : a-t-il raison ?
- expect: choice
- answer: {if: t = 1 | oui, la somme et le produit conviennent | non, la somme ne convient pas}
- wrong: {if: t = 1 | non, la somme ne convient pas | oui, la somme et le produit conviennent}
- wrong: non, le produit ne convient pas
- hint: La somme doit être $-b/a$, et le produit $c/a$.
- solution: La somme doit être {r+s}, et le produit {r*s}.
- solution: {if: t = 1 | ${r} + {s} = {r+s}$ et ${r} × {s} = {r*s}$ : les deux conviennent, il a raison. | $({-s}) × ({-r}) = {r*s}$ convient, mais ${-s} + ({-r}) = {-r-s}$ ne convient pas : il a tort.}

## sd-som-09

- level: defis
- draw: r = -6..6 ; s = -5..9
- where: r < s ; r*s ≠ 0 ; r + s ≠ 0 ; r*s ≠ 1 ; abs(r+s) ≠ 1
- question: On note $x_1$ et $x_2$ les solutions de $x^2 + {-r-s}x + {r*s} = 0$. Sans les calculer, trouvez $1/x_1 + 1/x_2$.
- expect: number
- answer: {(r+s)/(r*s)}
- wrong: {r*s/(r+s)}
- wrong: {1/(r+s)}
- wrong: {-(r+s)/(r*s)}
- hint: Réduisez au même dénominateur.
- solution: On réduit au même dénominateur :
- solution: $1/x_1 + 1/x_2 = (x_1 + x_2)/(x_1 x_2)$
- solution: La somme est $-b/a = {r+s}$, et le produit est $c/a = {r*s}$. On divise la somme par le produit :
- solution: ${r+s}/({r*s}) = {(r+s)/(r*s)}$
