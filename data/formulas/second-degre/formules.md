---
level: bases
---

# Formules à connaître

## fo-sd-01

- sheet: formes
- name: La forme canonique
- left: f(x)
- answer: a(x - α)^2 + β
- gap: a(x - …)^2 + β
- fill: α
- gap: a(x - α)^2 + …
- fill: β
- gap: …(x - α)^2 + β
- fill: a
- wrong: a(x + α)^2 + β
- wrong: a(x - α) + β
- wrong: (x - α)^2 + β
- note: Elle montre le sommet, de coordonnées $(α ; β)$.

## fo-sd-02

- sheet: formes
- name: La forme factorisée
- left: f(x)
- answer: a(x - x_1)(x - x_2)
- gap: a(x - x_1)(x - …)
- fill: x_2
- gap: …(x - x_1)(x - x_2)
- fill: a
- wrong: a(x + x_1)(x + x_2)
- wrong: (x - x_1)(x - x_2)
- wrong: a(x - x_1) + (x - x_2)
- note: Elle montre les racines. N’oubliez pas le coefficient $a$.

## fo-sd-03

- sheet: parabole
- question: Si $a < 0$, comment est tournée la parabole ?
- answer: vers le bas
- wrong: vers le haut
- wrong: cela dépend de $c$
- note: $a > 0$ : vers le haut. $a < 0$ : vers le bas.

## fo-sd-04

- sheet: parabole
- question: En quel point la parabole d’équation $y = ax^2 + bx + c$ coupe-t-elle l’axe vertical ?
- answer: $(0 ; c)$
- wrong: $(c ; 0)$
- wrong: $(0 ; b)$
- wrong: $(0 ; a)$
- note: Sur l’axe vertical, $x = 0$, et $f(0) = c$.

## fo-sd-05

- sheet: produit-nul
- question: Quand un produit $A × B$ est-il nul ?
- answer: quand $A = 0$ ou $B = 0$
- wrong: quand $A = 0$ et $B = 0$ seulement
- wrong: quand $A = -B$
- note: Un produit est nul si et seulement si l’un au moins de ses facteurs est nul.

## fo-sd-06

- sheet: racines
- name: L’abscisse du sommet, à partir des racines
- left: α
- answer: (x_1 + x_2)/2
- gap: (x_1 + …)/2
- fill: x_2
- gap: (x_1 + x_2)/…
- fill: 2
- wrong: x_1 + x_2
- wrong: (x_1 - x_2)/2
- wrong: x_1x_2
- note: Le sommet est au milieu des deux racines.

## fo-sd-07

- sheet: canonique
- name: L’abscisse du sommet
- left: α
- answer: -b/(2a)
- gap: -b/…
- fill: 2a
- gap: …/(2a)
- fill: -b
- wrong: b/(2a)
- wrong: -b/a
- wrong: -2a/b
- note: On retient aussi que $β = f(α)$.

## fo-sd-08

- sheet: canonique
- name: L’ordonnée du sommet
- left: β
- answer: f(α)
- gap: f(…)
- fill: α
- wrong: f(0)
- wrong: α^2
- wrong: f(β)
- note: On calcule d’abord $α$, puis son image.

## fo-sd-09

- sheet: delta
- name: Le discriminant
- left: Δ
- answer: b^2 - 4ac
- gap: b^2 - …
- fill: 4ac
- gap: … - 4ac
- fill: b^2
- wrong: b^2 + 4ac
- wrong: b - 4ac
- wrong: b^2 - 2ac
- note: Pour $x^2 - 5x + 6$ : $Δ = 25 - 24 = 1$.

## fo-sd-10

- sheet: delta
- name: La solution avec le signe moins, si $Δ > 0$
- left: x_1
- answer: (-b - √Δ)/(2a)
- gap: (-b - …)/(2a)
- fill: √Δ
- gap: (-b - √Δ)/…
- fill: 2a
- gap: (… - √Δ)/(2a)
- fill: -b
- wrong: (b - √Δ)/(2a)
- wrong: (-b - Δ)/(2a)
- wrong: (-b - √Δ)/a
- note: L’autre solution a un signe plus devant $√Δ$.

## fo-sd-11

- sheet: delta
- name: La seule solution, si $Δ = 0$
- left: x_0
- answer: -b/(2a)
- gap: …/(2a)
- fill: -b
- gap: -b/…
- fill: 2a
- wrong: b/(2a)
- wrong: -b/a
- wrong: -c/a
- note: C’est aussi l’abscisse du sommet : la parabole touche l’axe.

## fo-sd-12

- sheet: delta
- question: Si $Δ < 0$, combien l’équation $ax^2 + bx + c = 0$ a-t-elle de solutions réelles ?
- answer: aucune
- wrong: une
- wrong: deux
- note: $Δ > 0$ : deux. $Δ = 0$ : une. $Δ < 0$ : aucune.

## fo-sd-13

