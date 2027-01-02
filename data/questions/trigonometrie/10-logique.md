---
skill: tr-log
sheet: cosinus-sinus
---

# Vrai ou faux

## tr-log-01

- level: bases
- sheet: radian
- draw: n = 1..4 ; m = 0 | 1
- let: v = n - π*(m + 1)/2
- question: Vrai ou faux ? Un angle de {n} radian{if: n > 1 | s} est plus grand qu’un angle {if: m = 0 | droit | plat}.
- expect: choice
- answer: {if: v > 0 | Vrai | Faux}
- wrong: {if: v > 0 | Faux | Vrai}
- hint: Un angle {if: m = 0 | droit mesure $π/2$ | plat mesure $π$} radians.
- solution: Un angle {if: m = 0 | droit mesure $π/2 ≈ 1,57$ | plat mesure $π ≈ 3,14$} radians.
- solution: {n} est plus {if: v > 0 | grand : l’affirmation est vraie | petit : l’affirmation est fausse}.

## tr-log-02

- level: bases
- draw: a = 2..9 ; b = 2..9 ; f = 0 | 1 ; t = -1 | 1
- where: a ≠ b ; gcd(a;b) = 1
- question: Vrai ou faux ? Il existe un réel $x$ tel que ${if: f = 0 | cos | sin}(x) = {t*a/b}$.
- expect: choice
- answer: {if: a < b | Vrai | Faux}
- wrong: {if: a < b | Faux | Vrai}
- hint: Entre quels nombres est toujours compris un {if: f = 0 | cosinus | sinus} ?
- solution: Un {if: f = 0 | cosinus | sinus} est toujours compris entre $-1$ et 1, et prend toutes ces valeurs.
- solution: ${t*a/b}$ {if: a < b | est entre $-1$ et 1 : l’affirmation est vraie | n’est pas entre $-1$ et 1 : l’affirmation est fausse}.

## tr-log-03

- level: methodes
- draw: a = 1/6 | 1/4 | 1/3 | 2/5
- question: Vrai ou faux ? Si $cos(x) = cos({pi: a})$, alors $x = {pi: a}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Cherchez un autre point du cercle qui a la même abscisse.
- solution: Contre-exemple : $x = {pi: -a}$. Son point est symétrique par rapport à l’axe horizontal.
- solution: $cos({pi: -a}) = cos({pi: a})$, et pourtant les deux réels sont différents.
- solution: L’affirmation est fausse.

## tr-log-04

- level: methodes
- sheet: fonctions-cos-sin
- draw: n = 1..4
- question: Vrai ou faux ? Si $a$ et $b$ sont dans {if: n < 3 | $[0 ; π]$ | $[-π/2 ; π/2]$} et si $a < b$, alors {if: n = 1 | $cos(a) < cos(b)$ | {if: n = 2 | $cos(a) > cos(b)$ | {if: n = 3 | $sin(a) < sin(b)$ | $sin(a) > sin(b)$}}}.
- expect: choice
- answer: {if: n = 1 | Faux | {if: n = 4 | Faux | Vrai}}
- wrong: {if: n = 1 | Vrai | {if: n = 4 | Vrai | Faux}}
- hint: Quel est le sens de variation de la fonction sur cet intervalle ?
- solution: {if: n < 3 | Sur $[0 ; π]$, le cosinus est strictement décroissant : il inverse l’ordre, $cos(a) > cos(b)$. | Sur $[-π/2 ; π/2]$, le sinus est strictement croissant : il garde l’ordre, $sin(a) < sin(b)$.}
- solution: L’affirmation est {if: n = 1 | fausse | {if: n = 4 | fausse | vraie}}.

## tr-log-05

- level: methodes
- sheet: valeurs-remarquables
- question: Vrai ou faux ? Pour tous réels $a$ et $b$, $sin(a + b) = sin(a) + sin(b)$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Essayez avec $a = π/6$ et $b = π/3$.
- solution: Contre-exemple avec $a = π/6$ et $b = π/3$ : $a + b = π/2$.
- solution: $sin(π/2) = 1$
- solution: $sin(π/6) + sin(π/3) = 1/2 + √3/2 ≈ 1,37$
- solution: Ces nombres sont différents : l’affirmation est fausse.

## tr-log-06

