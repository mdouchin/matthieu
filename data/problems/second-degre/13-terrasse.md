---
id: sd-pro-13
level: bases
skill: sd-pro
sheet: produit-nul
draw: k = 2..5 ; c = 4..9
where: c ≠ k ; c ≠ 2*k
let: m = c + k
figure: 'plan: 10 10 | zone: 0,0 7,0 7,7 0,7 | shape: 0,0 10,0 10,10 0,10 | label: 7/2,0 n x | label: 17/2,0 n {k} | label: 0,7/2 w x | label: 0,17/2 w {k}'
---

# La terrasse agrandie

Une terrasse carrée a un côté de $x$ mètres. On l’agrandit de {k} m dans les deux directions : elle reste carrée. On veut que la nouvelle aire soit de {m^2} m².

## Question

- question: Exprimez la nouvelle aire sous forme développée.
- expect: expanded
- answer: x^2 + {2*k}x + {k^2}
- wrong: x^2 + {k^2}
- wrong: x^2 + {k}x + {k^2}
- wrong: x^2 + {2*k}x + {2*k}
- hint: Le nouveau côté mesure $x + {k}$.
- solution: Le nouveau côté est $x + {k}$, donc l’aire est $(x + {k})^2$.
- solution: On utilise $(a + b)^2 = a^2 + 2ab + b^2$, avec $a = x$ et $b = {k}$ :
- solution: $(x + {k})^2 = x^2 + 2 × x × {k} + {k}^2 = x^2 + {2*k}x + {k^2}$

## Question

- question: De combien l’aire a-t-elle augmenté ?
- expect: expanded
- answer: {2*k}x + {k^2}
- wrong: {k^2}
- wrong: {k}x + {k^2}
- wrong: {2*k}x
- hint: Retirez l’ancienne aire à la nouvelle.
- solution: $x^2 + {2*k}x + {k^2} - x^2 = {2*k}x + {k^2}$
- solution: Sur la figure, ce sont deux rectangles d’aire ${k}x$ et un petit carré d’aire ${k^2}$.

## Question

- question: Pour trouver $x$, on repart de la nouvelle aire, $(x + {k})^2$. On veut qu’elle soit égale à ${m^2}$, donc $(x + {k})^2 - {m^2} = 0$. Factorisez $(x + {k})^2 - {m^2}$.
- expect: factored
- answer: (x - {c})(x + {m+k})
- wrong: (x + {c})(x - {m+k})
- wrong: (x - {c})^2
- wrong: (x - {m})(x + {m})
- hint: C’est $a^2 - b^2$, avec $a = x + {k}$ et $b = {m}$.
- solution: On utilise $a^2 - b^2 = (a - b)(a + b)$, avec $a = x + {k}$ et $b = {m}$ :
- solution: $(x + {k})^2 - {m}^2 = (x + {k} - {m})(x + {k} + {m}) = (x - {c})(x + {m+k})$

## Question

- question: Résolvez $(x - {c})(x + {m+k}) = 0$.
- expect: set
- answer: {-(m+k)} ; {c}
- wrong: {-c} ; {m+k}
- wrong: {c}
- wrong: {c} ; {m+k}
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: $x - {c} = 0$ ou $x + {m+k} = 0$
- solution: $x = {c}$ ou $x = {-(m+k)}$

## Question

- question: Combien mesurait le côté de la terrasse au départ, en mètres ?
- expect: number
- answer: {c}
- wrong: {m}
- wrong: {m+k}
- wrong: {c+1}
- solution: Une longueur est positive : on ne garde que ${c}$.
- solution: Vérification : $({c} + {k})^2 = {m}^2 = {m^2}$.
