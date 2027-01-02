---
level: bases
---

# Formules à connaître

## fo-su-01

- sheet: arithmetique
- name: Suite arithmétique de raison $r$
- left: u_(n+1)
- answer: u_n + r
- gap: u_n + …
- fill: r
- gap: u_n … r
- fill: +
- wrong: u_n × r
- wrong: u_n + nr
- wrong: u_0 + r
- note: On ajoute la même raison à chaque étape.
- situation: La première rangée d’un théâtre a 20 places. Chaque rangée a 3 places de plus que la précédente. On note $p_n$ le nombre de places de la rangée $n$. Quelle relation est juste ?
- right: $p_(n+1) = p_n + 3$
- trap: $p_(n+1) = 3p_n$
- trap: $p_(n+1) = p_n + 3n$
- trap: $p_(n+1) = p_n + 20$

## fo-su-02

- sheet: arithmetique-terme
- name: Terme de rang $n$ d’une suite arithmétique de premier terme $u_0$
- left: u_n
- answer: u_0 + nr
- gap: u_0 + …
- fill: nr
- gap: … + nr
- fill: u_0
- wrong: u_0 + (n + 1)r
- wrong: u_0 × r^n
- wrong: u_0 + r
- note: De $u_0$ à $u_n$, on ajoute $n$ fois la raison.
- mistake: u_0 + r
- why: il n’ajoute la raison qu’une fois, au lieu de $n$ fois
- other: il fallait multiplier $u_0$ par la raison
- other: il fallait partir de $u_1$
- situation: Un réservoir contient 50 L. On ajoute 8 L chaque minute. Quel volume, en litres, contient-il au bout de $n$ minutes ?
- right: $50 + 8n$
- trap: $50 × 8^n$
- trap: $50n + 8$
- trap: $58n$

## fo-su-03

- sheet: arithmetique-terme
- name: Terme $u_n$ d’une suite arithmétique, à partir de $u_p$
- left: u_n
- answer: u_p + (n - p)r
- gap: u_p + (…)r
- fill: n - p
- gap: … + (n - p)r
- fill: u_p
- wrong: u_p + nr
- wrong: u_p + (n + p)r
- wrong: u_p + (p - n)r
- note: De $u_p$ à $u_n$, il y a $n - p$ pas.
- mistake: u_p + nr
- why: il compte les pas depuis le rang 0, au lieu du rang $p$
- other: il fallait multiplier $u_p$ par $n$
- other: il a oublié d’ajouter 1 au rang

## fo-su-04

- sheet: arithmetique-terme
- name: Raison d’une suite arithmétique, avec deux termes $u_p$ et $u_n$
- left: r
- answer: (u_n - u_p)/(n - p)
- gap: (u_n - u_p)/…
- fill: n - p
- gap: …/(n - p)
- fill: u_n - u_p
- wrong: (n - p)/(u_n - u_p)
- wrong: (u_n - u_p)/n
- wrong: (u_n + u_p)/(n + p)
- note: C’est la pente de la droite où sont les points.

## fo-su-05

- sheet: geometrique
- name: Suite géométrique de raison $q$
- left: u_(n+1)
- answer: q × u_n
- gap: … × u_n
- fill: q
- gap: q … u_n
- fill: ×
- wrong: u_n + q
- wrong: u_n^q
- wrong: q × u_0
- note: On multiplie par la même raison à chaque étape.
- situation: Une vidéo est vue par 200 personnes le premier jour. Chaque jour, le nombre de vues triple. On note $v_n$ le nombre de vues du jour $n$. Quelle relation est juste ?
- right: $v_(n+1) = 3v_n$
- trap: $v_(n+1) = v_n + 3$
- trap: $v_(n+1) = v_n^3$
- trap: $v_(n+1) = 200v_n$

## fo-su-06

- sheet: geometrique-terme
- name: Terme de rang $n$ d’une suite géométrique de premier terme $u_0$
- left: u_n
- answer: u_0 × q^n
- gap: u_0 × …
- fill: q^n
- gap: … × q^n
- fill: u_0
- wrong: u_0 + q^n
- wrong: u_0 × q × n
- wrong: (u_0 × q)^n
- note: De $u_0$ à $u_n$, on multiplie $n$ fois par la raison.
- mistake: u_0 × q × n
- why: il a remplacé une puissance par une multiplication par $n$
- other: il fallait ajouter $q^n$ à $u_0$
- other: il fallait mettre $u_0$ à la puissance $n$
- situation: Une feuille a une épaisseur de 0,1 mm. À chaque pliage, l’épaisseur double. Quelle est l’épaisseur, en millimètres, après $n$ pliages ?
- right: $0,1 × 2^n$
- trap: $0,1 + 2n$
- trap: $0,2^n$
- trap: $0,2n$

