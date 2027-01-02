---
level: bases
---

# Formules à connaître

## fo-gr-01

- sheet: gr-cartesienne
- question: Quel vecteur dirige la droite d’équation $ax + by + c = 0$ ?
- answer: $vec(u)(-b ; a)$
- wrong: $vec(u)(a ; b)$
- wrong: $vec(u)(b ; a)$
- wrong: $vec(u)(a ; c)$
- note: Tout vecteur colinéaire et non nul convient aussi.

## fo-gr-02

- sheet: gr-normal
- question: Quel vecteur est normal à la droite d’équation $ax + by + c = 0$ ?
- answer: $vec(n)(a ; b)$
- wrong: $vec(n)(-b ; a)$
- wrong: $vec(n)(b ; a)$
- wrong: $vec(n)(b ; c)$
- note: Il est orthogonal à $vec(u)(-b ; a)$, qui dirige la droite.

## fo-gr-03

- sheet: gr-equation
- question: Une droite passe par $A(x_A ; y_A)$, et $vec(n)(a ; b)$ lui est normal. Quelle est son équation ?
- answer: $a(x - x_A) + b(y - y_A) = 0$
- wrong: $b(x - x_A) - a(y - y_A) = 0$
- wrong: $a(x + x_A) + b(y + y_A) = 0$
- wrong: $x_A(x - a) + y_A(y - b) = 0$
- note: C’est $vec(AM) • vec(n) = 0$, écrit avec les coordonnées.

## fo-gr-04

- sheet: gr-equation
- question: Quel vecteur est normal à la médiatrice de $[AB]$ ?
- answer: $vec(AB)$
- wrong: un vecteur orthogonal à $vec(AB)$
- wrong: le vecteur qui va de $A$ au centre du repère
- wrong: $vec(0)$
- note: La médiatrice passe aussi par le milieu de $[AB]$.

## fo-gr-05

- sheet: gr-positions
- question: $vec(n)(a ; b)$ et $vec(n')(a' ; b')$ sont normaux à $d$ et à $d'$. Quand $d$ et $d'$ sont-elles perpendiculaires ?
- answer: quand $aa' + bb' = 0$
- wrong: quand $ab' - ba' = 0$
- wrong: quand $aa' - bb' = 0$
- wrong: quand $ab' + ba' = 0$
- note: C’est le produit scalaire des deux vecteurs normaux.

## fo-gr-06

- sheet: gr-positions
- question: $vec(n)(a ; b)$ et $vec(n')(a' ; b')$ sont normaux à $d$ et à $d'$. Quand $d$ et $d'$ sont-elles parallèles ?
- answer: quand $ab' - ba' = 0$
- wrong: quand $aa' + bb' = 0$
- wrong: quand $ab' + ba' = 0$
- wrong: quand $aa' - bb' = 0$
- note: Les deux vecteurs normaux sont alors colinéaires.

## fo-gr-07

- sheet: gr-positions
- question: Les pentes de $d$ et de $d'$ sont $m$ et $m'$. Quand sont-elles perpendiculaires ?
- answer: quand $mm' = -1$
- wrong: quand $mm' = 1$
- wrong: quand $m = m'$
- wrong: quand $m + m' = 0$
- note: Dans un repère orthonormé seulement.

## fo-gr-08

- sheet: gr-projete
- question: $H$ est le projeté orthogonal de $A$ sur $d$. Quelles sont les deux conditions que vérifie $H$ ?
- answer: $H$ est sur $d$, et $vec(AH)$ est normal à $d$
- wrong: $H$ est sur $d$, et $vec(AH)$ dirige $d$
- wrong: $H$ est sur $d$, et $AH = 1$
- wrong: $H$ n’est pas sur $d$, et $vec(AH)$ est normal à $d$
- note: $AH$ est la distance de $A$ à $d$.

## fo-gr-09

- sheet: gr-cercle
- question: Quelle est l’équation du cercle de centre $Ω(a ; b)$ et de rayon $r$ ?
- answer: $(x - a)^2 + (y - b)^2 = r^2$
- wrong: $(x - a)^2 + (y - b)^2 = r$
- wrong: $(x + a)^2 + (y + b)^2 = r^2$
- wrong: $(x - a) + (y - b) = r$
- note: C’est $ΩM^2 = r^2$, écrit avec les coordonnées.

## fo-gr-10

- sheet: gr-cercle
- question: Quel est le centre du cercle d’équation $(x + a)^2 + (y - b)^2 = r^2$ ?
- answer: $(-a ; b)$
- wrong: $(a ; b)$
- wrong: $(a ; -b)$
- wrong: $(-a ; -b)$
- note: $x + a = x - (-a)$.

## fo-gr-11

- sheet: gr-reconnaitre
- name: Début d’un carré, pour trouver le centre
- left: x^2 - 2ax
- answer: (x - a)^2 - a^2
- gap: (x - a)^2 - …
- fill: a^2
- wrong: (x - a)^2 + a^2
- wrong: (x - 2a)^2 - 4a^2
- wrong: (x - a)^2
- note: On prend la moitié du nombre devant $x$.

## fo-gr-12

- sheet: gr-reconnaitre
- question: $(x - a)^2 + (y - b)^2 = k$ est l’équation d’un cercle. Que sait-on de $k$, et du rayon ?
- answer: $k > 0$, et le rayon est $√k$
- wrong: $k > 0$, et le rayon est $k$
- wrong: $k < 0$, et le rayon est $-k$
- wrong: $k = 0$, et le rayon est 1
- note: Si $k = 0$, c’est un point. Si $k < 0$, aucun point ne convient.

## fo-gr-13

- sheet: gr-tangente
- question: $A$ est un point d’un cercle de centre $Ω$. Quel vecteur est normal à la tangente en $A$ ?
- answer: $vec(ΩA)$
- wrong: un vecteur orthogonal à $vec(ΩA)$
- wrong: le vecteur de coordonnées $(1 ; 0)$
- wrong: $vec(0)$
- note: La tangente est perpendiculaire au rayon.

## fo-gr-14

- sheet: gr-tangente
- question: Quel est le centre du cercle de diamètre $[AB]$, et quel est son rayon ?
- answer: le milieu de $[AB]$, et $AB/2$
- wrong: le milieu de $[AB]$, et $AB$
- wrong: le point $A$, et $AB$
- wrong: le point $A$, et $AB/2$
- note: Un point $M$ est sur ce cercle quand $vec(MA) • vec(MB) = 0$.
