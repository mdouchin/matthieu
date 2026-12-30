---
skill: sd-sig
sheet: signe
---

# Signe et inéquations

## sd-sig-01

- level: bases
- draw: a = 1..4 ; t = -1 | 1 ; r = -5..4 ; s = -4..6 ; n = 1 | 2
- where: r < s ; r * s ≠ 0
- question: Soit $f(x) = {t*a}(x - {r})(x - {s})$. Quel est le signe de $f(x)$ {if: n = 1 | entre ${r}$ et ${s}$ | quand $x > {s}$} ?
- expect: choice
- answer: {if: n = 1 | {if: t > 0 | strictement négatif | strictement positif} | {if: t > 0 | strictement positif | strictement négatif}}
- wrong: {if: n = 1 | {if: t > 0 | strictement positif | strictement négatif} | {if: t > 0 | strictement négatif | strictement positif}}
- wrong: il change de signe
- wrong: toujours nul
- hint: $f(x)$ a le signe de $a$ à l’extérieur des racines.
- solution: Les racines de $f$ sont ${r}$ et ${s}$, et $a = {t*a}$ est {if: t > 0 | positif | négatif}.
- solution: À l’extérieur des racines, $f(x)$ a le signe de $a$ : {if: t > 0 | positif | négatif}.
- solution: Entre les racines, $f(x)$ a le signe contraire : {if: t > 0 | négatif | positif}.
- solution: {if: n = 1 | On regarde entre ${r}$ et ${s}$ | On regarde après ${s}$, donc à l’extérieur} : $f(x)$ est {if: n = 1 | {if: t > 0 | strictement négatif | strictement positif} | {if: t > 0 | strictement positif | strictement négatif}}.

## sd-sig-02

- level: bases
- draw: a = 1 | 2 | 3 | -1 | -2 | -3 ; b = -4..4 ; c = -8..8
- where: b ≠ 0 ; b^2 < 4*a*c
- let: D = b^2 - 4*a*c
- question: Le discriminant de $f(x) = {a}x^2 + {b}x + {c}$ vaut ${D}$. Que peut-on dire de $f(x)$ ?
- expect: choice
- answer: {if: a > 0 | $f(x) > 0$ pour tout réel $x$ | $f(x) < 0$ pour tout réel $x$}
- wrong: {if: a > 0 | $f(x) < 0$ pour tout réel $x$ | $f(x) > 0$ pour tout réel $x$}
- wrong: $f(x)$ change de signe une fois
- wrong: $f(x)$ change de signe deux fois
- solution: $Δ = {D} < 0$, donc $f$ n’a pas de racine.
- solution: $f(x)$ ne s’annule jamais : il garde toujours le même signe, celui de $a$.
- solution: Ici, $a = {a}$ est {if: a > 0 | positif, donc $f(x) > 0$ pour tout réel $x$ | négatif, donc $f(x) < 0$ pour tout réel $x$}.

## sd-sig-03

