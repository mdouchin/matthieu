---
skill: sd-exp
sheet: parabole
---

# Relier courbe et expression

## sd-exp-01

- level: bases
- draw: a = 1 | -1 ; m = -3..3 ; k = -3..3
- where: m ≠ 0 ; k ≠ 0 ; a * k < 3
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5
- question: Quelle fonction est représentée ?
- expect: choice
- answer: $f(x) = {a}(x - {m})^2 + {k}$
- wrong: $f(x) = {a}(x + {m})^2 + {k}$
- wrong: $f(x) = {-a}(x - {m})^2 + {k}$
- wrong: $f(x) = {a}(x - {m})^2 + {-k}$
- hint: Lisez les coordonnées du sommet.
- solution: On lit le sommet : $({m} ; {k})$. Donc $α = {m}$ et $β = {k}$.
- solution: La forme canonique est $f(x) = a(x - {m})^2 + {k}$.
- solution: La parabole est tournée vers le {if: a > 0 | haut : $a$ est positif | bas : $a$ est négatif}.
- solution: Parmi les réponses proposées, seule convient :
- solution: $f(x) = {a}(x - {m})^2 + {k}$

## sd-exp-02

- level: bases
- draw: a = 1 | -1 ; m = 1 | 2 | -1 | -2 ; k = 1 | 2 | -1 | -2
- question: Quelle courbe représente $f(x) = {a}(x - {m})^2 + {k}$ ?
- expect: choice
- answer: curve: {a}(x - {m})^2 + {k} | x: -4..4 | y: -4..4
- wrong: curve: {a}(x + {m})^2 + {k} | x: -4..4 | y: -4..4
- wrong: curve: {-a}(x - {m})^2 + {k} | x: -4..4 | y: -4..4
- wrong: curve: {a}(x - {m})^2 + {-k} | x: -4..4 | y: -4..4
- hint: Cherchez d’abord le sommet.
- solution: On compare avec $a(x - α)^2 + β$ : $α = {m}$ et $β = {k}$.
- solution: Le sommet est donc $({m} ; {k})$.
- solution: $a = {a}$ est {if: a > 0 | positif : la parabole est tournée vers le haut | négatif : la parabole est tournée vers le bas}.
- solution: Une seule courbe a ce sommet et ce sens.

## sd-exp-03

- level: methodes
- draw: a = 1 | -1 ; m = -2..2 ; d = 1 | 2
- where: m ≠ 0 ; abs(m) ≠ d
- let: k = -a*d^2 ; r = m - d ; s = m + d
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5 | numbers
- question: Cette parabole a pour équation $y = ax^2 + bx + c$ avec $a = {a}$. Donnez la forme factorisée de $f(x)$.
- expect: factored
- answer: {a}(x - {r})(x - {s})
- wrong: {a}(x + {r})(x + {s})
- wrong: {-a}(x - {r})(x - {s})
- wrong: {a}(x - {m})(x - {k})
- hint: Lisez les racines.
- solution: On lit les racines sur l’axe des abscisses : ${r}$ et ${s}$.
- solution: On écrit la forme factorisée, avec $a = {a}$ :
- solution: $f(x) = a(x - x_1)(x - x_2) = {a}(x - {r})(x - {s})$

## sd-exp-04

- level: methodes
- draw: a = 1 | -1 ; r = -3..1 ; w = 2 | 3
- where: r ≠ 0 ; r + w ≠ 0 ; 2*r + w ≠ 0
- let: s = r + w
- question: Quelle courbe représente $f(x) = {a}(x - {r})(x - {s})$ ?
- expect: choice
- answer: curve: {a}(x - {r})(x - {s}) | x: -4..4 | y: -4..4
- wrong: curve: {a}(x + {r})(x + {s}) | x: -4..4 | y: -4..4
- wrong: curve: {-a}(x - {r})(x - {s}) | x: -4..4 | y: -4..4
- wrong: curve: {-a}(x + {r})(x + {s}) | x: -4..4 | y: -4..4
- hint: La courbe coupe l’axe horizontal aux racines.
- solution: On résout $f(x) = 0$ : les racines sont ${r}$ et ${s}$.
- solution: La courbe coupe donc l’axe des abscisses en ${r}$ et en ${s}$.
- solution: $a = {a}$ est {if: a > 0 | positif : la parabole est tournée vers le haut | négatif : la parabole est tournée vers le bas}.
- solution: Une seule courbe a ces racines et ce sens.

## sd-exp-05

- level: defis
- draw: a = 2 | -2 | 1/2 | -1/2 ; m = -2..2 ; k = -2..2
- where: m ≠ 0 ; k ≠ 0
- figure: curve: {a}(x - {m})^2 + {k} | x: -5..5 | y: -5..5 | numbers
- question: Donnez la forme canonique de la fonction représentée.
- expect: canonical
- answer: {a}(x - {m})^2 + {k}
- wrong: {a}(x + {m})^2 + {k}
- wrong: {sign(a)}(x - {m})^2 + {k}
- wrong: {1/a}(x - {m})^2 + {k}
- hint: Lisez le sommet, puis utilisez un autre point de la courbe pour trouver $a$.
- solution: On lit le sommet : $({m} ; {k})$. Donc :
- solution: $f(x) = a(x - {m})^2 + {k}$
- solution: On avance de 2 à partir du sommet : l’ordonnée passe de ${k}$ à ${k+4*a}$.
- solution: $f({m+2}) = a × 2^2 + {k} = 4a + {k}$
- solution: $4a + {k} = {k+4*a}$
- solution: $4a = {4*a}$
- solution: $a = {a}$
- solution: $f(x) = {a}(x - {m})^2 + {k}$

