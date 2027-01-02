---
level: bases
---

# Formules à connaître

## fo-tr-01

- sheet: radian
- question: Combien de radians mesure un demi-tour ?
- answer: $π$
- wrong: $2π$
- wrong: $π/2$
- wrong: 180
- note: 180 degrés valent $π$ radians. Toutes les conversions en viennent.

## fo-tr-02

- sheet: radian
- name: La longueur d’un arc de rayon $R$ et d’angle $x$, en radians
- left: L
- answer: R × x
- gap: R × …
- fill: x
- wrong: R/x
- wrong: 2π × R × x
- wrong: R + x
- situation: Un arc a pour rayon 5 et pour angle $π/10$ radians. Quelle est sa longueur ?
- right: $5 × π/10$
- trap: $5 + π/10$
- trap: $2π × 5 × π/10$
- note: Pour un tour complet, $x = 2π$ : on retrouve le périmètre $2πR$.

## fo-tr-03

- sheet: cercle-trigonometrique
- question: Dans quel sens tourne-t-on pour placer un réel positif sur le cercle trigonométrique ?
- answer: le contraire du sens des aiguilles d’une montre
- wrong: le sens des aiguilles d’une montre
- wrong: le sens que l’on veut
- note: C’est le sens direct : en partant de $I$, on monte.

## fo-tr-04

- sheet: cercle-trigonometrique
- question: Quel réel donne le point $J$, tout en haut du cercle ?
- answer: $π/2$
- wrong: $π$
- wrong: $π/4$
- wrong: $2π$
- note: De $I$ à $J$, on fait un quart de tour : $2π/4 = π/2$.

## fo-tr-05

- sheet: reels-associes
- question: Quand deux réels correspondent-ils au même point du cercle ?
- answer: quand leur différence est un multiple de $2π$
- wrong: quand leur différence est un multiple de $π$
- wrong: quand ils sont opposés
- wrong: quand leur somme vaut $2π$
- note: Un multiple de $2π$, c’est un nombre entier de tours.

## fo-tr-06

- sheet: cosinus-sinus
- question: $M$ est le point du cercle associé à $x$. Que représente $cos(x)$ ?
- answer: l’abscisse de $M$
- wrong: l’ordonnée de $M$
- wrong: la longueur $OM$
- wrong: la longueur de l’arc $IM$
- note: Le cosinus se lit sur l’axe horizontal, le sinus sur l’axe vertical.

## fo-tr-07

- sheet: cosinus-sinus
- question: Entre quels nombres est toujours compris $sin(x)$ ?
- answer: $-1$ et $1$
- wrong: $0$ et $1$
- wrong: $0$ et $2π$
- wrong: $-π$ et $π$
- note: Le cercle a pour rayon 1. C’est vrai aussi pour $cos(x)$.

## fo-tr-08

- sheet: valeurs-remarquables
- name: Valeur remarquable
- left: cos(π/6)
- answer: √3/2
- gap: √…/2
- fill: 3
- wrong: 1/2
- wrong: √2/2
- wrong: √3
- note: $π/6$ est un petit angle : le point est loin sur la droite, son abscisse est grande.

## fo-tr-09

- sheet: valeurs-remarquables
- name: Valeur remarquable
- left: sin(π/6)
- answer: 1/2
- gap: 1/…
- fill: 2
- wrong: √3/2
- wrong: √2/2
- wrong: 2
- note: $π/6$ est un petit angle : le point est bas, à mi-hauteur.

## fo-tr-10

- sheet: valeurs-remarquables
- name: Valeur remarquable
- left: cos(π/4)
- answer: √2/2
- gap: √…/2
- fill: 2
- wrong: 1/2
- wrong: √3/2
- wrong: √2
- note: $sin(π/4)$ a la même valeur : le point est sur la diagonale.

## fo-tr-11

- sheet: valeurs-remarquables
- name: Valeur remarquable
- left: cos(π/3)
- answer: 1/2
- gap: …/2
- fill: 1
- wrong: √3/2
- wrong: √2/2
- wrong: 2
- note: $π/3$ est un grand angle : le point est haut, son abscisse est petite.

## fo-tr-12

- sheet: valeurs-remarquables
- name: Valeur remarquable
- left: sin(π/3)
- answer: √3/2
- gap: √…/2
- fill: 3
- wrong: 1/2
- wrong: √2/2
- wrong: √3
- note: $sin(π/3) = cos(π/6)$ : les deux points sont symétriques par rapport à la diagonale.

## fo-tr-13

- sheet: relation-trigonometrique
- name: Pour tout réel $x$
- left: cos^2(x) + sin^2(x)
- answer: 1
- gap: …
- fill: 1
- wrong: 0
- wrong: 2
- wrong: x
- note: C’est le théorème de Pythagore dans le cercle de rayon 1.

