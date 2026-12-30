---
skill: va-sig
sheet: sens-derivee
---

# Signe de la dérivée

## va-sig-01

- level: bases
- draw: p = -5..2 ; d = 2..5 ; t = -1 | 1
- let: q = p + d
- question: Sur l’intervalle $]{p} ; {q}[$, on sait que ${if: t > 0 | f'(x) > 0 | f'(x) < 0}$. Que peut-on dire de $f$ sur $[{p} ; {q}]$ ?
- expect: choice
- answer: {if: t > 0 | elle est strictement croissante | elle est strictement décroissante}
- wrong: {if: t > 0 | elle est strictement décroissante | elle est strictement croissante}
- wrong: {if: t > 0 | elle est positive | elle est négative}
- wrong: elle est constante
- solution: Le signe de $f'(x)$ donne le sens de variation de $f$, pas le signe de $f(x)$.
- solution: $f'(x)$ est {if: t > 0 | positif : les tangentes montent | négatif : les tangentes descendent}.
- solution: $f$ est donc strictement {if: t > 0 | croissante | décroissante} sur $[{p} ; {q}]$.

## va-sig-02

- level: bases
- draw: a = 1..4 ; t = -1 | 1 ; r = -6..6
- where: r ≠ 0
- let: k = t*a ; b = -k*r
- question: On a calculé $f'(x) = {k}x + {b}$. Résolvez $f'(x) > 0$.
- expect: interval
- answer: {if: t > 0 | ]{r} ; +∞[ | ]-∞ ; {r}[}
- wrong: {if: t > 0 | ]-∞ ; {r}[ | ]{r} ; +∞[}
- wrong: {if: t > 0 | ]{-r} ; +∞[ | ]-∞ ; {-r}[}
- wrong: {if: t > 0 | [{r} ; +∞[ | ]-∞ ; {r}]}
- hint: Quand on divise une inégalité par un nombre négatif, son sens change.
- solution: On isole $x$ :
- solution: ${k}x + {b} > 0$
- solution: ${k}x > {-b}$
- solution: On divise par ${k}$, qui est {if: t > 0 | positif : le sens ne change pas | négatif : le sens change}.
- solution: $x {if: t > 0 | > | <} {r}$
- solution: $S = {if: t > 0 | ]{r} ; +∞[ | ]-∞ ; {r}[}$

## va-sig-03

- level: methodes
- draw: r = -5..3 ; d = 2..6 ; k = 1..3
- where: r ≠ 0 ; r + d ≠ 0
- let: s = r + d
- question: On a trouvé $f'(x) = {k}(x - {r})(x - {s})$. Résolvez $f'(x) ≥ 0$.
- expect: interval
- answer: ]-∞ ; {r}] ∪ [{s} ; +∞[
- wrong: [{r} ; {s}]
- wrong: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: ]-∞ ; {-s}] ∪ [{-r} ; +∞[
- hint: C’est un trinôme : cherchez ses racines et le signe de $a$.
- solution: Les racines de ce trinôme sont ${r}$ et ${s}$.
- solution: Le coefficient de $x^2$ est ${k}$, positif : le trinôme est positif à l’extérieur des racines.
- solution: L’inégalité est large : on garde les racines.
- solution: $S = ]-∞ ; {r}] ∪ [{s} ; +∞[$

## va-sig-04

- level: methodes
- draw: r = -4..3 ; d = 2 | 4 ; c = -5..5
- where: r ≠ 0 ; r + d ≠ 0 ; 2*r + d ≠ 0 ; c ≠ 0
- let: s = r + d ; b = -3*(r + s)/2 ; m = 3*r*s
- question: Soit $f(x) = x^3 + {b}x^2 + {m}x + {c}$. Résolvez $f'(x) ≤ 0$.
- expect: interval
- answer: [{r} ; {s}]
- wrong: ]-∞ ; {r}] ∪ [{s} ; +∞[
- wrong: ]{r} ; {s}[
- wrong: [{-s} ; {-r}]
- hint: Dérivez, puis cherchez les racines du trinôme obtenu.
- solution: On dérive :
- solution: $f'(x) = 3x^2 + {2*b}x + {m}$
- solution: $Δ = b^2 - 4ac = ({2*b})^2 - 4 × 3 × ({m}) = {4*b^2 - 12*m}$
- solution: $√Δ = √{4*b^2 - 12*m} = {3*d}$
- solution: $x_1 = ({-2*b} - {3*d})/(2 × 3) = {r}$
- solution: $x_2 = ({-2*b} + {3*d})/(2 × 3) = {s}$
- solution: Le coefficient de $x^2$ est 3, positif : $f'(x)$ est négatif entre les racines.
- solution: $S = [{r} ; {s}]$ : $f$ est décroissante sur cet intervalle.

## va-sig-05

- level: methodes
- draw: a = 1..6 ; k = 1..4
- let: m = k*a^2
- question: Pour $x > 0$, soit $f(x) = {k}x + {m}/x$. Résolvez $f'(x) ≥ 0$ sur $]0 ; +∞[$.
- expect: interval
- answer: [{a} ; +∞[
- wrong: ]0 ; {a}]
- wrong: [{a^2 + 1} ; +∞[
- wrong: ]0 ; +∞[
- hint: $f'(x) = {k} - {m}/x^2$. Réduisez au même dénominateur.
- solution: On dérive, puis on réduit au même dénominateur :
- solution: $f'(x) = {k} - {m}/x^2 = ({k}x^2 - {m})/x^2$
- solution: $x^2$ est positif : $f'(x)$ a le signe de ${k}x^2 - {m}$.
- solution: ${k}x^2 - {m} ≥ 0$
- solution: $x^2 ≥ {a^2}$
- solution: Comme $x > 0$, cela donne $x ≥ {a}$.
- solution: $S = [{a} ; +∞[$

## va-sig-06

- level: bases
- draw: k = 1..9 ; t = -1 | 1 ; n = 1..5
- question: Pour tout réel $x$, ${if: t > 0 | f'(x) = {n}x^2 + {k} | f'(x) = -{n}x^2 - {k}}$. Que peut-on dire de $f$ ?
- expect: choice
- answer: {if: t > 0 | elle est strictement croissante sur $ℝ$ | elle est strictement décroissante sur $ℝ$}
- wrong: {if: t > 0 | elle est strictement décroissante sur $ℝ$ | elle est strictement croissante sur $ℝ$}
- wrong: elle change de sens en 0
- wrong: {if: t > 0 | elle a un minimum égal à ${k}$ | elle a un maximum égal à $-{k}$}
- solution: Pour tout réel $x$, $x^2 ≥ 0$.
- solution: Donc {if: t > 0 | ${n}x^2 + {k} ≥ {k}$ : $f'(x)$ est toujours strictement positif | $-{n}x^2 - {k} ≤ -{k}$ : $f'(x)$ est toujours strictement négatif}.
- solution: $f$ est strictement {if: t > 0 | croissante | décroissante} sur $ℝ$.

## va-sig-07

- level: defis
- draw: k = 1..5 ; m = -6..6
- where: m ≠ 0
- question: Pour tout réel $x$, $f'(x) = {k}(x - {m})^2$. Que peut-on dire de $f$ ?
- expect: choice
- answer: elle est strictement croissante sur $ℝ$
- wrong: elle a un minimum en ${m}$
- wrong: elle a un maximum en ${m}$
- wrong: elle est décroissante avant ${m}$, puis croissante après
- hint: $f'(x)$ s’annule en ${m}$, mais change-t-elle de signe ?
- solution: Un carré est positif ou nul : $f'(x) ≥ 0$ pour tout réel $x$.
- solution: $f'(x)$ s’annule en ${m}$, mais sans changer de signe : $f$ ne change pas de sens.
- solution: Comme $f'(x)$ ne s’annule qu’en un point, $f$ est strictement croissante sur $ℝ$.

## va-sig-08

- level: defis
- draw: a = 1..6 ; k = 1..5
- let: c = a^2
- question: Soit $f(x) = ({k}x)/(x^2 + {c})$. Résolvez $f'(x) ≥ 0$.
- expect: interval
- answer: [{-a} ; {a}]
- wrong: ]-∞ ; {-a}] ∪ [{a} ; +∞[
- wrong: ]{-a} ; {a}[
- wrong: [0 ; {a}]
- hint: $(u/v)' = (u'v - uv')/v^2$. Le dénominateur est positif.
- solution: On dérive le quotient, puis on réduit le numérateur :
- solution: $f'(x) = ({k}(x^2 + {c}) - {k}x × 2x)/(x^2 + {c})^2 = ({k*c} - {k}x^2)/(x^2 + {c})^2$
- solution: Le dénominateur est un carré, positif : $f'(x)$ a le signe de ${k*c} - {k}x^2$.
- solution: ${k*c} - {k}x^2 ≥ 0$
- solution: $x^2 ≤ {c}$
- solution: $S = [{-a} ; {a}]$
