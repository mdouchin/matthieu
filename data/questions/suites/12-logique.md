---
skill: su-log
sheet: termes
---

# Vrai ou faux

## su-log-01

- level: bases
- question: Vrai ou faux ? $u_(n+1)$ et $u_n + 1$ désignent toujours le même nombre.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Essayez avec $u_n = 2n$.
- solution: $u_(n+1)$ est le terme suivant. $u_n + 1$ est le terme $u_n$, augmenté de 1.
- solution: Avec $u_n = 2n$, on a $u_(n+1) = 2n + 2$, alors que $u_n + 1 = 2n + 1$. L’affirmation est fausse.

## su-log-02

- level: bases
- sheet: arithmetique
- draw: a = 2..9 ; b = 1..9
- question: Vrai ou faux ? La suite $u_n = {b} - {a}n$ est arithmétique.
- expect: choice
- answer: Vrai
- wrong: Faux
- hint: Que vaut $u_(n+1) - u_n$ ?
- solution: On retire {a} à chaque étape : $u_(n+1) - u_n = -{a}$.
- solution: L’affirmation est vraie. La raison est négative.

## su-log-03

- level: bases
- sheet: modeliser
- draw: t = 10 | 20 | 30 | 40 | 50
- question: Vrai ou faux ? Une hausse de {t} %, suivie d’une baisse de {t} %, ramène au prix de départ.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Essayez avec un prix de 100 €.
- solution: On multiplie par {dec: 1 + t/100}, puis par {dec: 1 - t/100} :
- solution: ${dec: 1 + t/100} × {dec: 1 - t/100} = {dec: 1 - t*t/10000}$
- solution: Ce n’est pas 1 : l’affirmation est fausse. Un prix de 100 € finit à {dec: 100 - t*t/100} €.

## su-log-04

- level: bases
- sheet: geometrique
- draw: a = 2..6 ; b = 1..6
- question: Vrai ou faux ? La suite définie par $u_0 = 1$ et $u_(n+1) = {a}u_n + {b}$ est géométrique.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Calculez $u_1$ et $u_2$, puis comparez les quotients.
- solution: $u_1 = {a+b}$ et $u_2 = {a} × {a+b} + {b} = {a*(a+b) + b}$.
- solution: Le premier quotient est ${a+b}/1 = {a+b}$. Le deuxième est ${a*(a+b) + b}/{a+b}$, qui n’est pas égal à {a+b}.
- solution: L’affirmation est fausse.

## su-log-05

- level: methodes
- sheet: sens-variation
- question: Vrai ou faux ? Si $u_0 < u_1 < u_2$, alors la suite $u$ est croissante.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Que sait-on de $u_3$ ?
- solution: On ne sait rien des termes suivants. Par exemple, 1, 2, 3, 0… n’est pas croissante.
- solution: Il faut $u_(n+1) ≥ u_n$ pour *tous* les rangs. L’affirmation est fausse.

## su-log-06

- level: methodes
- sheet: limite
- question: Vrai ou faux ? Toute suite croissante a pour limite $+∞$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Pensez à $4 - 1/n$.
- solution: La suite $4 - 1/n$ est croissante, mais ses termes restent sous 4 : sa limite est 4.
- solution: L’affirmation est fausse.

## su-log-07

- level: methodes
- sheet: geometrique
- draw: a = 2..9
- question: Vrai ou faux ? La suite constante, dont tous les termes valent {a}, est à la fois arithmétique et géométrique.
- expect: choice
- answer: Vrai
- wrong: Faux
- hint: Que faut-il ajouter pour passer d’un terme au suivant ? Par quoi faut-il multiplier ?
- solution: On passe d’un terme au suivant en ajoutant 0 : elle est arithmétique, de raison 0.
- solution: On peut aussi multiplier par 1 : elle est géométrique, de raison 1. L’affirmation est vraie.

## su-log-08

- level: defis
- sheet: sens-variation
- question: Vrai ou faux ? Une suite géométrique de raison $q > 1$ est toujours croissante.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Et si le premier terme est négatif ?
- solution: Avec $u_0 = -1$ et $q = 2$, les termes sont $-1$, $-2$, $-4$… : la suite est décroissante.
- solution: L’affirmation est fausse. Elle serait vraie avec $u_0 > 0$.

## su-log-09

- level: defis
- sheet: somme-geometrique
- question: Vrai ou faux ? Une somme $1 + 1/2 + 1/4 + ⋯ + (1/2)^n$ ne dépasse jamais 2, même avec un million de termes.
- expect: choice
- answer: Vrai
- wrong: Faux
- hint: Écrivez la somme avec la formule.
- solution: La somme vaut $(1 - (1/2)^(n+1))/(1 - 1/2) = 2 - (1/2)^n$.
- solution: On retire toujours un nombre positif à 2 : l’affirmation est vraie.