## fo-su-07

- sheet: geometrique-terme
- name: Terme $u_n$ d’une suite géométrique, à partir de $u_p$
- left: u_n
- answer: u_p × q^(n-p)
- gap: u_p × …
- fill: q^(n-p)
- wrong: u_p × q^n
- wrong: u_p × q^(n+p)
- wrong: u_p + q^(n-p)
- note: De $u_p$ à $u_n$, on multiplie $n - p$ fois par $q$.

## fo-su-08

- sheet: modeliser
- name: Nombre par lequel on multiplie pour augmenter de $t$ %
- left: q
- answer: 1 + t/100
- gap: 1 + …
- fill: t/100
- gap: … + t/100
- fill: 1
- wrong: t/100
- wrong: 1 - t/100
- wrong: 1 + t
- note: On garde le tout, et on ajoute $t$ centièmes.
- mistake: t/100
- why: il ne garde que la hausse, et oublie la quantité de départ
- other: il fallait diviser $t$ par 10
- other: il fallait retirer 1

## fo-su-09

- sheet: modeliser
- name: Nombre par lequel on multiplie pour diminuer de $t$ %
- left: q
- answer: 1 - t/100
- gap: 1 - …
- fill: t/100
- gap: 1 … t/100
- fill: −
- wrong: t/100
- wrong: 1 + t/100
- wrong: 100 - t
- note: On multiplie par ce qui *reste*.
- situation: Une voiture perd 15 % de sa valeur chaque année. Par quel nombre multiplie-t-on sa valeur tous les ans ?
- right: 0,85
- trap: 0,15
- trap: 1,15
- trap: 85

## fo-su-10

- sheet: somme-arithmetique
- name: Somme des entiers de 1 à $n$
- left: 1 + 2 + ⋯ + n
- answer: n(n + 1)/2
- gap: n(…)/2
- fill: n + 1
- gap: n(n + 1)/…
- fill: 2
- wrong: n(n - 1)/2
- wrong: n(n + 1)
- wrong: (n^2 + 1)/2
- note: On écrit la somme deux fois, en sens contraires : $n$ colonnes valent chacune $n + 1$.
- mistake: n(n + 1)
- why: il a compté la somme deux fois : il faut diviser par 2
- other: il y a $n - 1$ termes, et non $n$
- other: il fallait mettre $n$ au carré

## fo-su-11

- sheet: somme-arithmetique
- name: Somme des termes d’une suite arithmétique, de $u_0$ à $u_n$
- left: u_0 + u_1 + ⋯ + u_n
- answer: (n + 1)(u_0 + u_n)/2
- gap: (…)(u_0 + u_n)/2
- fill: n + 1
- gap: (n + 1)(…)/2
- fill: u_0 + u_n
- wrong: n(u_0 + u_n)/2
- wrong: (n + 1)(u_0 + u_n)
- wrong: (n + 1)(u_0 - u_n)/2
- note: C’est le nombre de termes, multiplié par la moyenne du premier et du dernier.
- mistake: n(u_0 + u_n)/2
- why: il a oublié le terme de rang 0 : il y a $n + 1$ termes
- other: il fallait soustraire $u_0$ et $u_n$
- other: il ne fallait pas diviser par 2

## fo-su-12

- sheet: somme-geometrique
- name: Somme des puissances d’un nombre $q ≠ 1$
- left: 1 + q + ⋯ + q^n
- answer: (1 - q^(n+1))/(1 - q)
- gap: (1 - …)/(1 - q)
- fill: q^(n+1)
- gap: (1 - q^(n+1))/…
- fill: 1 - q
- wrong: (1 - q^n)/(1 - q)
- wrong: (1 - q^(n+1))/(1 + q)
- wrong: (1 - q)/(1 - q^(n+1))
- note: L’exposant est le nombre de termes : de $q^0$ à $q^n$, il y en a $n + 1$.
- mistake: (1 - q^n)/(1 - q)
- why: l’exposant doit être le nombre de termes, $n + 1$
- other: il fallait diviser par $1 + q$
- other: il a inversé le haut et le bas