## fo-tr-14

- sheet: relation-trigonometrique
- name: Le carré du sinus, avec le cosinus
- left: sin^2(x)
- answer: 1 - cos^2(x)
- gap: … - cos^2(x)
- fill: 1
- gap: 1 - …
- fill: cos^2(x)
- wrong: 1 + cos^2(x)
- wrong: cos^2(x) - 1
- wrong: 1 - cos(x)
- mistake: 1 - cos(x)
- why: il a oublié le carré du cosinus
- other: il s’est trompé de signe
- other: il fallait écrire 2 à la place de 1
- note: On part de $cos^2(x) + sin^2(x) = 1$, et on isole.

## fo-tr-15

- sheet: angles-associes
- name: Avec l’opposé
- left: cos(-x)
- answer: cos(x)
- gap: cos(…)
- fill: x
- wrong: -cos(x)
- wrong: sin(x)
- wrong: -sin(x)
- note: Les deux points ont la même abscisse. La fonction cosinus est paire.

## fo-tr-16

- sheet: angles-associes
- name: Avec l’opposé
- left: sin(-x)
- answer: -sin(x)
- gap: -…
- fill: sin(x)
- wrong: sin(x)
- wrong: cos(x)
- wrong: -cos(x)
- note: Les deux points ont des ordonnées opposées. La fonction sinus est impaire.

## fo-tr-17

- sheet: angles-associes
- name: Symétrie par rapport à l’axe vertical
- left: cos(π - x)
- answer: -cos(x)
- gap: -…
- fill: cos(x)
- wrong: cos(x)
- wrong: -sin(x)
- wrong: sin(x)
- note: L’abscisse change de signe.

## fo-tr-18

- sheet: angles-associes
- name: Symétrie par rapport à l’axe vertical
- left: sin(π - x)
- answer: sin(x)
- gap: sin(…)
- fill: x
- wrong: -sin(x)
- wrong: cos(x)
- wrong: -cos(x)
- note: L’ordonnée ne change pas.

## fo-tr-19

- sheet: angles-associes
- question: On ajoute un demi-tour à $x$. Que deviennent son cosinus et son sinus ?
- answer: ils changent tous les deux de signe
- wrong: seul le cosinus change de signe
- wrong: seul le sinus change de signe
- wrong: ils s’échangent
- note: $cos(π + x) = -cos(x)$ et $sin(π + x) = -sin(x)$ : les deux points sont opposés.

## fo-tr-20

- sheet: fonctions-cos-sin
- question: Quelle est la plus petite période des fonctions cosinus et sinus ?
- answer: $2π$
- wrong: $π$
- wrong: $π/2$
- wrong: $4π$
- note: Après un tour complet, on retrouve le même point.

## fo-tr-21

- sheet: fonctions-cos-sin
- question: Que peut-on dire de la fonction sinus ?
- answer: elle est impaire : sa courbe est symétrique par rapport à l’origine
- wrong: elle est paire : sa courbe est symétrique par rapport à l’axe vertical
- wrong: elle n’est ni paire ni impaire
- note: La fonction cosinus, elle, est paire.

## fo-tr-22

- sheet: periode-et-parite
- name: La plus petite période de $cos(ax)$, avec $a > 0$
- left: T
- answer: 2π/a
- gap: …/a
- fill: 2π
- gap: 2π/…
- fill: a
- wrong: 2π × a
- wrong: π/a
- wrong: a/(2π)
- situation: Quelle est la plus petite période de $sin(8x)$ ?
- right: $2π/8$
- trap: $2π × 8$
- trap: $8/(2π)$
- note: C’est vrai aussi pour $sin(ax)$. Plus $a$ est grand, plus la période est petite.

## fo-tr-23

- sheet: equations-cercle
- question: $sin(x) = sin(a)$. À quels points peut correspondre $x$ ?
- answer: ceux de $a$ et de $π - a$
- wrong: ceux de $a$ et de $-a$
- wrong: celui de $a$ seulement
- wrong: ceux de $a$ et de $π + a$
- note: Ils ont la même ordonnée. Pour un cosinus, ce sont les points de $a$ et de $-a$.

## fo-tr-24

- sheet: archimede
- question: Un polygone régulier est dessiné dans un cercle de rayon 1. Quel nombre est proche de $π$ ?
- answer: la moitié de son périmètre
- wrong: son périmètre
- wrong: son nombre de côtés
- wrong: la longueur d’un côté
- note: Le périmètre du cercle est $2π$. Plus il y a de côtés, plus on s’en approche.
