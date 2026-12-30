---
skill: pb-rep
sheet: epreuves
---

# Épreuves répétées

## pb-rep-01

- level: bases
- draw: r = 2..6 ; b = 2..5
- let: n = r + b
- question: Une urne contient {r} boules rouges et {b} bleues. On tire une boule, on la *remet*, puis on en tire une autre. Quelle est la probabilité d’obtenir deux boules rouges ?
- expect: number
- answer: {r*r/(n*n)}
- wrong: {r*(r-1)/(n*(n-1))}
- wrong: {r/n}
- wrong: {b*b/(n*n)}
- hint: La boule est remise : le second tirage ne dépend pas du premier.
- solution: Avec remise, les deux tirages sont indépendants :
- solution: ${r}/{n} × {r}/{n} = {r*r}/{n*n}{if: gcd(r*r;n*n) > 1 | = {r*r/(n*n)} | }$

## pb-rep-02

- level: bases
- draw: k = 2..6
- let: m = 7 - k
- question: On lance une pièce équilibrée et un dé équilibré. Quelle est la probabilité d’obtenir pile et un résultat supérieur ou égal à {k} ?
- expect: number
- answer: {m/12}
- wrong: {m/6}
- wrong: {m/8}
- wrong: {1/2 + m/6}
- solution: La pièce et le dé sont indépendants. On multiplie :
- solution: $P$(pile) est $1/2$. Le dé a {m} {if: m > 1 | résultats favorables | résultat favorable} sur 6.
- solution: $1/2 × {m}/6 = {m}/12{if: gcd(m;12) > 1 | = {m/12} | }$

## pb-rep-03

- level: methodes
- draw: s = 3..11
- let: m = 6 - abs(s - 7)
- question: On lance deux dés équilibrés. Quelle est la probabilité que la somme des résultats soit égale à {s} ?
- expect: number
- answer: {m/36}
- wrong: {1/11}
- wrong: {(m + 1)/36}
- wrong: {s/36}
- hint: Dessinez un tableau de 6 lignes et 6 colonnes, et comptez les cases.
- solution: Un tableau à double entrée donne $6 × 6 = 36$ couples de même probabilité.
- solution: La somme {s} apparaît dans {m} cases, sur une diagonale.
- solution: La probabilité est ${m}/36{if: gcd(m;36) > 1 | = {m/36} | }$.

## pb-rep-04

- level: methodes
- draw: p = 2..8 ; q = 1..9
- where: p ≠ q ; p ≠ 5 ; p + q ≠ 10
- let: t = p*(10-q) + (10-p)*q
- question: Lina réussit un lancer franc avec la probabilité {dec: p/10}, et Tom avec la probabilité {dec: q/10}. Chacun tire une fois, indépendamment de l’autre. Quelle est la probabilité qu’un seul des deux réussisse ?
- expect: number
- answer: {dec: t/100}
- wrong: {dec: p*(10-q)/100}
- wrong: {dec: p*q/100}
- wrong: {dec: 1-p*q/100}
- hint: Il y a deux cas : Lina seule, ou Tom seul.
- solution: Lina seule réussit : ${dec: p/10} × {dec: 1-q/10} = {dec: p*(10-q)/100}$.
- solution: Tom seul réussit : ${dec: 1-p/10} × {dec: q/10} = {dec: (10-p)*q/100}$.
- solution: On additionne : ${dec: p*(10-q)/100} + {dec: (10-p)*q/100} = {dec: t/100}$.

## pb-rep-05

