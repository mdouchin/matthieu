---
skill: su-var
sheet: sens-variation
---

# Sens de variation

## su-var-01

- level: bases
- draw: a = -9..9 ; r = -7..7
- where: r ≠ 0 ; a*r < 0
- question: Soit $u_n = {a} + {r}n$. Quel est le sens de variation de cette suite ?
- expect: choice
- answer: {if: r > 0 | croissante | décroissante}
- wrong: {if: r > 0 | décroissante | croissante}
- wrong: ni croissante, ni décroissante
- hint: Que fait-on à chaque étape ?
- solution: C’est une suite arithmétique, de raison ${r}$.
- solution: {if: r > 0 | La raison est positive : la suite est croissante. | La raison est négative : la suite est décroissante.}

## su-var-02

- level: bases
- draw: a = 2..9 ; q = 5 | 7 | 8 | 9 | 11 | 12 | 13 | 15
- question: Soit $u_n = {a} × {dec: q/10}^n$. Quel est le sens de variation de cette suite ?
- expect: choice
- answer: {if: q > 10 | croissante | décroissante}
- wrong: {if: q > 10 | décroissante | croissante}
- wrong: ni croissante, ni décroissante
- hint: Comparez la raison à 1.
- solution: C’est une suite géométrique. Son premier terme, {a}, est positif, et sa raison est {dec: q/10}.
- solution: {if: q > 10 | La raison est plus grande que 1 : la suite est croissante. | La raison est entre 0 et 1 : la suite est décroissante.}

## su-var-03

- level: bases
- draw: a = 1..9
- question: Soit $u_n = n^2 + {a}n$. Calculez $u_(n+1) - u_n$, sous forme réduite.
- expect: sequence
- answer: 2n + {a+1}
- wrong: 2n + 1
- wrong: {a+1}
- wrong: 2n + {a}
- hint: $u_(n+1) = (n + 1)^2 + {a}(n + 1)$.
- solution: On écrit $u_(n+1)$ et on développe :
- solution: $u_(n+1) = (n + 1)^2 + {a}(n + 1) = n^2 + 2n + 1 + {a}n + {a}$
- solution: On soustrait $u_n = n^2 + {a}n$ :
- solution: $u_(n+1) - u_n = 2n + {a+1}$
- solution: C’est positif pour tout $n$ : la suite est croissante.

## su-var-04

- level: methodes
- draw: k = 3..9
- let: a = 2*k
- question: Soit $u_n = n^2 - {a}n$. À partir de quel rang cette suite est-elle croissante ?
- expect: number
- answer: {k}
- wrong: {a}
- wrong: 0
- wrong: {k+1}
- hint: Calculez $u_(n+1) - u_n$, puis cherchez quand c’est positif.
- solution: On calcule la différence :
- solution: $u_(n+1) - u_n = (n + 1)^2 - {a}(n + 1) - (n^2 - {a}n) = 2n - {a-1}$
- solution: Elle est positive quand $2n ≥ {a-1}$, soit $n ≥ {dec: (a-1)/2}$.
- solution: Le premier entier qui convient est {k} : la suite est croissante à partir du rang {k}.

## su-var-05

- level: methodes
- draw: a = 2..9 ; q = 5 | 8 | 12 | 20 | 30
- question: Soit $u_n = {-a} × {dec: q/10}^n$. Quel est le sens de variation de cette suite ?
- expect: choice
- answer: {if: q > 10 | décroissante | croissante}
- wrong: {if: q > 10 | croissante | décroissante}
- wrong: ni croissante, ni décroissante
- hint: Le premier terme est négatif. Calculez $u_1$ et comparez.
- solution: Le premier terme est négatif : $u_0 = {-a}$. La raison est {dec: q/10}.
- solution: Par exemple, $u_1 = {-a} × {dec: q/10} = {dec: -a*q/10}$.
- solution: {if: q > 10 | Avec une raison plus grande que 1, les termes s’éloignent de 0 en restant négatifs : la suite est décroissante. | Avec une raison entre 0 et 1, les termes se rapprochent de 0 en restant négatifs : la suite est croissante.}

## su-var-06

- level: methodes
- draw: a = 2..9 ; b = 1..6 ; s = 1 | -1
- question: Soit $u_n = {if: s = 1 | {a} | {-a}}/(n + {b})$. Quel est le sens de variation de cette suite ?
- expect: choice
- answer: {if: s = 1 | décroissante | croissante}
- wrong: {if: s = 1 | croissante | décroissante}
- wrong: ni croissante, ni décroissante
- hint: Quand $n$ augmente, que devient le dénominateur ?
- solution: Quand $n$ augmente, $n + {b}$ augmente et reste positif. Donc $1/(n + {b})$ diminue.
- solution: {if: s = 1 | On multiplie par {a}, un nombre positif : la suite est décroissante. | On multiplie par $-{a}$, un nombre négatif, ce qui change le sens : la suite est croissante.}

## su-var-07

- level: methodes
- draw: a = 1..9 ; b = 1..5 ; s = 1 | -1
- question: Soit $u_0 = {a}$ et $u_(n+1) = u_n {if: s = 1 | + | -} n^2 {if: s = 1 | + | -} {b}$. Quel est le sens de variation de cette suite ?
- expect: choice
- answer: {if: s = 1 | croissante | décroissante}
- wrong: {if: s = 1 | décroissante | croissante}
- wrong: ni croissante, ni décroissante
- hint: Que vaut $u_(n+1) - u_n$ ?
- solution: On calcule la différence :
- solution: $u_(n+1) - u_n = {if: s = 1 | n^2 + {b} | -n^2 - {b}}$
- solution: {if: s = 1 | Un carré est positif ou nul, donc cette différence est positive : la suite est croissante. | Un carré est positif ou nul, donc cette différence est négative : la suite est décroissante.}

## su-var-08

- level: defis
- draw: a = 3..9
- question: Soit $u_n = n × (1/{a})^n$, pour $n ≥ 1$. Calculez $u_(n+1)/u_n$ en fonction de $n$.
- expect: sequence
- answer: (n + 1)/({a}n)
- wrong: (n + 1)/{a}
- wrong: 1/{a}
- wrong: ({a}(n + 1))/n
- hint: $(1/{a})^(n+1) = (1/{a})^n × 1/{a}$.
- solution: On écrit le quotient, puis on simplifie par $(1/{a})^n$ :
- solution: $u_(n+1)/u_n = ((n + 1) × (1/{a})^n × 1/{a})/(n × (1/{a})^n)$
- solution: $u_(n+1)/u_n = (n + 1)/({a}n)$
- solution: Comme $n + 1 ≤ 2n ≤ {a}n$, ce quotient est plus petit que 1, ou égal. Les termes sont positifs : la suite est décroissante.

## su-var-09

- level: defis
- draw: a = 1..7
- question: Soit $u_n = 1/(n + {a})$. Calculez $u_(n+1) - u_n$, sous la forme d’une seule fraction.
- expect: sequence
- answer: -1/((n + {a})(n + {a+1}))
- wrong: 1/((n + {a})(n + {a+1}))
- wrong: -1/(n + {a})^2
- wrong: 1/(n + {a+1})
- hint: Réduisez au même dénominateur.
- solution: On réduit au même dénominateur :
- solution: $u_(n+1) - u_n = 1/(n + {a+1}) - 1/(n + {a})$
- solution: $u_(n+1) - u_n = (n + {a} - (n + {a+1}))/((n + {a})(n + {a+1})) = -1/((n + {a})(n + {a+1}))$
- solution: Cette différence est négative : la suite est décroissante.
