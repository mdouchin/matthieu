---
skill: au-cro
method: Si $a/b = c/d$, alors $a × d = b × c$. Pour trouver le nombre qui manque, on multiplie les deux nombres en diagonale, puis on divise par le troisième.
---

# Produit en croix, proportionnalité

## au-cro-01

- draw: a = 2..9 ; b = 2..9 ; k = 2..6
- where: a ≠ b
- question: Trouvez $x$ tel que ${a}/{b} = x/{b*k}$.
- expect: number
- answer: {a*k}
- wrong: {a + b*k - b}
- wrong: {a*b*k}
- wrong: {k}
- solution: On écrit le produit en croix :
- solution: ${b} × x = {a} × {b*k}$
- solution: $x = ({a} × {b*k})/{b} = {a*k}$

## au-cro-02

- draw: n = 2..6 ; m = 3..9 ; p = 2..9
- where: m ≠ n
- question: {n} cahiers identiques coûtent {p*n} €. Combien coûtent {m} cahiers, en euros ?
- expect: number
- answer: {p*m}
- wrong: {p*n + m - n}
- wrong: {p*n*m}
- wrong: {p}
- solution: Le prix est proportionnel au nombre de cahiers :
- solution: $({p*n} × {m})/{n} = {p*m}$
- solution: Les {m} cahiers coûtent {p*m} €.

## au-cro-03

- draw: f = 3..9 ; p = 2..5
- question: Un taxi demande {f} € au départ, puis {p} € par kilomètre. Le prix est-il proportionnel à la distance ?
- expect: choice
- answer: Non
- wrong: Oui
- solution: Pour 1 km, on paie ${f} + {p} = {f + p}$ euros.
- solution: Pour 2 km, on paie ${f} + 2 × {p} = {f + 2*p}$ euros, et non le double.
- solution: Le prix n’est pas proportionnel à la distance, à cause du prix de départ.

## au-cro-04

- draw: v = 40 | 60 | 80 | 100
- question: Une voiture roule à {v} km/h pendant 1 h 30 min. Quelle distance parcourt-elle, en km ?
- expect: number
- answer: {3*v/2}
- wrong: {13*v/10}
- wrong: {2*v}
- wrong: {v/2}
- solution: 30 min, c’est une demi-heure : 1 h 30 min s’écrit 1,5 h, et non 1,3 h.
- solution: ${v} × 1,5 = {3*v/2}$
- solution: La voiture parcourt {3*v/2} km.
