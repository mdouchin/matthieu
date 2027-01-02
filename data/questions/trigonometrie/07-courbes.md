---
skill: tr-cou
sheet: fonctions-cos-sin
---

# Courbes de cos et de sin

## tr-cou-01

- level: bases
- draw: n = 1..4
- question: Quelle fonction est représentée ici ?
- figure: curve: {if: n = 1 | cos(x) | {if: n = 2 | sin(x) | {if: n = 3 | -cos(x) | -sin(x)}}} | x: -2..4 | y: -2..2 | unit: π/2 | numbers
- expect: choice
- answer: {if: n = 1 | $cos(x)$ | {if: n = 2 | $sin(x)$ | {if: n = 3 | $-cos(x)$ | $-sin(x)$}}}
- wrong: {if: n = 1 | $sin(x)$ | {if: n = 2 | $cos(x)$ | {if: n = 3 | $-sin(x)$ | $-cos(x)$}}}
- wrong: {if: n = 1 | $-cos(x)$ | {if: n = 2 | $-sin(x)$ | {if: n = 3 | $cos(x)$ | $sin(x)$}}}
- wrong: {if: n = 1 | $-sin(x)$ | {if: n = 2 | $-cos(x)$ | {if: n = 3 | $sin(x)$ | $cos(x)$}}}
- hint: Lisez l’image de 0, puis celle de $π/2$.
- solution: {if: n = 1 | L’image de 0 est 1, comme pour le cosinus. | {if: n = 3 | L’image de 0 est $-1$, l’opposé de $cos(0)$. | L’image de 0 est 0, comme pour le sinus ou son opposé.}}
- solution: {if: n = 1 | L’image de $π$ est $-1$ : c’est bien $cos(x)$. | {if: n = 2 | L’image de $π/2$ est 1 : c’est $sin(x)$. | {if: n = 3 | L’image de $π$ est 1 : c’est $-cos(x)$. | L’image de $π/2$ est $-1$ : c’est $-sin(x)$.}}}

## tr-cou-02

- level: bases
- draw: f = 0 | 1 ; i = 0 | 1 ; v = -1 | 1
- question: Résolvez graphiquement ${if: f = 0 | cos | sin}(x) = {if: f = 0 | 0 | {v}}$ dans {if: i = 0 | $[0 ; 2π]$ | $[-π ; π]$}.
- figure: curve: {if: f = 0 | cos | sin}(x) | x: {if: i = 0 | 0..4 | -2..2} | y: -2..2 | unit: π/2 | numbers
- expect: set
- answer: {if: f = 0 | {if: i = 0 | π/2 ; 3π/2 | -π/2 ; π/2} | {if: v > 0 | π/2 | {if: i = 0 | 3π/2 | -π/2}}}
- wrong: {if: f = 0 | {if: i = 0 | 0 ; 2π | -π ; π} | {if: v > 0 | {if: i = 0 | 3π/2 | -π/2} | π/2}}
- wrong: {if: f = 0 | π | 0}
- wrong: ∅
- hint: Cherchez les points de la courbe à la hauteur demandée, puis lisez leurs abscisses.
- solution: On cherche les points de la courbe d’ordonnée ${if: f = 0 | 0 | {v}}$.
- solution: {if: f = 0 | La courbe coupe l’axe des abscisses deux fois. | La courbe atteint cette hauteur une seule fois.}
- solution: {if: f = 0 | {if: i = 0 | $x = π/2$ ou $x = 3π/2$ | $x = -π/2$ ou $x = π/2$} | {if: v > 0 | $x = π/2$ | {if: i = 0 | $x = 3π/2$ | $x = -π/2$}}}

## tr-cou-03

- level: bases
- draw: f = 0 | 1 ; n = -2..3
- let: a = n + f/2 ; b = a + 1 ; u = (1 - f)*(cos(π*b) - cos(π*a)) + f*(sin(π*b) - sin(π*a))
- question: Quel est le sens de variation de la fonction {if: f = 0 | cosinus | sinus} sur $[{pi: a} ; {pi: b}]$ ?
- expect: choice
- answer: {if: u > 0 | croissante | décroissante}
- wrong: {if: u > 0 | décroissante | croissante}
- wrong: ni l’une ni l’autre
- hint: Faites tourner le point sur le cercle, et suivez {if: f = 0 | son abscisse | son ordonnée}.
- solution: Sur le cercle, le point avance d’un demi-tour dans le sens direct.
- solution: ${if: f = 0 | cos({pi: a}) = {cos: a} | sin({pi: a}) = {sin: a}}$ et ${if: f = 0 | cos({pi: b}) = {cos: b} | sin({pi: b}) = {sin: b}}$.
- solution: {if: f = 0 | L’abscisse | L’ordonnée} du point {if: u > 0 | augmente | diminue} tout le long : la fonction est {if: u > 0 | croissante | décroissante}.