- level: bases
- draw: k = 2..9 ; t = 0 | 1
- question: Résolvez l’inéquation $x^2 {if: t = 0 | < | ≤} {k^2}$.
- expect: interval
- answer: {if: t = 0 | ]{-k} ; {k}[ | [{-k} ; {k}]}
- wrong: {if: t = 0 | ]-∞ ; {k}[ | ]-∞ ; {k}]}
- wrong: {if: t = 0 | [{-k} ; {k}] | ]{-k} ; {k}[}
- wrong: ]-∞ ; {-k}[ ∪ ]{k} ; +∞[
- hint: $x^2 - {k^2}$ a pour racines ${-k}$ et ${k}$.
- solution: On ramène tout dans le même membre, puis on factorise :
- solution: $x^2 {if: t = 0 | < | ≤} {k^2}$
- solution: $x^2 - {k^2} {if: t = 0 | < | ≤} 0$
- solution: $(x - {k})(x + {k}) {if: t = 0 | < | ≤} 0$
- solution: Les racines sont ${-k}$ et ${k}$, et $a = 1$ est positif : le produit est négatif entre les racines.
- solution: L’inégalité est {if: t = 0 | stricte : on retire les racines | large : on garde les racines}.
- solution: $S = {if: t = 0 | ]{-k} ; {k}[ | [{-k} ; {k}]}$

## sd-sig-04

- level: methodes
- draw: a = 1..3 ; t = -1 | 1 ; r = -6..5 ; s = -5..6
- where: r < s ; r * s ≠ 0
- question: Résolvez l’inéquation ${t*a}(x - {r})(x - {s}) {if: t > 0 | < | >} 0$.
- expect: interval
- answer: ]{r} ; {s}[
- wrong: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: [{r} ; {s}]
- wrong: ]-∞ ; {s}[
- hint: Faites un tableau de signes.
- solution: On cherche les racines :
- solution: $x - {r} = 0$ ou $x - {s} = 0$
- solution: $x = {r}$ ou $x = {s}$
- solution: $a = {t*a}$ est {if: t > 0 | positif | négatif} : le produit est {if: t > 0 | négatif | positif} entre les racines.
- solution: L’inégalité est stricte : on retire les racines.
- solution: $S = ]{r} ; {s}[$

## sd-sig-05

- level: methodes
- draw: a = 1 | 2 | 3 ; r = -5..4 ; s = -4..6
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- let: b = -a*(r+s) ; c = a*r*s
- question: Résolvez l’inéquation ${a}x^2 + {b}x + {c} ≥ 0$.
- expect: interval
- answer: ]-∞ ; {r}] ∪ [{s} ; +∞[
- wrong: [{r} ; {s}]
- wrong: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: [{s} ; +∞[
- hint: Cherchez d’abord les racines, puis appliquez la règle du signe.
- solution: On cherche les racines :
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × {a} × ({c}) = {b^2-4*a*c}$
- solution: $x_1 = (-b - √Δ)/(2a) = ({-b} - {a*(s-r)})/{2*a} = {r}$
- solution: $x_2 = (-b + √Δ)/(2a) = ({-b} + {a*(s-r)})/{2*a} = {s}$
- solution: $a = {a}$ est positif : le trinôme est positif à l’extérieur des racines.
- solution: L’inégalité est large : on garde les racines.
- solution: $S = ]-∞ ; {r}] ∪ [{s} ; +∞[$

## sd-sig-06

- level: methodes
- draw: r = -5..4 ; s = -4..6
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- question: Résolvez l’inéquation $-x^2 + {r+s}x - {r*s} ≥ 0$.
- expect: interval
- answer: [{r} ; {s}]
- wrong: ]-∞ ; {r}] ∪ [{s} ; +∞[
- wrong: ]{r} ; {s}[
- wrong: [{-s} ; {-r}]
- hint: Attention, $a = -1$ est négatif.
- solution: On cherche les racines, avec $a = -1$, $b = {r+s}$ et $c = {-r*s}$ :
- solution: $Δ = b^2 - 4ac = ({r+s})^2 - 4 × (-1) × ({-r*s}) = {(s-r)^2}$
- solution: $x_1 = (-b + √Δ)/(2a) = ({-(r+s)} + {s-r})/(-2) = {r}$
- solution: $x_2 = (-b - √Δ)/(2a) = ({-(r+s)} - {s-r})/(-2) = {s}$
- solution: $a = -1$ est négatif : le trinôme est positif entre les racines.
- solution: L’inégalité est large : on garde les racines.
- solution: $S = [{r} ; {s}]$

## sd-sig-07

- level: defis
- draw: m = -6..6 ; a = 2 | 3 | -2 | -3
- where: m ≠ 0
- question: Résolvez l’inéquation ${a}(x - {m})^2 {if: a > 0 | > | <} 0$.
- expect: interval
- answer: ]-∞ ; {m}[ ∪ ]{m} ; +∞[
- wrong: ℝ
- wrong: ]{m} ; +∞[
- wrong: ∅
- hint: Un carré est toujours positif ou nul. Quand est-il nul ?
- solution: Pour tout réel $x$, $(x - {m})^2 ≥ 0$.
- solution: On multiplie par ${a}$, qui est {if: a > 0 | positif : ${a}(x - {m})^2 ≥ 0$ | négatif : le sens change, et ${a}(x - {m})^2 ≤ 0$}.
- solution: L’inégalité demandée est stricte. On retire donc les valeurs où l’expression est nulle :
- solution: $(x - {m})^2 = 0$
- solution: $x = {m}$
- solution: $S = ]-∞ ; {m}[ ∪ ]{m} ; +∞[$

## sd-sig-08

- level: defis
- draw: a = 1 | 2 | 3 | -1 | -2 ; b = -4..4 ; c = -8..8 ; n = 0 | 1
- where: b ≠ 0 ; b^2 < 4*a*c
- let: D = b^2 - 4*a*c ; v = a*(1-2*n)
- question: Résolvez l’inéquation ${a}x^2 + {b}x + {c} {if: n = 0 | > | <} 0$.
- expect: interval
- answer: {if: v > 0 | ℝ | ∅}
- wrong: {if: v > 0 | ∅ | ℝ}
- wrong: ]0 ; +∞[
- wrong: ]-∞ ; 0[
- hint: Regardez le signe du discriminant.
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × ({a}) × ({c}) = {b^2} - {4*a*c} = {D}$
- solution: $Δ < 0$ : le trinôme n’a pas de racine, et garde toujours le signe de $a$.
- solution: $a = {a}$ est {if: a > 0 | positif : l’expression est strictement positive | négatif : l’expression est strictement négative} pour tout réel $x$.
- solution: L’inéquation est donc {if: v > 0 | toujours vraie | toujours fausse}.
- solution: $S = {if: v > 0 | ℝ | ∅}$

## sd-sig-09

- level: defis
- draw: r = -5..4 ; s = -4..6 ; d = -4..4 ; e = -6..6
- where: r < s ; r * s ≠ 0 ; d ≠ 0 ; e ≠ 0 ; d ≠ r + s ; r * s + e ≠ 0
- let: b = d - (r+s) ; c = r*s + e
- question: Sur quel ensemble la parabole d’équation $y = x^2 + {b}x + {c}$ est-elle strictement *en dessous* de la droite d’équation $y = {d}x + {e}$ ?
- expect: interval
- answer: ]{r} ; {s}[
- wrong: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: [{r} ; {s}]
- wrong: ]{-s} ; {-r}[
- hint: Étudiez le signe de la différence.
- solution: La parabole est en dessous de la droite quand :
- solution: $x^2 + {b}x + {c} < {d}x + {e}$
- solution: $x^2 + {b-d}x + {c-e} < 0$
- solution: On cherche les racines :
- solution: $Δ = b^2 - 4ac = ({b-d})^2 - 4 × 1 × ({c-e}) = {(s-r)^2}$
- solution: $x_1 = ({r+s} - {s-r})/2 = {r}$
- solution: $x_2 = ({r+s} + {s-r})/2 = {s}$
- solution: $a = 1$ est positif : la différence est strictement négative entre les racines.
- solution: $S = ]{r} ; {s}[$