- level: defis
- draw: k = 2..5
- question: On lance deux dés équilibrés et on garde le plus grand des deux résultats. Quelle est la probabilité qu’il soit égal à {k} ?
- expect: number
- answer: {(2*k-1)/36}
- wrong: {k*k/36}
- wrong: {1/6}
- wrong: {2*k/36}
- hint: Comptez les couples où les deux dés sont au plus égaux à {k}, puis ceux où ils sont au plus égaux à {k-1}.
- solution: Les deux dés sont au plus égaux à {k} dans ${k} × {k} = {k*k}$ cas sur 36.
- solution: Ils sont au plus égaux à {k-1} dans ${k-1} × {k-1} = {(k-1)*(k-1)}$ cas.
- solution: Le plus grand vaut {k} dans ${k*k} - {(k-1)*(k-1)} = {2*k-1}$ cas.
- solution: La probabilité est ${2*k-1}/36{if: gcd(2*k-1;36) > 1 | = {(2*k-1)/36} | }$.

## pb-rep-06

- level: bases
- sheet: bernoulli
- draw: p = 1..9
- where: p ≠ 5
- question: Une épreuve a deux issues : succès, avec la probabilité {dec: p/10}, ou échec. On la répète 3 fois, de façon indépendante. Quelle est la probabilité d’obtenir trois succès ?
- expect: number
- answer: {dec: p*p*p/1000}
- wrong: {dec: 3*p/10}
- wrong: {dec: (10-p)*(10-p)*(10-p)/1000}
- wrong: {dec: p*p/100}
- solution: Un seul chemin convient : succès, succès, succès. On multiplie :
- solution: ${dec: p/10} × {dec: p/10} × {dec: p/10} = {dec: p*p*p/1000}$

## pb-rep-07

- level: bases
- sheet: bernoulli
- draw: n = 2..4
- question: On répète {n} fois la même épreuve à deux issues, succès ou échec. Sur l’arbre, combien de chemins mènent à exactement un succès ?
- expect: number
- answer: {n}
- wrong: 1
- wrong: {2^n}
- wrong: {n + 1}
- hint: Le succès peut arriver à la première épreuve, ou à la deuxième…
- solution: L’unique succès peut être à n’importe laquelle des {n} épreuves : il y a {n} chemins.

## pb-rep-08

- level: methodes
- sheet: bernoulli
- draw: p = 1..9
- where: p ≠ 5
- let: q = 10 - p
- question: On répète 3 fois, de façon indépendante, une épreuve dont la probabilité de succès est {dec: p/10}. Quelle est la probabilité d’obtenir exactement un succès ?
- expect: number
- answer: {dec: 3*p*q*q/1000}
- wrong: {dec: p*q*q/1000}
- wrong: {dec: 3*p*p*q/1000}
- wrong: {dec: p/10}
- hint: Combien de chemins donnent un succès et deux échecs ?
- solution: Trois chemins conviennent : SEE, ESE et EES.
- solution: Chacun a pour probabilité ${dec: p/10} × {dec: q/10} × {dec: q/10} = {dec: p*q*q/1000}$.
- solution: $3 × {dec: p*q*q/1000} = {dec: 3*p*q*q/1000}$

## pb-rep-09

- level: methodes
- sheet: bernoulli
- draw: p = 1..9 ; n = 2..4
- where: p ≠ 5
- let: q = 10 - p
- question: On répète {n} fois, de façon indépendante, une épreuve dont la probabilité de succès est {dec: p/10}. Quelle est la probabilité de n’obtenir aucun succès ?
- expect: number
- answer: {dec: (q/10)^n}
- wrong: {dec: (p/10)^n}
- wrong: {dec: 1-(p/10)^n}
- wrong: {dec: q/10}
- solution: Un échec a pour probabilité $1 - {dec: p/10} = {dec: q/10}$.
- solution: Il faut {n} échecs de suite : on multiplie {n} fois ce nombre.
- solution: $({dec: q/10})^{n} = {dec: (q/10)^n}$

## pb-rep-10

