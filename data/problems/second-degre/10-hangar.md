---
id: sd-pro-10
level: defis
skill: sd-pro
sheet: variations
draw: a = 4 | 6 | 8 ; n = 1..3 ; d = 1 | 2
where: n*a ≤ 12 ; d < a/2
let: m = a/2 ; h = n*a ; k = n*a^2/4 ; v = n*(m^2 - d^2) ; u = 3*a/10
figure: plan: {a} {h} | shape: 0,0 {a},{h} 0,{h} | zone: 0,{h} {u},{h} {u},{n*u} 0,{n*u} | label: 0,{h} sw A | label: {a},{h} se B | label: 0,0 n C | label: {u},{h} s M | label: {u},{n*u} ne N | label: 0,{n*u} w P | label: {u/2},{h} s x
---

# Le local sous le toit

Sous le toit en pente d’un hangar, le mur AC mesure ${h}$ m de haut et le sol AB mesure ${a}$ m de long. On veut y construire un local de façade rectangulaire AMNP, le plus grand possible. On pose $AM = x$. On étudie d’abord la fonction $f$ définie sur $[0 ; {a}]$ par $f(x) = -{n}x^2 + {n*a}x$.

## Question

- question: *Étude de la fonction.* Dressez le tableau de variations de $f$ sur $[0 ; {a}]$.
- expect: table
- answer: table: 0 ; {m} ; {a} | 0 ↗ {k} ↘ 0
- wrong: table: 0 ; {m} ; {a} | 0 ↘ {-k} ↗ 0
- wrong: table: 0 ; {m} ; {a} | 0 ↗ {m} ↘ 0
- wrong: table: 0 ; {a} | 0 ↗ {k}
- hint: Calculez $α = -b/(2a)$, puis les images de 0, de $α$ et de ${a}$.
- solution: Le coefficient de $x^2$ est $-{n}$, négatif : $f$ est croissante, puis décroissante. Elle change de sens en $α$ :
- solution: $α = -b/(2a) = -{n*a}/(2 × (-{n})) = {m}$
- solution: ${m}$ est bien dans l’intervalle $[0 ; {a}]$. On calcule les trois images :
- solution: $f(0) = 0$
- solution: $f({m}) = -{n} × {m}^2 + {n*a} × {m} = -{n*m^2} + {n*a*m} = {k}$
- solution: $f({a}) = -{n} × {a}^2 + {n*a} × {a} = -{n*a^2} + {n*a^2} = 0$
- solution: table: 0 ; {m} ; {a} | 0 ↗ {k} ↘ 0

## Question

- question: *Le local.* Exprimez la hauteur MN en fonction de $x$, en mètres.
- expect: choice
- answer: ${n}({a} - x)$
- wrong: ${n}x$
- wrong: ${h} - x$
- wrong: $({a} - x)/{n + 1}$
- hint: Utilisez le théorème de Thalès dans le triangle ABC, à partir du point B.
- solution: MN et AC sont perpendiculaires au sol, donc parallèles. D’après le théorème de Thalès :
- solution: $MN/AC = BM/BA$
- solution: $MN/{h} = ({a} - x)/{a}$
- solution: On multiplie par ${h}$ : $MN = {h}/{a} × ({a} - x)$, donc $MN = {n}({a} - x)$.

## Question

- question: Montrez que l’aire de la façade AMNP est égale à $f(x)$. Pour quelle valeur de $x$ est-elle maximale ?
- expect: number
- answer: {m}
- wrong: {a}
- wrong: {m/2}
- wrong: {m + 1}
- solution: On multiplie la longueur par la hauteur :
- solution: $x × {n}({a} - x) = {n*a}x - {n}x^2 = -{n}x^2 + {n*a}x$
- solution: C’est bien $f(x)$. D’après le tableau de variations, $f$ est maximale en ${m}$.
- solution: L’aire est maximale pour $x = {m}$ m : M est au milieu du sol.

## Question

- question: Quelle est cette aire maximale, en m² ?
- expect: number
- answer: {k}
- wrong: {2*k}
- wrong: {k/2}
- wrong: {k + a}
- solution: On lit le maximum dans le tableau de variations : $f({m}) = {k}$.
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
