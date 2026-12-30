---
skill: sd-var
sheet: variations
---

# Variations et extremums

## sd-var-01

- level: bases
- draw: a = 1..4 ; t = -1 | 1 ; m = -6..6 ; k = -8..8
- where: m ≠ 0 ; k ≠ 0 ; m ≠ k
- question: Soit $f(x) = {t*a}(x - {m})^2 + {k}$. Que peut-on dire de $f$ ?
- expect: choice
- answer: {if: t > 0 | elle a un minimum égal à ${k}$ | elle a un maximum égal à ${k}$}
- wrong: {if: t > 0 | elle a un maximum égal à ${k}$ | elle a un minimum égal à ${k}$}
- wrong: elle a un minimum égal à ${m}$
- wrong: elle a un maximum égal à ${m}$
- solution: Un carré est positif ou nul, et ${t*a}$ est {if: t > 0 | positif : $f(x) ≥ {k}$ | négatif : $f(x) ≤ {k}$}, avec égalité pour $x = {m}$.

## sd-var-02

- level: bases
- draw: a = 1 | 2 | 3 | -1 | -2 ; m = -5..5 ; c = -9..9
- where: m ≠ 0 ; c ≠ 0 ; c ≠ m ; c ≠ -m
- let: b = -2*a*m
- question: Quelle est l’abscisse du sommet de la parabole d’équation $y = {a}x^2 + {b}x + {c}$ ?
- expect: number
- answer: {m}
- wrong: {-m}
- wrong: {2*m}
- wrong: {c}
- hint: $α = -b/(2a)$.
- solution: $α = -b/(2a) = -({b})/(2 × ({a})) = {m}$.

## sd-var-03

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 ; m = -4..4 ; k = -9..9
- where: m ≠ 0 ; k ≠ 0 ; m ≠ k ; a * m^2 + k ≠ 0
- let: b = -2*a*m ; c = a*m^2 + k
- question: Quel est le {if: a > 0 | minimum | maximum} de $f(x) = {a}x^2 + {b}x + {c}$ ?
- expect: number
- answer: {k}
- wrong: {m}
- wrong: {c}
- wrong: {-k}
- hint: Calculez $α = -b/(2a)$, puis $f(α)$.
- solution: $α = -({b})/(2 × ({a})) = {m}$, et $f({m}) = {a} × ({m})^2 + ({b}) × ({m}) + ({c}) = {k}$.

