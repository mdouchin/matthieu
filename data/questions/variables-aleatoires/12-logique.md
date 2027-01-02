---
skill: al-log
sheet: al-esperance
---

# Vrai ou faux

## al-log-01

- level: bases
- sheet: al-loi
- draw: a = 2..9
- question: Vrai ou faux ? Une variable aléatoire peut prendre la valeur {a}, même si une probabilité ne dépasse jamais 1.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Ce sont les probabilités qui restent entre 0 et 1, pas les valeurs de $X$ : un gain peut être de {a} €.
- solution: L’affirmation est vraie.

## al-log-02

- level: bases
- question: Vrai ou faux ? L’espérance de $X$ est toujours l’une des valeurs que prend $X$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Contre-exemple : pour un dé équilibré, $E(X) = 3,5$, et aucune face ne porte ce nombre.
- solution: L’affirmation est fausse.

## al-log-03

- level: bases
- sheet: al-variable
- draw: a = 2..9
- question: Vrai ou faux ? Le contraire de $event(X ≥ {a})$ est $event(X ≤ {a})$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: La valeur {a} serait dans les deux événements, alors qu’ils doivent s’exclure.
- solution: Le contraire est $event(X < {a})$ : l’affirmation est fausse.

## al-log-04

- level: methodes
- sheet: al-variance
- question: Vrai ou faux ? Une variance peut être négative.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: La variance est une moyenne de *carrés* : chaque terme est positif ou nul.
- solution: L’affirmation est fausse.

## al-log-05

- level: methodes
- sheet: al-jeu
- question: Vrai ou faux ? Dans un jeu équitable, on a une chance sur deux de gagner.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Contre-exemple : perdre 1 € avec la probabilité $3/4$, ou gagner 3 € avec la probabilité $1/4$.
- solution: L’espérance est $-3/4 + 3/4 = 0$ : le jeu est équitable, mais on gagne une fois sur quatre. L’affirmation est fausse.

## al-log-06

- level: methodes
- sheet: al-konig
- question: Vrai ou faux ? Pour toute variable aléatoire, $E(X^2) = (E(X))^2$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: La différence des deux est la variance : $E(X^2) - (E(X))^2 = V(X)$.
- solution: Elle n’est nulle que si $X$ prend toujours la même valeur. L’affirmation est fausse.

## al-log-07

- level: methodes
- sheet: al-linearite
- draw: b = 2..9
- question: Vrai ou faux ? Si l’on ajoute {b} à toutes les valeurs de $X$, l’espérance augmente de {b}.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: $E(X + {b}) = E(X) + {b}$ : toute la loi se décale de {b}, et son point d’équilibre aussi.
- solution: L’affirmation est vraie.

## al-log-08

- level: defis
- sheet: al-variance
- question: Vrai ou faux ? Si $V(X) = 0$, alors $X$ prend toujours la même valeur, avec la probabilité 1.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: La variance est une somme de termes positifs ou nuls. Si elle est nulle, chaque terme est nul.
- solution: Toute valeur qui a une probabilité non nulle est donc égale à $E(X)$. L’affirmation est vraie.

## al-log-09

- level: defis
- draw: a = 2..9
- question: Vrai ou faux ? Si $E(X) = {a}$, alors $P(X ≥ {a})$ est au moins égale à $1/2$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Contre-exemple : $X$ vaut {10*a} avec la probabilité $1/10$, et 0 sinon.
- solution: $E(X) = {10*a} × 1/10 = {a}$, et pourtant $P(X ≥ {a}) = 1/10$. L’affirmation est fausse.

## al-log-10

- level: defis
- sheet: al-echantillon
- draw: n = 100 | 400 | 900
- question: Vrai ou faux ? Pour que $2σ/√n$ soit deux fois plus petit, il suffit de passer de {n} à {2*n} observations.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Il faut que $√n$ soit deux fois plus grand, donc que $n$ soit *quatre* fois plus grand.
- solution: Il faudrait {4*n} observations : l’affirmation est fausse.