## fo-su-13

- sheet: somme-geometrique
- name: Somme des termes d’une suite géométrique, de $u_0$ à $u_n$
- left: u_0 + u_1 + ⋯ + u_n
- answer: u_0 × (1 - q^(n+1))/(1 - q)
- gap: … × (1 - q^(n+1))/(1 - q)
- fill: u_0
- wrong: u_0 + (1 - q^(n+1))/(1 - q)
- wrong: u_n × (1 - q^(n+1))/(1 - q)
- wrong: u_0 × (1 - q^n)/(1 - q)
- note: On met $u_0$ en facteur dans chaque terme $u_0 × q^k$.

## fo-su-14

- sheet: sens-variation
- question: Pour savoir si une suite est croissante, quel signe étudie-t-on ?
- answer: celui de $u_(n+1) - u_n$
- wrong: celui de $u_n$
- wrong: celui de $u_(n+1) + u_n$
- wrong: celui de $u_n - u_0$, pour un seul rang
- note: Si $u_(n+1) - u_n ≥ 0$ pour tout $n$, chaque terme est plus grand que le précédent, ou égal.

## fo-su-15

- sheet: sens-variation
- question: Une suite géométrique a un premier terme positif et une raison $q > 1$. Quel est son sens de variation ?
- answer: croissante
- wrong: décroissante
- wrong: ni croissante, ni décroissante
- wrong: on ne peut pas savoir
- note: Multiplier un nombre positif par $q > 1$ l’agrandit. Avec un premier terme négatif, ce serait le contraire.

## fo-su-16

- sheet: limite
- question: Quelle est la limite de $q^n$ quand $0 < q < 1$ ?
- answer: 0
- wrong: $+∞$
- wrong: 1
- wrong: $-∞$
- note: Par exemple, $0,5^n$ vaut 0,5, puis 0,25, puis 0,125… Les termes se rapprochent de 0.

## fo-su-17

- sheet: arithmetique
- question: Comment sont placés les points du nuage d’une suite arithmétique ?
- answer: ils sont alignés
- wrong: ils sont sur une parabole
- wrong: ils sont tous à la même hauteur
- wrong: ils se rapprochent de l’axe horizontal
- note: On monte, ou on descend, du même nombre $r$ à chaque pas : c’est la pente de la droite.

## fo-su-18

- sheet: python-variables
- question: Que fait la ligne `a = a + 1` en Python ?
- answer: elle ajoute 1 à la valeur de `a`
- wrong: elle vérifie si `a` est égal à `a + 1`
- wrong: elle affiche `a + 1`
- wrong: elle provoque une erreur
- note: Python calcule à droite avec l’ancienne valeur, puis range le résultat à gauche.

## fo-su-19

- sheet: python-variables
- question: Comment écrit-on $x^3$ en Python ?
- answer: `x**3`
- wrong: `x^3`
- wrong: `x*3`
- wrong: `3x`
- note: Une étoile pour multiplier, deux étoiles pour une puissance.

## fo-su-20

- sheet: python-boucle
- question: Quelles valeurs `k` prend-il dans `for k in range(5):` ?
- answer: 0, 1, 2, 3, 4
- wrong: 1, 2, 3, 4, 5
- wrong: 0, 1, 2, 3, 4, 5
- wrong: 1, 2, 3, 4
- note: On compte à partir de 0, et 5 n’est pas atteint : il y a bien 5 tours.

## fo-su-21

- sheet: python-boucle
- question: Comment reconnaît-on les lignes répétées par une boucle `for` ?
- answer: elles sont décalées vers la droite
- wrong: elles sont entre guillemets
- wrong: elles contiennent toutes la lettre `k`
- wrong: ce sont toutes les lignes jusqu’à la fin du programme
- note: La première ligne sans décalage n’est exécutée qu’une fois, après la boucle.

## fo-su-22

- sheet: somme-cubes
- question: À quoi est égale la somme $1^3 + 2^3 + ⋯ + n^3$ ?
- answer: $(1 + 2 + ⋯ + n)^2$
- wrong: $(1 + 2 + ⋯ + n)^3$
- wrong: $1^2 + 2^2 + ⋯ + n^2$
- wrong: $3(1 + 2 + ⋯ + n)$
- note: On vérifie avec deux termes : $1^3 + 2^3 = 9$, et $(1 + 2)^2 = 9$.
