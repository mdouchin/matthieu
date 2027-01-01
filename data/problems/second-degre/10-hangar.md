---
id: sd-pro-10
level: defis
skill: sd-pro
sheet: variations
draw: a = 4 | 6 | 8 ; n = 1..3 ; d = 1 | 2
where: n*a ≤ 12 ; d < a/2
let: m = a/2 ; h = n*a ; k = n*a^2/4 ; v = n*(m^2 - d^2) ; u = 3*a/10
figure: plan: {a} {h} | shape: 0,0 {a},{h} 0,{h} | zone: 0,{h} {u},{h} {u},{n*u} 0,{n*u} | label: 0,{h} sw A | label: {a},{h} se B | label: 0,0 n C | label: {u},{h} s M | label: {u},{n*u} ne N | label: 0,{n*u} w P | label: {u/2},{h} n x
---

# Le local sous le toit

Sous le toit en pente d’un hangar, le mur AC mesure ${h}$ m de haut et le sol AB mesure ${a}$ m de long. On veut y construire un local de façade rectangulaire AMNP, le plus grand possible. On pose $AM = x$. On cherche pour quelle valeur de $x$ l’aire de la façade est la plus grande.

## Question

- question: Le point M est entre A et B. Exprimez la longueur BM en fonction de $x$, en mètres.
- expect: choice
- answer: ${a} - x$
- wrong: $x$
- wrong: ${a} + x$
- wrong: ${a} - 2x$
- solution: AB mesure ${a}$ m, et AM mesure $x$ :
- solution: $BM = AB - AM = {a} - x$

## Question

- question: Les droites (MN) et (AC) sont parallèles. Dans le triangle ABC, le théorème de Thalès donne $(MN)/(AC) = (BM)/(BA)$. Exprimez la hauteur MN en fonction de $x$, en mètres.
- expect: choice
- answer: ${n}({a} - x)$
- wrong: ${n}x$
- wrong: ${h} - x$
- wrong: $({a} - x)/{n + 1}$
- hint: Remplacez $AC$, $BM$ et $BA$ par leurs valeurs.
- solution: $(MN)/(AC) = (BM)/(BA)$
- solution: $MN/{h} = ({a} - x)/{a}$
- solution: On multiplie par ${h}$ : $MN = {h}/{a} × ({a} - x)$, donc $MN = {n}({a} - x)$.

## Question

- question: L’aire de la façade est $f(x) = AM × MN$. Donnez la forme développée de $f(x)$, en m².
- expect: expanded
- answer: -{n}x^2 + {n*a}x
- wrong: {n}x^2 + {n*a}x
- wrong: -{n}x^2 + {a}x
- wrong: -{n}x + {n*a}
- solution: On multiplie la longueur par la hauteur, puis on développe :
- solution: $f(x) = x × {n}({a} - x) = {n*a}x - {n}x^2 = -{n}x^2 + {n*a}x$

## Question

- question: Calculez $α$, la valeur de $x$ où $f$ change de sens de variation.
- expect: number
- answer: {m}
- wrong: {2*m}
- wrong: {-m}
- wrong: {m/2}
- hint: $α = -b/(2a)$.
- solution: $α = -b/(2a) = -{n*a}/(2 × (-{n})) = {m}$

## Question

- question: Dressez le tableau de variations de $f$ sur $[0 ; {a}]$.
- expect: table
- answer: table: 0 ; {m} ; {a} | 0 ↗ {k} ↘ 0
- wrong: table: 0 ; {m} ; {a} | 0 ↘ {-k} ↗ 0
- wrong: table: 0 ; {m} ; {a} | 0 ↗ {m} ↘ 0
- wrong: table: 0 ; {a} | 0 ↗ {k}
- hint: Le signe du coefficient de $x^2$ donne le sens des flèches. Calculez ensuite les images de 0, de $α$ et de ${a}$.
- solution: Le coefficient de $x^2$ est $-{n}$, négatif : $f$ est croissante, puis décroissante.
- solution: $α = {m}$ est bien dans l’intervalle $[0 ; {a}]$. On calcule les trois images :
- solution: $f(0) = 0$
- solution: $f({m}) = -{n} × {m}^2 + {n*a} × {m} = -{n*m^2} + {n*a*m} = {k}$
- solution: $f({a}) = -{n} × {a}^2 + {n*a} × {a} = -{n*a^2} + {n*a^2} = 0$
- solution: table: 0 ; {m} ; {a} | 0 ↗ {k} ↘ 0

## Question

- question: Quelle est l’aire maximale de la façade, en m² ?
- expect: number
- answer: {k}
- wrong: {2*k}
- wrong: {k/2}
- wrong: {k + a}
- solution: On lit le maximum dans le tableau de variations : $f({m}) = {k}$. M est alors au milieu du sol.
- solution: La façade a une aire d’au plus ${k}$ m². C’est la moitié de celle du triangle ABC.

## Question

- question: Pour quelles valeurs de $x$ l’aire de la façade est-elle supérieure ou égale à ${v}$ m² ?
- expect: interval
- answer: [{m-d} ; {m+d}]
- wrong: ]{m-d} ; {m+d}[
- wrong: [{m} ; {m+d}]
- wrong: [0 ; {m-d}] ∪ [{m+d} ; {a}]
- hint: Résolvez $f(x) ≥ {v}$, en ramenant tout dans le même membre.
- solution: On ramène tout dans le même membre :
- solution: $-{n}x^2 + {n*a}x ≥ {v}$
- solution: $-{n}x^2 + {n*a}x - {v} ≥ 0$
- solution: On calcule le discriminant :
- solution: $Δ = b^2 - 4ac = {n*a}^2 - 4 × (-{n}) × (-{v}) = {n^2*a^2} - {4*n*v} = {4*n^2*d^2}$
- solution: $√Δ = √{4*n^2*d^2} = {2*n*d}$
- solution: $x_1 = (-b + √Δ)/(2a) = (-{n*a} + {2*n*d})/(-{2*n}) = {m-d}$
- solution: $x_2 = (-b - √Δ)/(2a) = (-{n*a} - {2*n*d})/(-{2*n}) = {m+d}$
- solution: Le coefficient de $x^2$ est négatif : le trinôme est positif entre les racines. L’inégalité est large : on garde les racines.
- solution: $S = [{m-d} ; {m+d}]$