## tr-cou-04

- level: methodes
- draw: n = 1..4
- question: Dressez le tableau de variations de la fonction {if: n < 3 | cosinus | sinus} sur {if: n = 1 | $[0 ; 2π]$ | {if: n = 2 | $[-π ; π]$ | {if: n = 3 | $[0 ; 2π]$ | $[-π ; π]$}}}.
- expect: table
- answer: table: {if: n = 1 | 0 ; π ; 2π | {if: n = 2 | -π ; 0 ; π | {if: n = 3 | 0 ; π/2 ; 3π/2 ; 2π | -π ; -π/2 ; π/2 ; π}}} | {if: n = 1 | 1 ↘ -1 ↗ 1 | {if: n = 2 | -1 ↗ 1 ↘ -1 | {if: n = 3 | 0 ↗ 1 ↘ -1 ↗ 0 | 0 ↘ -1 ↗ 1 ↘ 0}}}
- wrong: table: {if: n = 1 | 0 ; π ; 2π | {if: n = 2 | -π ; 0 ; π | {if: n = 3 | 0 ; π/2 ; 3π/2 ; 2π | -π ; -π/2 ; π/2 ; π}}} | {if: n = 1 | -1 ↗ 1 ↘ -1 | {if: n = 2 | 1 ↘ -1 ↗ 1 | {if: n = 3 | 0 ↘ -1 ↗ 1 ↘ 0 | 0 ↗ 1 ↘ -1 ↗ 0}}}
- wrong: table: {if: n = 1 | 0 ; π ; 2π | {if: n = 2 | -π ; 0 ; π | {if: n = 3 | 0 ; π/2 ; 3π/2 ; 2π | -π ; -π/2 ; π/2 ; π}}} | {if: n = 1 | 1 ↘ 0 ↗ 1 | {if: n = 2 | 0 ↗ 1 ↘ 0 | {if: n = 3 | -1 ↗ 0 ↘ -1 ↗ 0 | -1 ↘ -2 ↗ 0 ↘ -1}}}
- hint: Suivez {if: n < 3 | l’abscisse | l’ordonnée} du point qui tourne sur le cercle.
- solution: {if: n < 3 | Le cosinus est l’abscisse du point : il vaut 1 en $I$, et $-1$ au point opposé. | Le sinus est l’ordonnée du point : il vaut 1 tout en haut, et $-1$ tout en bas.}
- solution: {if: n = 1 | De $0$ à $π$, le point va vers la gauche. De $π$ à $2π$, il revient vers la droite. | {if: n = 2 | De $-π$ à $0$, le point va vers la droite. De $0$ à $π$, il revient vers la gauche. | {if: n = 3 | De $0$ à $π/2$, le point monte. Jusqu’à $3π/2$, il descend. Puis il remonte jusqu’à $I$. | De $-π$ à $-π/2$, le point descend. Jusqu’à $π/2$, il monte. Puis il redescend.}}}
- solution: table: {if: n = 1 | 0 ; π ; 2π | {if: n = 2 | -π ; 0 ; π | {if: n = 3 | 0 ; π/2 ; 3π/2 ; 2π | -π ; -π/2 ; π/2 ; π}}} | {if: n = 1 | 1 ↘ -1 ↗ 1 | {if: n = 2 | -1 ↗ 1 ↘ -1 | {if: n = 3 | 0 ↗ 1 ↘ -1 ↗ 0 | 0 ↘ -1 ↗ 1 ↘ 0}}}

## tr-cou-05

- level: methodes
- draw: f = 0 | 1 ; n = 7 | 9 | 11 | 13 ; a = 1..12 ; b = 1..12
- where: a ≠ b ; gcd(a;n) = 1 ; gcd(b;n) = 1 ; a < n ; b < n ; f*a < n/2 ; f*b < n/2
- let: u = (b - a)*(2*f - 1)
- question: Sans calculatrice, comparez ${if: f = 0 | cos | sin}({a}π/{n})$ et ${if: f = 0 | cos | sin}({b}π/{n})$.
- expect: choice
- answer: ${if: f = 0 | cos | sin}({a}π/{n}) {if: u > 0 | < | >} {if: f = 0 | cos | sin}({b}π/{n})$
- wrong: ${if: f = 0 | cos | sin}({a}π/{n}) {if: u > 0 | > | <} {if: f = 0 | cos | sin}({b}π/{n})$
- wrong: ils sont égaux
- hint: Les deux angles sont entre $0$ et ${if: f = 0 | π | π/2}$. Quel est le sens de variation de la fonction ?
- solution: Les deux angles sont entre $0$ et ${if: f = 0 | π | π/2}$, et ${a}π/{n} {if: a < b | < | >} {b}π/{n}$.
- solution: {if: f = 0 | Sur $[0 ; π]$, le cosinus est décroissant : il inverse l’ordre. | Sur $[0 ; π/2]$, le sinus est croissant : il garde l’ordre.}
- solution: ${if: f = 0 | cos | sin}({a}π/{n}) {if: u > 0 | < | >} {if: f = 0 | cos | sin}({b}π/{n})$