- level: bases
- sheet: angles-associes
- draw: n = 1..6
- question: Vrai ou faux ? Pour tout réel $x$, {if: n = 1 | $sin(-x) = sin(x)$ | {if: n = 2 | $cos(-x) = cos(x)$ | {if: n = 3 | $cos(π - x) = cos(x)$ | {if: n = 4 | $sin(π - x) = sin(x)$ | {if: n = 5 | $cos(π + x) = -cos(x)$ | $sin(π + x) = sin(x)$}}}}}.
- expect: choice
- answer: {if: n = 2 | Vrai | {if: n = 4 | Vrai | {if: n = 5 | Vrai | Faux}}}
- wrong: {if: n = 2 | Faux | {if: n = 4 | Faux | {if: n = 5 | Faux | Vrai}}}
- hint: Placez les deux points sur le cercle.
- solution: Les deux points sont symétriques par rapport {if: n < 3 | à l’axe horizontal | {if: n < 5 | à l’axe vertical | au centre $O$}}.
- solution: {if: n = 1 | Leurs ordonnées sont opposées : $sin(-x) = -sin(x)$. | {if: n = 2 | Ils ont la même abscisse. | {if: n = 3 | Leurs abscisses sont opposées : $cos(π - x) = -cos(x)$. | {if: n = 4 | Ils ont la même ordonnée. | {if: n = 5 | Leurs abscisses sont opposées. | Leurs ordonnées sont opposées : $sin(π + x) = -sin(x)$.}}}}}
- solution: L’affirmation est {if: n = 2 | vraie | {if: n = 4 | vraie | {if: n = 5 | vraie | fausse}}}.

## tr-log-07

- level: defis
- sheet: relation-trigonometrique
- draw: m = 2..4 ; n = 1..3 ; f = 0 | 1
- where: n < m ; gcd(m;n) = 1 ; m + n ≠ 4
- let: c = m^2 + n^2 ; a = m^2 - n^2 ; b = 2*m*n
- question: Vrai ou faux ? Si ${if: f = 0 | sin | cos}(x) = {a/c}$, alors ${if: f = 0 | cos | sin}(x) = {b/c}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: On connaît le carré. Combien de nombres ont ce carré ?
- solution: ${if: f = 0 | cos^2(x) = 1 - sin^2(x) | sin^2(x) = 1 - cos^2(x)} = 1 - {a^2}/{c^2} = {b^2}/{c^2}$
- solution: Donc ${if: f = 0 | cos | sin}(x)$ vaut ${b/c}$ *ou* ${-b/c}$.
- solution: Sans savoir où est $x$, on ne peut pas choisir : l’affirmation est fausse.

## tr-log-08

- level: defis
- sheet: periode-et-parite
- draw: n = 1..3
- question: Vrai ou faux ? Le nombre $π$ est une période de la fonction {if: n = 1 | $cos(x)$ | {if: n = 2 | $cos^2(x)$ | $sin(2x)$}}.
- expect: choice
- answer: {if: n = 1 | Faux | Vrai}
- wrong: {if: n = 1 | Vrai | Faux}
- hint: Remplacez $x$ par $x + π$, et comparez.
- solution: On remplace $x$ par $x + π$ :
- solution: {if: n = 1 | $cos(x + π) = -cos(x)$ | {if: n = 2 | $cos^2(x + π) = (-cos(x))^2 = cos^2(x)$ | $sin(2(x + π)) = sin(2x + 2π) = sin(2x)$}}
- solution: {if: n = 1 | Le signe change : ce n’est pas une période. L’affirmation est fausse. | On retrouve la même valeur pour tout $x$ : l’affirmation est vraie.}

## tr-log-09

- level: defis
- question: Vrai ou faux ? Si deux réels ont le même cosinus et le même sinus, alors leur différence est un multiple de $2π$.
- expect: choice
- answer: Vrai
- wrong: Faux
- hint: Que dire des deux points du cercle ?
- solution: Le cosinus et le sinus sont les coordonnées du point : les deux réels donnent donc le même point.
- solution: Deux réels donnent le même point quand ils diffèrent d’un nombre entier de tours.
- solution: L’affirmation est vraie. Le cosinus seul, lui, ne suffit pas.

## tr-log-10

- level: methodes
- sheet: relation-trigonometrique
- draw: m = 2..3 ; n = 1..2 ; t = 0 | 1
- where: n < m
- let: c = m^2 + n^2 ; a = m^2 - n^2 ; b = 2*m*n - t
- question: Vrai ou faux ? Il existe un réel $x$ tel que $cos(x) = {a}/{c}$ et $sin(x) = {b}/{c}$.
- expect: choice
- answer: {if: t = 0 | Vrai | Faux}
- wrong: {if: t = 0 | Faux | Vrai}
- hint: Calculez la somme des deux carrés.
- solution: On calcule la somme des carrés :
- solution: $({a}/{c})^2 + ({b}/{c})^2 = {a^2 + b^2}/{c^2}$
- solution: {if: t = 0 | Elle vaut 1 : le point est sur le cercle. L’affirmation est vraie. | Elle devrait valoir 1 : le point n’est pas sur le cercle. L’affirmation est fausse.}
