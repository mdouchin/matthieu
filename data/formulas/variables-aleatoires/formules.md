---
level: bases
---

# Formules à connaître

## fo-al-01

- sheet: al-variable
- question: Comment écrit-on « $X$ vaut au moins $a$ » ?
- answer: $event(X ≥ a)$
- wrong: $event(X ≤ a)$
- wrong: $event(X > a)$
- wrong: $event(X = a)$
- note: « Au moins » compte la valeur $a$.

## fo-al-02

- sheet: al-variable
- question: Que vaut $P(X > a)$ ?
- answer: $1 - P(X ≤ a)$
- wrong: $1 - P(X ≥ a)$
- wrong: $1 - P(X < a)$
- wrong: $P(X ≤ a) - 1$
- note: $event(X > a)$ et $event(X ≤ a)$ sont contraires.

## fo-al-03

- sheet: al-loi
- question: Que vaut la somme $p_1 + p_2 + ⋯ + p_n$ des probabilités d’une loi ?
- answer: $1$
- wrong: $n$
- wrong: $E(X)$
- wrong: $0$
- note: $X$ prend forcément l’une de ses valeurs.

## fo-al-04

- sheet: al-determiner
- question: Comment vérifier la loi que l’on a trouvée ?
- answer: la somme des probabilités doit être 1
- wrong: la somme des valeurs doit être 1
- wrong: les probabilités doivent être égales
- wrong: l’espérance doit être positive
- note: Une somme différente de 1 montre un oubli, ou un résultat compté deux fois.

## fo-al-05

- sheet: al-esperance
- question: $X$ prend les valeurs $x_1$, …, $x_n$ avec les probabilités $p_1$, …, $p_n$. Que vaut $E(X)$ ?
- answer: $p_1x_1 + p_2x_2 + ⋯ + p_nx_n$
- wrong: $(x_1 + x_2 + ⋯ + x_n)/n$
- wrong: $x_1 + x_2 + ⋯ + x_n$
- wrong: $p_1 + p_2 + ⋯ + p_n$
- note: La moyenne simple ne convient que si toutes les probabilités sont égales.

## fo-al-06

- sheet: al-esperance
- question: Que représente l’espérance d’un gain ?
- answer: le gain moyen, sur un très grand nombre de parties
- wrong: le gain le plus probable
- wrong: le plus grand gain possible
- wrong: le gain de la prochaine partie
- note: Ce n’est pas forcément une valeur de $X$.

## fo-al-07

- sheet: al-linearite
- question: Que vaut $E(aX + b)$ ?
- answer: $aE(X) + b$
- wrong: $a(E(X) + b)$
- wrong: $aE(X)$
- wrong: $a^2E(X) + b$
- note: Le nombre $b$ n’est pas multiplié par $a$.

## fo-al-08

- sheet: al-linearite
- question: Que vaut $E(X + Y)$ ?
- answer: $E(X) + E(Y)$
- wrong: $E(X) × E(Y)$
- wrong: $(E(X) + E(Y))/2$
- wrong: $E(X) - E(Y)$
- note: C’est vrai même si $X$ et $Y$ ne sont pas indépendantes.

## fo-al-09

- sheet: al-variance
- question: Quelle est la définition de $V(X)$ ?
- answer: $E((X - E(X))^2)$
- wrong: $E(X - E(X))$
- wrong: $(E(X) - X)^2$
- wrong: $√(E(X))$
- note: C’est la moyenne des carrés des écarts à l’espérance.

## fo-al-10

- sheet: al-variance
- question: Que vaut $σ(X)$ ?
- answer: $√(V(X))$
- wrong: $(V(X))^2$
- wrong: $V(X)/2$
- wrong: $√(E(X))$
- note: L’écart type a la même unité que $X$.

## fo-al-11

- sheet: al-variance
- question: Que vaut $V(aX + b)$ ?
- answer: $a^2V(X)$
- wrong: $aV(X) + b$
- wrong: $a^2V(X) + b$
- wrong: $aV(X)$
- note: Ajouter $b$ décale la loi sans l’étaler.

## fo-al-12

- sheet: al-konig
- question: Quelle est la formule de König-Huygens ?
- answer: $V(X) = E(X^2) - (E(X))^2$
- wrong: $V(X) = (E(X))^2 - E(X^2)$
- wrong: $V(X) = E(X^2) + (E(X))^2$
- wrong: $V(X) = E(X^2) - E(X)$
- note: La moyenne des carrés, moins le carré de la moyenne.

## fo-al-13

- sheet: al-jeu
- question: Quand dit-on qu’un jeu est équitable ?
- answer: quand l’espérance du gain net est nulle
- wrong: quand la probabilité de gagner est $1/2$
- wrong: quand tous les gains sont égaux
- wrong: quand l’espérance du gain net est 1
- note: Le gain net tient compte de la mise.

## fo-al-14

- sheet: al-echantillon
- question: $X$ a pour écart type $σ$. À quelle distance de l’espérance la moyenne d’un échantillon de taille $n$ se trouve-t-elle le plus souvent ?
- answer: à moins de $2σ/√n$
- wrong: à moins de $2σ/n$
- wrong: à moins de $σ × √n$
- wrong: à moins de $2σ$
- note: Il faut quatre fois plus d’observations pour diviser cette distance par 2.