## tr-cou-06

- level: defis
- draw: f = 0 | 1 ; k = -9..9 ; n = 2..8
- where: k ≠ 0
- question: Combien de solutions l’équation ${if: f = 0 | cos | sin}(x) = {dec: k/10}$ a-t-elle dans $[0 ; {2*n}π]$ ?
- expect: number
- answer: {2*n}
- wrong: {n}
- wrong: {2*n + 1}
- wrong: {4*n}
- hint: Imaginez la courbe sur une période, et une droite horizontale.
- solution: ${dec: k/10}$ est strictement entre $-1$ et 1, et n’est pas l’image de 0. Sur une période, la courbe passe 2 fois à cette hauteur.
- solution: L’intervalle contient {n} périodes, car ${2*n}π = {n} × 2π$.
- solution: $2 × {n} = {2*n}$ : il y a {2*n} solutions.

## tr-cou-07

- level: defis
- question: Comment obtient-on la courbe de la fonction sinus à partir de celle de la fonction cosinus ?
- figure: curve: cos(x) & sin(x) | x: -2..4 | y: -2..2 | unit: π/2 | numbers
- expect: choice
- answer: on la décale de $π/2$ vers la droite
- wrong: on la décale de $π/2$ vers la gauche
- wrong: on la décale de $π$ vers la droite
- wrong: on la décale de 1 vers le bas
- hint: Comparez les sommets des deux courbes.
- solution: Le cosinus vaut 1 en 0. Le sinus vaut 1 en $π/2$.
- solution: Le sommet se décale donc de $π/2$ vers la droite, et toute la courbe avec lui :
- solution: $sin(x) = cos(x - π/2)$

## tr-cou-08

- level: defis
- draw: a = -1/2 | -1/3 | -1/4 | 0 | 1/6 | 1/4 | 1/3 | 1/2 ; b = 1/6 | 1/4 | 1/3 | 1/2 | 2/3 | 3/4 | 5/6 | 1
- where: a < b ; a ≠ 0 ; abs(a) < b
- question: Quand $x$ décrit l’intervalle $[{pi: a} ; {pi: b}]$, quel intervalle décrit $cos(x)$ ?
- expect: interval
- answer: [{cos: b} ; {if: a < 0 | 1 | {cos: a}}]
- wrong: {if: a < 0 | [{cos: b} ; {cos: a}] | [{cos: b} ; 1]}
- wrong: [-1 ; 1]
- wrong: {if: a < 0 | [0 ; 1] | [0 ; {cos: a}]}
- hint: {if: a < 0 | L’intervalle contient 0. Que vaut le cosinus en 0 ? | Le cosinus est décroissant sur $[0 ; π]$.}
- solution: {if: a < 0 | Le cosinus est croissant jusqu’à 0, puis décroissant : son maximum est $cos(0) = 1$. | Sur $[0 ; π]$, le cosinus est décroissant : le maximum est à gauche, le minimum à droite.}
- solution: $cos({pi: a}) = {cos: a}$ et $cos({pi: b}) = {cos: b}$.
- solution: {if: a < 0 | La plus petite des deux valeurs aux bornes est ${cos: b}$. | Le minimum est donc ${cos: b}$, et le maximum est ${cos: a}$.}
- solution: L’intervalle est $[{cos: b} ; {if: a < 0 | 1 | {cos: a}}]$.

## tr-cou-09

- level: methodes
- draw: n = 11..30 ; f = 0 | 1
- let: a = n/10 ; c = round(cos(a);2) ; s = round(sin(a);2)
- where: abs(c) > 0.05 ; s > 0.05
- question: On donne ${if: f = 0 | cos | sin}({dec: a}) ≈ {if: f = 0 | {dec: c} | {dec: s}}$. Donnez une valeur approchée de ${if: f = 0 | cos | sin}(-{dec: a})$.
- expect: number
- answer: {if: f = 0 | {dec: c} | {dec: -s}}
- wrong: {if: f = 0 | {dec: -c} | {dec: s}}
- wrong: {dec: -a}
- wrong: {if: f = 0 | {dec: 1 - c} | {dec: 1 - s}}
- hint: La courbe du {if: f = 0 | cosinus | sinus} a une symétrie. Laquelle ?
- solution: {if: f = 0 | La fonction cosinus est paire : $cos(-x) = cos(x)$. | La fonction sinus est impaire : $sin(-x) = -sin(x)$.}
- solution: ${if: f = 0 | cos | sin}(-{dec: a}) ≈ {if: f = 0 | {dec: c} | {dec: -s}}$
