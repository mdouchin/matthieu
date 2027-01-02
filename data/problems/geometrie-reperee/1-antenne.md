---
id: gr-prb-1
level: bases
skill: gr-prb
sheet: gr-cercle
draw: a = 2..9 ; b = 3 | 4 | 6 | 8 ; h = 3 | 4 | 6 | 8 ; r = 5 | 10 ; p = 1..6 ; q = -4..4
where: b^2 + h^2 = r^2 ; a ≠ h ; a ≠ b ; q ≠ 0 ; p^2 + q^2 ≠ r^2 ; b + q ≠ 0 ; p^2 + q^2 > r^2/2 ; p^2 + q^2 < 2*r^2
---

# Une antenne-relais

Dans un repère orthonormé où l’unité est le kilomètre, une antenne est au point $Ω({a} ; {b})$. Elle couvre tous les points à moins de {r} km. Une route droite suit l’axe des abscisses.

## Question

- question: Donnez une équation du cercle qui limite la zone couverte.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {r^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {r}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {r^2}
- wrong: (x - {b})^2 + (y - {a})^2 = {r^2}
- hint: $(x - a)^2 + (y - b)^2 = r^2$.
- solution: Le centre est $Ω({a} ; {b})$, et le rayon est ${r}$.
- solution: $(x - {a})^2 + (y - {b})^2 = {r^2}$

## Question

- question: Un village est au point $V({a + p} ; {b + q})$. Est-il couvert ?
- expect: choice
- answer: {if: p^2 + q^2 < r^2 | oui, car $ΩV^2 = {p^2 + q^2}$ est plus petit que ${r^2}$ | non, car $ΩV^2 = {p^2 + q^2}$ est plus grand que ${r^2}$}
- wrong: {if: p^2 + q^2 < r^2 | non, car $ΩV^2 = {p^2 + q^2}$ est plus grand que ${r}$ | oui, car $ΩV = {p + abs(q)}$}
- hint: Calculez $ΩV^2$, et comparez avec $r^2$.
- solution: $vec(ΩV)({p} ; {q})$, donc $ΩV^2 = {p^2} + {q^2} = {p^2 + q^2}$.
- solution: On compare avec $r^2 = {r^2}$ : le village {if: p^2 + q^2 < r^2 | est dans le cercle, il est couvert | est hors du cercle, il n’est pas couvert}.

## Question

- question: Sur la route, $y = 0$. Entre quelles abscisses la zone commence-t-elle et finit-elle ? Donnez les deux valeurs de $x$.
- expect: set
- answer: {a - h} ; {a + h}
- wrong: {a - r} ; {a + r}
- wrong: {-h} ; {h}
- wrong: {a + h}
- hint: Remplacez $y$ par 0 dans l’équation du cercle.
- solution: $(x - {a})^2 + {b^2} = {r^2}$
- solution: $(x - {a})^2 = {h^2}$
- solution: $x - {a} = {-h}$ ou $x - {a} = {h}$
- solution: $x = {a - h}$ ou $x = {a + h}$

## Question

- question: Sur quelle longueur la route est-elle couverte, en kilomètres ?
- expect: number
- answer: {2*h}
- wrong: {2*a}
- wrong: {h}
- wrong: {2*r}
- hint: C’est la distance entre les deux points trouvés.
- solution: ${a + h} - ({a - h}) = {2*h}$ : la route est couverte sur ${2*h}$ km.