## sd-exp-06

- level: defis
- draw: a = 1 | -1 | 2 | -2 ; r = -4..2 ; w = 2 | 4
- where: abs(a) * w^2 / 4 ≤ 4 ; r + w ≤ 4 ; r ≠ 0 ; r + w ≠ 0
- let: s = r + w ; m = (r+s)/2 ; k = -a*w^2/4
- figure: curve: {a}(x - {r})(x - {s}) | x: -5..5 | y: -5..5 | points: ({r} ; 0) ({s} ; 0) ({m} ; {k}) | numbers
- question: Donnez la forme factorisée de la fonction représentée, avec les trois points marqués.
- expect: factored
- answer: {a}(x - {r})(x - {s})
- wrong: {a}(x + {r})(x + {s})
- wrong: {-a}(x - {r})(x - {s})
- wrong: {3*a}(x - {r})(x - {s})
- hint: Avec les racines, $f(x) = a(x - {r})(x - {s})$. Le sommet donne $a$.
- solution: On lit les racines : ${r}$ et ${s}$. Donc :
- solution: $f(x) = a(x - {r})(x - {s})$
- solution: On lit aussi le sommet : $f({m}) = {k}$.
- solution: $f({m}) = a({m} - ({r}))({m} - ({s})) = a × ({m-r}) × ({m-s}) = {(m-r)*(m-s)}a$
- solution: ${(m-r)*(m-s)}a = {k}$
- solution: $a = {a}$
- solution: $f(x) = {a}(x - {r})(x - {s})$

## sd-exp-07

- level: bases
- draw: m = -6..6 ; a = 2..5 ; b = -4..6
- where: m ≠ 0 ; b ≠ 0
- question: La courbe de $f$ passe par le point $A({a} ; {b})$. On pose $g(x) = f(x {if: m > 0 | - {m} | + {-m}})$. Par quel point la courbe de $g$ passe-t-elle forcément ?
- expect: choice
- answer: $({a + m} ; {b})$
- wrong: $({a - m} ; {b})$
- wrong: $({a} ; {b + m})$
- wrong: $({a} ; {b - m})$
- hint: La courbe se déplace horizontalement. Vers la droite, ou vers la gauche ?
- solution: La courbe de $f(x {if: m > 0 | - {m} | + {-m}})$ est celle de $f$, déplacée de {abs(m)} vers la {if: m > 0 | droite | gauche}.
- solution: L’abscisse devient ${a} {if: m > 0 | + {m} | - {-m}} = {a + m}$, et l’ordonnée ne change pas.
- solution: On vérifie : $g({a + m}) = f({a}) = {b}$.

## sd-exp-08

- level: methodes
- draw: b = -6..6 ; m = -4..5
- where: b ≠ 0 ; m ≠ 0 ; b ≠ 2*m ; b ≠ m ; b + 2*m ≠ 0
- question: Soit $f(x) = x^2 + {b}x$. Développez $f(x {if: m > 0 | - {m} | + {-m}})$.
- expect: expanded
- answer: x^2 + {b - 2*m}x + {m^2 - b*m}
- wrong: x^2 + {b}x - {m}
- wrong: x^2 + {b + 2*m}x + {m^2 + b*m}
- wrong: x^2 + {b}x + {m^2 - b*m}
- hint: Remplacez *chaque* $x$ par $(x {if: m > 0 | - {m} | + {-m}})$.
- solution: On remplace chaque $x$ :
- solution: $(x {if: m > 0 | - {m} | + {-m}})^2 + {b}(x {if: m > 0 | - {m} | + {-m}}) = x^2 + {-2*m}x + {m^2} + {b}x + {-b*m} = x^2 + {b - 2*m}x + {m^2 - b*m}$

## sd-exp-09

- level: defis
- draw: p = -3..0 ; m = 2..5 ; k = -3..0
- where: p + m ≤ 4
- figure: curve: (x - {p})^2 + {k} & (x - {p + m})^2 + {k} | x: -5..6 | y: -4..5 | points: ({p} ; {k}) ({p + m} ; {k}) | numbers
- question: La courbe de gauche est celle de $f$, et celle de droite est celle de $x ↦ f(x - m)$. Quelle est la valeur de $m$ ?
- expect: number
- answer: {m}
- wrong: {-m}
- wrong: {p + m}
- wrong: {p}
- hint: De combien un sommet s’est-il déplacé ?
- solution: Les deux sommets sont $({p} ; {k})$ et $({p + m} ; {k})$.
- solution: La courbe s’est déplacée vers la droite de ${p + m} - ({p}) = {m}$.
- solution: $x ↦ f(x - m)$ déplace la courbe de $m$ vers la droite : $m = {m}$.