- level: methodes
- sheet: bernoulli
- draw: p = 1..9 ; n = 2..4
- where: p ≠ 5
- let: q = 10 - p
- question: On répète {n} fois, de façon indépendante, une épreuve dont la probabilité de succès est {dec: p/10}. Quelle est la probabilité d’obtenir au moins un succès ?
- expect: number
- answer: {dec: 1-(q/10)^n}
- wrong: {dec: (q/10)^n}
- wrong: {dec: n*p/10}
- wrong: {dec: 1-(p/10)^n}
- hint: Passez par le contraire : aucun succès.
- solution: Le contraire de « au moins un succès » est « aucun succès ».
- solution: La probabilité de n’avoir aucun succès est $({dec: q/10})^{n} = {dec: (q/10)^n}$.
- solution: $1 - {dec: (q/10)^n} = {dec: 1-(q/10)^n}$

## pb-rep-11

- level: defis
- sheet: bernoulli
- draw: p = 1..9
- where: p ≠ 5
- let: q = 10 - p ; k = p*p*q*q
- question: On répète 4 fois, de façon indépendante, une épreuve dont la probabilité de succès est {dec: p/10}. Quelle est la probabilité d’obtenir exactement deux succès ?
- expect: number
- answer: {dec: 6*k/10000}
- wrong: {dec: k/10000}
- wrong: {dec: 4*k/10000}
- wrong: {dec: 2*k/10000}
- hint: Écrivez tous les chemins qui ont deux S et deux E.
- solution: Six chemins conviennent : SSEE, SESE, SEES, ESSE, ESES et EESS.
- solution: Chacun a pour probabilité $({dec: p/10})^2 × ({dec: q/10})^2 = {dec: k/10000}$.
- solution: $6 × {dec: k/10000} = {dec: 6*k/10000}$

## pb-rep-12

- level: defis
- sheet: bernoulli
- draw: p = 1..9
- where: p ≠ 5
- let: q = 10 - p ; k = p*p*p ; m = 3*p*p*q
- question: On répète 3 fois, de façon indépendante, une épreuve dont la probabilité de succès est {dec: p/10}. Quelle est la probabilité d’obtenir au moins deux succès ?
- expect: number
- answer: {dec: (k+m)/1000}
- wrong: {dec: m/1000}
- wrong: {dec: k/1000}
- wrong: {dec: 1-(k+m)/1000}
- hint: Au moins deux, c’est deux ou trois.
- solution: Trois succès : $({dec: p/10})^3 = {dec: k/1000}$.
- solution: Exactement deux succès, trois chemins : $3 × ({dec: p/10})^2 × {dec: q/10} = {dec: m/1000}$.
- solution: On additionne : ${dec: k/1000} + {dec: m/1000} = {dec: (k+m)/1000}$.

## pb-rep-13

- level: bases
- sheet: bernoulli
- draw: p = 1..9
- where: p ≠ 5
- let: q = 10 - p
- question: On répète 3 fois, de façon indépendante, une épreuve dont la probabilité de succès est {dec: p/10}. Quelle est la probabilité d’obtenir, *dans cet ordre*, un succès puis deux échecs ?
- expect: number
- answer: {dec: p*q*q/1000}
- wrong: {dec: 3*p*q*q/1000}
- wrong: {dec: p*p*q/1000}
- wrong: {dec: p*q/100}
- solution: Un seul chemin convient : S, E, E. La probabilité d’un échec est {dec: q/10}.
- solution: ${dec: p/10} × {dec: q/10} × {dec: q/10} = {dec: p*q*q/1000}$

## pb-rep-14

- level: bases
- question: Dans quelle situation les deux épreuves sont-elles indépendantes ?
- expect: choice
- answer: on tire une carte, on la remet, on mélange, puis on en tire une autre
- wrong: on tire une carte, puis une autre, sans remettre la première
- wrong: on choisit deux délégués, l’un après l’autre, dans une classe
- wrong: on tire deux boules en même temps dans une urne
- solution: Quand la carte est remise, le second tirage se fait dans les mêmes conditions que le premier.
- solution: Dans les autres cas, le premier choix change ce qui reste pour le second.
