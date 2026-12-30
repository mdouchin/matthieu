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
- solution: Ici $a = {t*a}$ est {if: t > 0 | positif | négatif}. $f(x)$ a le signe de $a$ à l’extérieur des racines, et le signe contraire entre les racines.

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
- solution: $Δ < 0$ : $f$ n’a pas de racine et ne change pas de signe. Elle a le signe de $a = {a}$.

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
- solution: $x^2 - {k^2} = (x - {k})(x + {k})$ est négatif entre ses racines ${-k}$ et ${k}$.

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
- solution: Le coefficient ${t*a}$ est {if: t > 0 | positif : le produit est strictement négatif | négatif : le produit est strictement positif} entre les racines ${r}$ et ${s}$, qui sont exclues.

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
- solution: Les racines sont ${r}$ et ${s}$. Comme $a = {a} > 0$, le trinôme est positif à l’extérieur des racines, et nul aux racines, que l’on garde.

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
- solution: Les racines sont ${r}$ et ${s}$. Comme $a = -1 < 0$, le trinôme est positif entre les racines, bornes comprises.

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
- solution: $(x - {m})^2$ est strictement positif, sauf pour $x = {m}$ où il est nul. L’inégalité stricte est donc vraie pour tout réel sauf ${m}$.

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
- solution: $Δ = ({b})^2 - 4 × ({a}) × ({c}) = {D} < 0$. Le trinôme garde toujours le signe de $a = {a}$ : il est {if: a > 0 | strictement positif | strictement négatif} pour tout réel. L’ensemble des solutions est {if: v > 0 | $ℝ$ | vide}.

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
- solution: La différence est $x^2 + {b-d}x + {c-e}$, de racines ${r}$ et ${s}$. Elle est strictement négative entre ses racines : c’est là que la parabole est en dessous.