- sheet: somme
- name: La somme des racines
- left: x_1 + x_2
- answer: -b/a
- gap: -…/a
- fill: b
- gap: -b/…
- fill: a
- wrong: b/a
- wrong: c/a
- wrong: -b/(2a)
- note: Pour $x^2 - 5x + 6$, la somme est 5.

## fo-sd-14

- sheet: somme
- name: Le produit des racines
- left: x_1x_2
- answer: c/a
- gap: …/a
- fill: c
- gap: c/…
- fill: a
- wrong: -c/a
- wrong: -b/a
- wrong: a/c
- note: Pour $x^2 - 5x + 6$, le produit est 6.

## fo-sd-15

- sheet: identites
- name: Le carré d’une somme
- left: (a + b)^2
- answer: a^2 + 2ab + b^2
- gap: a^2 + … + b^2
- fill: 2ab
- gap: a^2 + 2ab + …
- fill: b^2
- gap: … + 2ab + b^2
- fill: a^2
- wrong: a^2 + b^2
- wrong: a^2 + ab + b^2
- wrong: a^2 - 2ab + b^2
- note: Le double produit $2ab$ est l’oubli le plus courant.

## fo-sd-16

- sheet: identites
- name: Le carré d’une différence
- left: (a - b)^2
- answer: a^2 - 2ab + b^2
- gap: a^2 - 2ab + …
- fill: b^2
- gap: a^2 - … + b^2
- fill: 2ab
- gap: a^2 - 2ab … b^2
- fill: +
- wrong: a^2 - b^2
- wrong: a^2 - 2ab - b^2
- wrong: a^2 + 2ab + b^2
- note: Le dernier terme est toujours positif : c’est un carré.

## fo-sd-17

- sheet: identites
- name: La différence de deux carrés
- left: a^2 - b^2
- answer: (a - b)(a + b)
- gap: (a - b)(…)
- fill: a + b
- gap: (…)(a + b)
- fill: a - b
- gap: (a … b)(a + b)
- fill: −
- wrong: (a - b)^2
- wrong: (a + b)^2
- wrong: (a - b)(a - b)
- note: Exemple : $x^2 - 9 = (x - 3)(x + 3)$.

## fo-sd-18

- sheet: signe
- question: Si $a > 0$ et s’il y a deux racines, où le trinôme est-il négatif ?
- answer: entre les racines
- wrong: à l’extérieur des racines
- wrong: partout
- wrong: nulle part
- note: Le trinôme a le signe de $a$ à l’extérieur des racines, et le signe contraire entre elles.

## fo-sd-19

- sheet: signe
- question: Si $Δ < 0$, quel est le signe du trinôme ?
- answer: celui de $a$, pour tout $x$
- wrong: toujours positif
- wrong: toujours négatif
- wrong: celui de $c$ avant 0, l’opposé après
- note: Sans racine, le trinôme ne change jamais de signe.

## fo-sd-20

- sheet: variations
- question: Si $a > 0$, comment varie la fonction $f(x) = ax^2 + bx + c$ ?
- answer: décroissante, puis croissante
- wrong: croissante, puis décroissante
- wrong: toujours croissante
- wrong: toujours décroissante
- note: Elle a alors un minimum. Si $a < 0$, c’est l’inverse, et elle a un maximum.

## fo-sd-21

- sheet: factoriser
- name: Quand il n’y a pas de terme constant
- left: ax^2 + bx
- answer: x(ax + b)
- gap: x(…)
- fill: ax + b
- gap: …(ax + b)
- fill: x
- wrong: x(ax^2 + b)
- wrong: ax(x + b)
- wrong: x(a + b)
- note: $x$ est dans les deux termes : c’est un facteur commun.

## fo-sd-22

- sheet: factoriser
- question: Si $a + b + c = 0$, quel nombre est une racine de $ax^2 + bx + c$ ?
- answer: 1
- wrong: 0
- wrong: $-1$
- note: En remplaçant $x$ par 1, on trouve exactement $a + b + c$.

## fo-sd-23

- sheet: produit-nul
- question: On veut résoudre $x^2 = 9x$. Que fait-on en premier ?
- answer: on met tout dans le même membre, pour avoir 0 de l’autre côté
- wrong: on divise les deux membres par $x$
- wrong: on prend la racine carrée des deux membres
- note: Ensuite, on factorise : $x(x - 9) = 0$. Diviser par $x$ ferait perdre la solution 0.

## fo-sd-24

- sheet: puissances
- name: Factoriser une différence de deux cubes
- left: x^3 - a^3
- answer: (x - a)(x^2 + ax + a^2)
- gap: (x - a)(x^2 + … + a^2)
- fill: ax
- wrong: (x - a)(x^2 + a^2)
- wrong: (x - a)(x^2 - ax + a^2)
- wrong: (x - a)(x^2 + 2ax + a^2)
- note: En développant, tout s’élimine, sauf $x^3$ et $-a^3$.
