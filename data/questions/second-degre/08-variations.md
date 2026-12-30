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
- solution: Pour tout réel $x$, un carré est positif ou nul :
- solution: $(x - {m})^2 ≥ 0$
- solution: On multiplie par ${t*a}$, qui est {if: t > 0 | positif : le sens ne change pas | négatif : le sens change}.
- solution: ${t*a}(x - {m})^2 {if: t > 0 | ≥ | ≤} 0$
- solution: On ajoute ${k}$ :
- solution: $f(x) {if: t > 0 | ≥ | ≤} {k}$
- solution: De plus, $f({m}) = {k}$ : la valeur ${k}$ est atteinte, c’est un {if: t > 0 | minimum | maximum}.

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
- solution: On repère $a = {a}$ et $b = {b}$, puis on applique la formule :
- solution: $α = -b/(2a) = -({b})/(2 × ({a})) = {-b}/{2*a} = {m}$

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
- solution: $a = {a}$ est {if: a > 0 | positif : $f$ a un minimum | négatif : $f$ a un maximum}, atteint en $α$ :
- solution: $α = -b/(2a) = -({b})/(2 × ({a})) = {-b}/{2*a} = {m}$
- solution: On calcule son image :
- solution: $f({m}) = {a} × ({m})^2 + ({b}) × ({m}) + ({c}) = {a*m^2} + ({b*m}) + ({c}) = {k}$
- solution: Le {if: a > 0 | minimum | maximum} de $f$ est ${k}$.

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
- solution: $f$ change de sens de variation en $α$ :
- solution: $α = -b/(2a) = -({b})/(2 × ({a})) = {-b}/{2*a} = {m}$
- solution: $a = {a}$ est {if: a > 0 | positif : $f$ est décroissante avant ${m}$, puis croissante après | négatif : $f$ est croissante avant ${m}$, puis décroissante après}.
- solution: Sur ${if: n = 0 | ]-∞ ; {m}] | [{m} ; +∞[}$, $f$ est donc {if: v > 0 | croissante | décroissante}.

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
- solution: La forme canonique donne $α = {m}$, et $a = {a}$ est {if: a > 0 | positif | négatif}.
- solution: $f$ est donc {if: a > 0 | croissante | décroissante} sur $[{m} ; +∞[$.
- solution: On range les nombres : ${m} ≤ {u} < {v}$.
- solution: Une fonction {if: a > 0 | croissante garde l’ordre | décroissante change l’ordre} :
- solution: ${if: a > 0 | f({u}) < f({v}) | f({u}) > f({v})}$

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
- solution: On note $x$ un côté, en centimètres. Le demi-périmètre est ${2*n}$, donc l’autre côté mesure ${2*n} - x$.
- solution: $A(x) = x({2*n} - x) = -x^2 + {2*n}x$
- solution: $a = -1$ est négatif : $A$ a un maximum, atteint en $α$.
- solution: $α = -b/(2a) = -{2*n}/(2 × (-1)) = {n}$
- solution: $A({n}) = {n} × ({2*n} - {n}) = {n} × {n} = {n^2}$
- solution: L’aire maximale est ${n^2}$ cm². Le rectangle est alors un carré.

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
- solution: $a = -1$ est négatif : $B$ a un maximum, atteint en $α$.
- solution: $α = -b/(2a) = -{2*m}/(2 × (-1)) = {m}$
- solution: On calcule son image :
- solution: $B({m}) = -{m}^2 + {2*m} × {m} - {m^2 - k} = -{m^2} + {2*m^2} - {m^2 - k} = {k}$
- solution: Le bénéfice maximal est de ${k}$ milliers d’euros, pour ${m}$ centaines d’objets.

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
- solution: On cherche le sommet de la parabole :
- solution: $α = -b/(2a) = -({b})/(2 × ({a})) = {m}$
- solution: $β = f({m}) = {a} × ({m})^2 + ({b}) × ({m}) + ({c}) = {k}$
- solution: $a = {a}$ est {if: a > 0 | positif : ${k}$ est le minimum de $f$ | négatif : ${k}$ est le maximum de $f$}.
- solution: Une droite horizontale coupe la parabole en deux points si elle passe strictement {if: a > 0 | au-dessus | en dessous} du sommet.
- solution: Il faut donc $k {if: a > 0 | > | <} {k}$, c’est-à-dire $k ∈ {if: a > 0 | ]{k} ; +∞[ | ]-∞ ; {k}[}$.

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
- solution: On repère le coefficient de $x^2$ : $a = {t*a}$.
- solution: {if: t > 0 | $a > 0$ : la parabole est tournée vers le haut. | $a < 0$ : la parabole est tournée vers le bas.}
- solution: {if: t > 0 | Le sommet est le point le plus bas : il indique un minimum. | Le sommet est le point le plus haut : il indique un maximum.}

## sd-var-10

- level: methodes
- draw: a = 1 | 2 | 3 | -1 | -2 ; m = -4..4 ; k = -9..9
- where: m ≠ 0 ; k ≠ 0 ; m ≠ k
- let: b = -2*a*m ; c = a*m^2 + k
- question: Dressez le tableau de variations de $f(x) = {a}x^2 + {b}x + {c}$ sur $ℝ$.
- expect: table
- answer: table: -∞ ; {m} ; +∞ | {if: a > 0 | ↘ {k} ↗ | ↗ {k} ↘}
- wrong: table: -∞ ; {m} ; +∞ | {if: a > 0 | ↗ {k} ↘ | ↘ {k} ↗}
- wrong: table: -∞ ; {-m} ; +∞ | {if: a > 0 | ↘ {k} ↗ | ↗ {k} ↘}
- wrong: table: -∞ ; {k} ; +∞ | {if: a > 0 | ↘ {m} ↗ | ↗ {m} ↘}
- hint: Calculez $α = -b/(2a)$ et $f(α)$, puis regardez le signe de $a$.
- solution: $α = -b/(2a) = -({b})/(2 × ({a})) = {m}$
- solution: $f({m}) = {a} × ({m})^2 + ({b}) × ({m}) + ({c}) = {a*m^2} + ({b*m}) + ({c}) = {k}$
- solution: $a = {a}$ est {if: a > 0 | positif : $f$ est décroissante, puis croissante | négatif : $f$ est croissante, puis décroissante}.
- solution: table: -∞ ; {m} ; +∞ | {if: a > 0 | ↘ {k} ↗ | ↗ {k} ↘}

## sd-var-11

- level: methodes
- draw: a = 1 | 2 | -1 | -2 ; m = -2..3 ; k = -9..9 ; d = 1..3 ; e = 1..3
- where: d ≠ e ; m ≠ 0
- let: b = -2*a*m ; c = a*m^2 + k ; p = m - d ; q = m + e ; y = a*d^2 + k ; z = a*e^2 + k
- question: Dressez le tableau de variations de $f(x) = {a}x^2 + {b}x + {c}$ sur $[{p} ; {q}]$.
- expect: table
- answer: table: {p} ; {m} ; {q} | {if: a > 0 | {y} ↘ {k} ↗ {z} | {y} ↗ {k} ↘ {z}}
- wrong: table: {p} ; {m} ; {q} | {if: a > 0 | {z} ↘ {k} ↗ {y} | {z} ↗ {k} ↘ {y}}
- wrong: table: {p} ; {q} | {y} {if: y < z | ↗ | ↘} {z}
- wrong: table: {p} ; {m} ; {q} | {if: a > 0 | {k - a*d^2} ↗ {k} ↘ {k - a*e^2} | {k - a*d^2} ↘ {k} ↗ {k - a*e^2}}
- hint: Calculez $α$, puis les images de ${p}$, de $α$ et de ${q}$.
- solution: $α = -b/(2a) = -({b})/(2 × ({a})) = {m}$
- solution: $a = {a}$ est {if: a > 0 | positif : $f$ est décroissante, puis croissante | négatif : $f$ est croissante, puis décroissante}.
- solution: On calcule les trois images :
- solution: $f({p}) = {a} × ({p})^2 + ({b}) × ({p}) + ({c}) = {a*p^2} + ({b*p}) + ({c}) = {y}$
- solution: $f({m}) = {a} × ({m})^2 + ({b}) × ({m}) + ({c}) = {a*m^2} + ({b*m}) + ({c}) = {k}$
- solution: $f({q}) = {a} × ({q})^2 + ({b}) × ({q}) + ({c}) = {a*q^2} + ({b*q}) + ({c}) = {z}$
- solution: table: {p} ; {m} ; {q} | {if: a > 0 | {y} ↘ {k} ↗ {z} | {y} ↗ {k} ↘ {z}}

## sd-var-12

- level: bases
- draw: t = -1 | 1 ; m = -2..3 ; k = -8..8 ; d = 1..4 ; e = 1..4
- where: d ≠ e ; m ≠ k ; k ≠ 0
- let: p = m - d ; q = m + e ; y = t*d^2 + k ; z = t*e^2 + k
- question: Voici le tableau de variations de $f$. Quel est le *{if: t > 0 | minimum | maximum}* de $f$ sur $[{p} ; {q}]$ ?
- figure: table: {p} ; {m} ; {q} | {if: t > 0 | {y} ↘ {k} ↗ {z} | {y} ↗ {k} ↘ {z}}
- expect: number
- answer: {k}
- wrong: {m}
- wrong: {y}
- wrong: {z}
- hint: Un {if: t > 0 | minimum | maximum} est une valeur de $f(x)$, pas une valeur de $x$.
- solution: $f$ est {if: t > 0 | décroissante, puis croissante : sa plus petite valeur | croissante, puis décroissante : sa plus grande valeur} est là où elle change de sens.
- solution: On lit cette valeur sur la ligne de $f(x)$ : ${k}$.
- solution: Le {if: t > 0 | minimum | maximum} de $f$ est ${k}$. Il est atteint pour $x = {m}$.

## sd-var-13

- level: methodes
- draw: t = -1 | 1 ; m = -2..3 ; k = -8..8 ; d = 2..4 ; e = 2..4 ; v = -9..9
- where: d ≠ e ; v ≠ k ; v ≠ t*d^2 + k ; v ≠ t*e^2 + k ; abs(v - k) < 18
- let: p = m - d ; q = m + e ; y = t*d^2 + k ; z = t*e^2 + k ; n = max(0;sign((v - k)*(y - v))) + max(0;sign((v - k)*(z - v)))
- question: Voici le tableau de variations de $f$. Combien l’équation $f(x) = {v}$ a-t-elle de solutions sur $[{p} ; {q}]$ ?
- figure: table: {p} ; {m} ; {q} | {if: t > 0 | {y} ↘ {k} ↗ {z} | {y} ↗ {k} ↘ {z}}
- expect: choice
- answer: {n}
- wrong: {if: n = 0 | 1 | 0}
- wrong: {if: n = 2 | 1 | 2}
- hint: Pour chaque flèche, regardez si $f(x)$ passe par la valeur ${v}$.
- solution: Sur $[{p} ; {m}]$, $f(x)$ va de ${y}$ à ${k}$ : {if: (v - k)*(y - v) > 0 | elle passe une fois par ${v}$ | elle ne passe pas par ${v}$}.
- solution: Sur $[{m} ; {q}]$, $f(x)$ va de ${k}$ à ${z}$ : {if: (v - k)*(z - v) > 0 | elle passe une fois par ${v}$ | elle ne passe pas par ${v}$}.
- solution: {if: n = 0 | L’équation n’a aucune solution. | {if: n = 1 | L’équation a une seule solution. | L’équation a deux solutions.}}

## sd-var-14

- level: defis
- draw: a = 1 | 2 | -1 | -2 ; m = -4..4 ; k = -9..9 ; d = 1 | 2 ; e = 3 | 4 ; t = -1 | 1
- where: m ≠ 0
- let: b = -2*a*m ; c = a*m^2 + k ; p = min(m + t*d;m + t*e) ; q = max(m + t*d;m + t*e) ; y = a*(p - m)^2 + k ; z = a*(q - m)^2 + k
- question: Dressez le tableau de variations de $f(x) = {a}x^2 + {b}x + {c}$ sur $[{p} ; {q}]$.
- expect: table
- answer: table: {p} ; {q} | {y} {if: y < z | ↗ | ↘} {z}
- wrong: table: {p} ; {q} | {z} {if: y < z | ↘ | ↗} {y}
- wrong: table: {p} ; {m} ; {q} | {if: a > 0 | {y} ↘ {k} ↗ {z} | {y} ↗ {k} ↘ {z}}
- hint: Regardez si $α$ est dans l’intervalle.
- solution: $α = -b/(2a) = -({b})/(2 × ({a})) = {m}$
- solution: ${m}$ n’est pas dans l’intervalle $[{p} ; {q}]$ : $f$ n’y change pas de sens.
- solution: $a = {a}$ est {if: a > 0 | positif : $f$ est décroissante, puis croissante | négatif : $f$ est croissante, puis décroissante}.
- solution: L’intervalle est {if: t > 0 | après | avant} $α$ : $f$ y est {if: y < z | croissante | décroissante}.
- solution: On calcule les deux images :
- solution: $f({p}) = {a} × ({p})^2 + ({b}) × ({p}) + ({c}) = {a*p^2} + ({b*p}) + ({c}) = {y}$
- solution: $f({q}) = {a} × ({q})^2 + ({b}) × ({q}) + ({c}) = {a*q^2} + ({b*q}) + ({c}) = {z}$
- solution: table: {p} ; {q} | {y} {if: y < z | ↗ | ↘} {z}