## sd-var-04

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 | -3 ; m = -5..5 ; c = -9..9 ; n = 0 | 1
- where: m ≠ 0 ; c ≠ 0
- let: b = -2*a*m ; v = a*(2*n-1)
- question: Soit $f(x) = {a}x^2 + {b}x + {c}$. Quel est son sens de variation sur ${if: n = 0 | ]-∞ ; {m}] | [{m} ; +∞[}$ ?
- expect: choice
- answer: {if: v > 0 | croissante | décroissante}
- wrong: {if: v > 0 | décroissante | croissante}
- wrong: constante
- wrong: décroissante puis croissante, ou l’inverse
- hint: Le changement de sens a lieu en $α = -b/(2a)$. Regardez le signe de $a$.
- solution: $α = {m}$ et $a = {a}$ est {if: a > 0 | positif : $f$ est décroissante avant ${m}$, puis croissante | négatif : $f$ est croissante avant ${m}$, puis décroissante}.

## sd-var-05

- level: methodes
- draw: a = 2 | 3 | -2 | -3 ; m = -4..4 ; k = -9..9 ; p = 1..3 ; d = 1..3
- where: m ≠ 0 ; k ≠ 0
- let: u = m + p ; v = m + p + d
- question: Soit $f(x) = {a}(x - {m})^2 + {k}$. Sans calculer les images, comparez $f({u})$ et $f({v})$.
- expect: choice
- answer: ${if: a > 0 | f({u}) < f({v}) | f({u}) > f({v})}$
- wrong: ${if: a > 0 | f({u}) > f({v}) | f({u}) < f({v})}$
- wrong: $f({u}) = f({v})$
- wrong: on ne peut pas savoir
- hint: Les deux nombres sont du même côté de ${m}$.
- solution: Sur $[{m} ; +∞[$, $f$ est {if: a > 0 | croissante | décroissante}. Comme ${m} ≤ {u} < {v}$, on a ${if: a > 0 | f({u}) < f({v}) | f({u}) > f({v})}$.

## sd-var-06

- level: defis
- draw: n = 5..15
- let: L = 4*n
- question: On plie un fil de ${L}$ cm pour former un rectangle. Quelle est l’aire maximale de ce rectangle, en cm² ?
- expect: number
- answer: {n^2}
- wrong: {L}
- wrong: {4*n^2}
- wrong: {n^2 - 1}
- hint: Si un côté mesure $x$, l’autre mesure ${2*n} - x$.
- solution: L’aire est $A(x) = x({2*n} - x) = -x^2 + {2*n}x$. Son maximum est atteint en $α = {n}$, et vaut $A({n}) = {n} × {n} = {n^2}$. Le rectangle est alors un carré.

## sd-var-07

- level: defis
- draw: m = 3..9 ; d = 1..5
- where: d < m
- let: k = d^2 ; c = d^2 - m^2
- question: Une entreprise vend $x$ centaines d’objets. Son bénéfice, en milliers d’euros, est $B(x) = -x^2 + {2*m}x - {m^2 - k}$. Quel est le bénéfice maximal, en milliers d’euros ?
- expect: number
- answer: {k}
- wrong: {m}
- wrong: {m^2 - k}
- wrong: {k + m}
- hint: Cherchez d’abord le nombre de centaines d’objets qui donne ce maximum.
- solution: $α = -({2*m})/(2 × (-1)) = {m}$ et $B({m}) = -{m^2} + {2*m^2} - {m^2 - k} = {k}$. Le maximum est atteint pour ${m}$ centaines d’objets.

## sd-var-08

- level: defis
- draw: a = 1 | 2 | 3 | -1 | -2 ; m = -4..4 ; k = -8..8
- where: m ≠ 0 ; k ≠ 0
- let: b = -2*a*m ; c = a*m^2 + k
- question: Soit $f(x) = {a}x^2 + {b}x + {c}$. Pour quelles valeurs du réel $k$ l’équation $f(x) = k$ a-t-elle *deux* solutions ?
- expect: interval
- answer: {if: a > 0 | ]{k} ; +∞[ | ]-∞ ; {k}[}
- wrong: {if: a > 0 | ]-∞ ; {k}[ | ]{k} ; +∞[}
- wrong: {if: a > 0 | [{k} ; +∞[ | ]-∞ ; {k}]}
- wrong: ℝ
- hint: Imaginez une droite horizontale qui monte ou descend.
- solution: Le {if: a > 0 | minimum | maximum} de $f$ est $f({m}) = {k}$. Une droite horizontale coupe la parabole en deux points si elle est strictement {if: a > 0 | au-dessus | en dessous} du sommet.

## sd-var-09

- level: bases
- draw: a = 1..5 ; t = -1 | 1 ; b = -6..6 ; c = -9..9
- where: b ≠ 0 ; c ≠ 0
- question: Dans quel sens est tournée la parabole d’équation $y = {t*a}x^2 + {b}x + {c}$, et qu’indique son sommet ?
- expect: choice
- answer: {if: t > 0 | vers le haut : un minimum | vers le bas : un maximum}
- wrong: {if: t > 0 | vers le bas : un maximum | vers le haut : un minimum}
- wrong: {if: t > 0 | vers le haut : un maximum | vers le bas : un minimum}
- wrong: cela dépend de $c$
- solution: Seul le signe de $a = {t*a}$ compte. {if: t > 0 | Il est positif : la parabole est tournée vers le haut, et le sommet est le point le plus bas. | Il est négatif : la parabole est tournée vers le bas, et le sommet est le point le plus haut.}
