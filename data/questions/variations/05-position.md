---
skill: va-pos
sheet: position
---

# Position de deux courbes

## va-pos-01

- level: bases
- draw: p = -5..2 ; d = 2..5 ; t = -1 | 1
- let: q = p + d
- question: Sur $]{p} ; {q}[$, on a trouvé ${if: t > 0 | f(x) - g(x) > 0 | f(x) - g(x) < 0}$. Que peut-on dire des deux courbes sur cet intervalle ?
- expect: choice
- answer: {if: t > 0 | La courbe de $f$ est au-dessus de celle de $g$. | La courbe de $f$ est en dessous de celle de $g$.}
- wrong: {if: t > 0 | La courbe de $f$ est en dessous de celle de $g$. | La courbe de $f$ est au-dessus de celle de $g$.}
- wrong: Les deux courbes se coupent.
- wrong: {if: t > 0 | $f$ est croissante. | $f$ est décroissante.}
- solution: ${if: t > 0 | f(x) - g(x) > 0 | f(x) - g(x) < 0}$ équivaut à ${if: t > 0 | f(x) > g(x) | f(x) < g(x)}$.
- solution: Pour chaque $x$, le point de la courbe de $f$ est {if: t > 0 | plus haut | plus bas}.
- solution: La courbe de $f$ est donc {if: t > 0 | au-dessus | en dessous} de celle de $g$.

## va-pos-02

- level: methodes
- draw: r = -5..3 ; d = 2..6 ; m = -4..4 ; p = -5..5
- where: r ≠ 0 ; r + d ≠ 0 ; m ≠ 0 ; p ≠ 0 ; m - 2*r - d ≠ 0 ; r*(r+d) + p ≠ 0
- let: s = r + d ; b = m - r - s ; c = r*s + p
- question: Soit $f(x) = x^2 + {b}x + {c}$ et $g(x) = {m}x + {p}$. Pour quelles valeurs de $x$ la courbe de $f$ est-elle *strictement au-dessus* de celle de $g$ ?
- expect: interval
- answer: ]-∞ ; {r}[ ∪ ]{s} ; +∞[
- wrong: ]{r} ; {s}[
- wrong: ]-∞ ; {r}] ∪ [{s} ; +∞[
- wrong: ]-∞ ; {-s}[ ∪ ]{-r} ; +∞[
- hint: Étudiez le signe de $f(x) - g(x)$.
- solution: On étudie le signe de la différence :
- solution: $x^2 + {b}x + {c} - ({m}x + {p}) = x^2 + {b - m}x + {c - p} = (x - {r})(x - {s})$
- solution: Les racines sont ${r}$ et ${s}$. Le coefficient de $x^2$ est positif : la différence est positive à l’extérieur.
- solution: $S = ]-∞ ; {r}[ ∪ ]{s} ; +∞[$

## va-pos-03

- level: methodes
- draw: k = 1 | 2 | 3 | -1 | -2 ; a = -4..4
- where: a ≠ 0
- let: m = 2*k*a ; p = -k*a^2
- question: La tangente à la courbe de $f(x) = {k}x^2$ au point d’abscisse ${a}$ a pour équation $y = {m}x + {p}$. Où est la courbe par rapport à cette tangente ?
- expect: choice
- answer: {if: k > 0 | toujours au-dessus | toujours en dessous}
- wrong: {if: k > 0 | toujours en dessous | toujours au-dessus}
- wrong: au-dessus avant ${a}$, en dessous après
- wrong: en dessous avant ${a}$, au-dessus après
- hint: Factorisez ${k}x^2 - ({m}x + {p})$ : on reconnaît un carré.
- solution: On étudie la différence :
- solution: ${k}x^2 - ({m}x + {p}) = {k}x^2 - {m}x + {-p} = {k}(x - {a})^2$
- solution: Un carré est positif ou nul, et ${k}$ est {if: k > 0 | positif : la différence est positive ou nulle | négatif : la différence est négative ou nulle}.
- solution: La courbe est toujours {if: k > 0 | au-dessus | en dessous} de sa tangente. Elle la touche en ${a}$.

## va-pos-04

- level: defis
- draw: a = 1..7
- question: Soit $f(x) = x^3$ et $g(x) = {a}x^2$. Pour quelles valeurs de $x$ la courbe de $f$ est-elle *strictement au-dessus* de celle de $g$ ?
- expect: interval
- answer: ]{a} ; +∞[
- wrong: ]0 ; {a}[
- wrong: ]-∞ ; 0[ ∪ ]{a} ; +∞[
- wrong: [{a} ; +∞[
- hint: Mettez $x^2$ en facteur dans $f(x) - g(x)$.
- solution: On factorise la différence :
- solution: $x^3 - {a}x^2 = x^2(x - {a})$
- solution: $x^2$ est positif ou nul : la différence a le signe de $x - {a}$, et s’annule en 0.
- solution: Elle est strictement positive pour $x > {a}$ seulement.
- solution: $S = ]{a} ; +∞[$

## va-pos-05

- level: defis
- draw: a = 1..4
- let: m = 3*a^2 ; p = 2*a^3
- question: La tangente à la courbe de $f(x) = x^3$ au point d’abscisse ${a}$ a pour équation $y = {m}x - {p}$. On admet que $x^3 - {m}x + {p} = (x - {a})^2(x + {2*a})$. Pour quelles valeurs de $x$ la courbe est-elle *strictement en dessous* de cette tangente ?
- expect: interval
- answer: ]-∞ ; {-2*a}[
- wrong: ]-∞ ; {a}[
- wrong: ]{-2*a} ; {a}[
- wrong: ]{-2*a} ; +∞[
- hint: $(x - {a})^2$ est positif ou nul : seul $x + {2*a}$ peut être négatif.
- solution: On étudie le signe de $(x - {a})^2(x + {2*a})$.
- solution: $(x - {a})^2$ est positif ou nul : le produit a le signe de $x + {2*a}$.
- solution: $x + {2*a} < 0$
- solution: $x < {-2*a}$
- solution: $S = ]-∞ ; {-2*a}[$. Au-delà, la courbe est au-dessus, sauf en ${a}$ où elle touche la tangente.

## va-pos-06

- level: bases
- draw: b = -5..5 ; c = -5..5 ; m = -5..5 ; p = -5..5
- where: b ≠ 0 ; c ≠ 0 ; m ≠ 0 ; p ≠ 0 ; b ≠ m ; c ≠ p
- question: Soit $f(x) = x^2 + {b}x + {c}$ et $g(x) = {m}x + {p}$. Pour comparer les deux courbes, donnez la forme développée de $f(x) - g(x)$.
- expect: expanded
- answer: x^2 + {b - m}x + {c - p}
- wrong: x^2 + {b + m}x + {c + p}
- wrong: x^2 + {b - m}x + {c + p}
- wrong: x^2 + {m - b}x + {p - c}
- hint: Mettez $g(x)$ entre parenthèses avant de soustraire.
- solution: On met $g(x)$ entre parenthèses, puis on change ses signes :
- solution: $x^2 + {b}x + {c} - ({m}x + {p}) = x^2 + {b}x + {c} + ({-m})x + ({-p}) = x^2 + {b - m}x + {c - p}$

## va-pos-07

- level: methodes
- draw: a = 1..6
- let: m = a^2
- question: Soit $f(x) = {m}/x$ et $g(x) = x$, pour $x > 0$. Pour quelles valeurs de $x$ la courbe de $f$ est-elle *strictement au-dessus* de celle de $g$ ?
- expect: interval
- answer: ]0 ; {a}[
- wrong: ]{a} ; +∞[
- wrong: ]0 ; {a}]
- wrong: ]0 ; {m + 1}[
- hint: Réduisez ${m}/x - x$ au même dénominateur.
- solution: On réduit la différence au même dénominateur :
- solution: ${m}/x - x = ({m} - x^2)/x$
- solution: $x$ est positif : la différence a le signe de ${m} - x^2$.
- solution: ${m} - x^2 > 0$
- solution: $x^2 < {m}$
- solution: Comme $x > 0$, on obtient $0 < x < {a}$ : $S = ]0 ; {a}[$.

## va-pos-08

- level: defis
- draw: k = -6..6
- where: abs(k) > 1
- question: La droite d’équation $y = {2*k}x + p$ et la parabole d’équation $y = x^2$ n’ont qu’un seul point commun. Que vaut $p$ ?
- expect: number
- answer: {-k^2}
- wrong: {k^2}
- wrong: {k}
- wrong: {-2*k^2}
- hint: Étudiez la différence $x^2 - {2*k}x - p$. Quand s’annule-t-elle une seule fois ?
- solution: Les points communs sont donnés par une différence nulle :
- solution: $x^2 - ({2*k})x - p = 0$
- solution: Il y a une seule solution quand le discriminant est nul :
- solution: $Δ = ({2*k})^2 - 4 × 1 × (-p) = {4*k^2} + 4p$
- solution: ${4*k^2} + 4p = 0$
- solution: $p = {-k^2}$
- solution: La droite est alors la tangente à la parabole au point d’abscisse ${k}$.
