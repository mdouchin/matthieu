---
level: bases
---

# Formules à connaître

## fo-va-01

- sheet: sens-derivee
- question: Sur un intervalle, $f'(x) > 0$. Que peut-on dire de $f$ ?
- answer: elle est strictement croissante
- wrong: elle est positive
- wrong: elle est strictement décroissante
- wrong: elle est constante
- note: Le signe de $f'(x)$ donne le sens de variation de $f$.

## fo-va-02

- sheet: sens-derivee
- question: Sur un intervalle, $f'(x) = 0$ pour tout $x$. Que peut-on dire de $f$ ?
- answer: elle est constante
- wrong: elle est nulle
- wrong: elle a un minimum
- wrong: elle est croissante
- note: Toutes les tangentes sont horizontales.

## fo-va-03

- sheet: etudier
- question: Que fait-on en premier pour étudier les variations de $f$ ?
- answer: calculer $f'(x)$
- wrong: calculer les images aux bornes
- wrong: résoudre $f(x) = 0$
- wrong: tracer la courbe
- note: Ensuite : son signe, puis les flèches, puis les images.

## fo-va-04

- sheet: etudier
- question: Dans le tableau, quelle flèche met-on sous un signe moins de $f'(x)$ ?
- answer: $↘$
- wrong: $↗$
- wrong: un trait double
- note: Dérivée négative : la fonction décroît.

## fo-va-05

- sheet: extremums
- question: À quelle condition $f$ a-t-elle un extremum local en $a$ ?
- answer: $f'(x)$ s’annule en $a$ en changeant de signe
- wrong: $f'(a) = 0$, cela suffit
- wrong: $f(a) = 0$
- wrong: $f'(a)$ est maximal
- note: Pour $x^3$, la dérivée s’annule en 0 sans changer de signe : pas d’extremum.

## fo-va-06

- sheet: extremums
- question: En $a$, $f'(x)$ passe du positif au négatif. Qu’a la fonction $f$ en $a$ ?
- answer: un maximum local
- wrong: un minimum local
- wrong: une valeur interdite
- note: Elle monte, puis elle descend.

## fo-va-07

- sheet: lire-variations
- question: Sur quel axe lit-on la valeur d’un maximum ?
- answer: l’axe des ordonnées
- wrong: l’axe des abscisses
- note: Le maximum est une valeur de $f(x)$. Il est atteint en une valeur de $x$.

## fo-va-08

- sheet: parite
- name: Pour une fonction *paire*
- left: f(-x)
- answer: f(x)
- gap: f(…)
- fill: x
- wrong: -f(x)
- wrong: f(-x) + 1
- wrong: 0
- note: Sa courbe est symétrique par rapport à l’axe vertical.

## fo-va-09

- sheet: parite
- name: Pour une fonction *impaire*
- left: f(-x)
- answer: -f(x)
- gap: -…
- fill: f(x)
- wrong: f(x)
- wrong: f(x) - 1
- wrong: 0
- note: Sa courbe est symétrique par rapport à l’origine.

## fo-va-10

- sheet: courbe-derivee
- question: Là où $f$ décroît, où est la courbe de $f'$ ?
- answer: en dessous de l’axe des abscisses
- wrong: au-dessus de l’axe des abscisses
- wrong: elle descend aussi
- note: On regarde le signe de $f'(x)$, pas son sens de variation.

## fo-va-11

- sheet: inegalites
- question: $m$ est le minimum de $f$ sur un intervalle. Quelle inégalité est vraie sur cet intervalle ?
- answer: $f(x) ≥ m$
- wrong: $f(x) ≤ m$
- wrong: $f(x) > m$
- wrong: $x ≥ m$
- note: Il y a égalité là où le minimum est atteint.

## fo-va-12

- sheet: position
- question: Que faut-il étudier pour savoir quelle courbe est au-dessus de l’autre ?
- answer: le signe de $f(x) - g(x)$
- wrong: le signe de $f(x) × g(x)$
- wrong: le signe de $f'(x)$
- wrong: les images de 0
- note: Positif : la courbe de $f$ est au-dessus de celle de $g$.

## fo-va-13

- sheet: newton
- name: L’étape de Newton, en partant de $a$
- left: x
- answer: a - f(a)/f'(a)
- gap: a - f(a)/…
- fill: f'(a)
- gap: a - …/f'(a)
- fill: f(a)
- gap: … - f(a)/f'(a)
- fill: a
- wrong: a + f(a)/f'(a)
- wrong: a - f'(a)/f(a)
- wrong: f(a)/f'(a)
- note: C’est là que la tangente coupe l’axe des abscisses.
