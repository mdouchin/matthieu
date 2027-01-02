---
skill: tr-mes
sheet: reels-associes
---

# Réels d’un même point

## tr-mes-01

- level: bases
- draw: a = 1/6 | 1/4 | 1/3 | 2/3 | 3/4 | 1/5 | 2/7 ; k = -5..5
- where: k ≠ 0
- let: b = a + k ; h = round(k/2)
- question: Les réels ${pi: a}$ et ${pi: b}$ correspondent-ils au même point du cercle ?
- expect: choice
- answer: {if: 2*h = k | Oui, c’est le même point | Non, les points sont opposés}
- wrong: {if: 2*h = k | Non, les points sont opposés | Oui, c’est le même point}
- hint: Calculez leur différence. Est-ce un nombre entier de tours ?
- solution: On calcule la différence :
- solution: ${pi: b} - {pi: a} = {pi: k}$
- solution: {if: 2*h = k | C’est un multiple de $2π$, donc un nombre entier de tours : c’est le même point. | Ce n’est pas un multiple de $2π$ : il reste un demi-tour. Les points sont opposés.}

## tr-mes-02

- level: bases
- draw: q = 3 | 4 | 5 | 6 ; n = -5..5 ; k = -1 | 1
- where: gcd(n;q) = 1 ; abs(n) < q
- let: a = n/q ; b = a + 2*k
- question: Quel réel de $]-π ; π]$ correspond au même point que ${pi: b}$ ?
- expect: number
- answer: {pi: a}
- wrong: {pi: -a}
- wrong: {pi: a + k}
- wrong: {pi: a - 2*k}
- hint: $2π = {2*q}π/{q}$.
- solution: Un tour mesure $2π = {2*q}π/{q}$. On {if: k > 0 | enlève | ajoute} un tour :
- solution: ${pi: b} {if: k > 0 | - | +} {2*q}π/{q} = {pi: a}$
- solution: ${pi: a}$ est bien entre $-π$ et $π$.

## tr-mes-03

- level: bases
- draw: a = 1/6 | 1/4 | 1/3 | 1/2 | 2/3 | 3/4 | 5/6 | 1/5 | 2/5 | 4/3 | 5/4
- question: Quel réel de $[0 ; 2π[$ correspond au même point que ${pi: -a}$ ?
- expect: number
- answer: {pi: 2 - a}
- wrong: {pi: a}
- wrong: {pi: abs(1 - a)}
- wrong: {pi: 2 + a}
- hint: Ajoutez un tour.
- solution: ${pi: -a}$ est négatif : on ajoute un tour, $2π$.
- solution: ${pi: -a} + 2π = {pi: 2 - a}$

## tr-mes-04

- level: methodes
- draw: q = 3 | 4 | 5 | 6 | 7 ; n = -6..6 ; k = -7..7
- where: gcd(n;q) = 1 ; abs(n) < q ; abs(k) > 1
- let: a = n/q ; b = a + 2*k
- question: Quel réel de $]-π ; π]$ correspond au même point que ${pi: b}$ ?
- expect: number
- answer: {pi: a}
- wrong: {pi: -a}
- wrong: {pi: a + 1}
- wrong: {pi: a + 2}
- hint: Un tour mesure $2π = {2*q}π/{q}$. Combien de tours y a-t-il dans ${pi: b}$ ?
- solution: Un tour mesure $2π = {2*q}π/{q}$.
- solution: On {if: k > 0 | enlève | ajoute} {abs(k)} tours, soit ${2*q*abs(k)}π/{q}$ :
- solution: ${pi: b} {if: k > 0 | - | +} {2*q*abs(k)}π/{q} = {pi: a}$
- solution: ${pi: a}$ est bien entre $-π$ et $π$.

## tr-mes-05

- level: methodes
- draw: a = 1/6 | 1/4 | 1/3 | 2/3 | 3/4 | 5/6 | 1/5 | 3/5 ; k = 1..3 ; t = -1 | 1
- let: b = a + 2*k*t
- question: Lequel de ces réels correspond au même point que ${pi: a}$ ?
- expect: choice
- answer: ${pi: b}$
- wrong: ${pi: a + 2*k - 1}$
- wrong: ${pi: -a}$
- wrong: ${pi: 1 - a - 2*k}$
- hint: La différence avec ${pi: a}$ doit être un multiple de $2π$.
- solution: On cherche une différence égale à un nombre entier de tours :
- solution: ${pi: b} - {pi: a} = {pi: 2*k*t}$
- solution: C’est {k} tour{if: k > 1 | s}{if: t < 0 | , dans le sens des aiguilles d’une montre} : même point.
- solution: Avec les autres réels, la différence n’est pas un multiple de $2π$.

## tr-mes-06

- level: methodes
- draw: n = 9..50 ; t = -1 | 1
- let: m = t*n ; c = round(cos(π*m/2)) ; s = round(sin(π*m/2)) ; r = m - 4*round((m - 1.5)/4)
- question: Quelles sont les coordonnées du point associé à ${pi: m/2}$ ?
- expect: choice
- answer: $({c} ; {s})$
- wrong: $({-c} ; {-s})$
- wrong: $({s} ; {c})$
- wrong: $({-s} ; {-c})$
- hint: $π/2$ est un quart de tour : enlevez des paquets de 4 quarts de tour.
- solution: $π/2$ est un quart de tour. Ici, on en fait {n}{if: t < 0 | , dans le sens des aiguilles d’une montre}.
- solution: On {if: t > 0 | enlève | ajoute} {abs(m - r)/4} tours complets, soit {abs(m - r)} quarts de tour :
- solution: ${m} {if: t > 0 | - | +} {abs(m - r)} = {r}$
- solution: {if: r = 0 | Il ne reste rien : on est revenu en $I$. | On est au même point qu’après {r} quart{if: r > 1 | s} de tour dans le sens direct.}
- solution: Ses coordonnées sont $({c} ; {s})$.

## tr-mes-07

- level: defis
- draw: p = 8 | 10 | 12 | 16 | 20 ; k = 1..4 ; r = 1..19
- where: r < p ; r ≠ p/2
- let: t = k*p + r ; a = 2*r/p ; b = a - 2*round(a/2 - 0.01)
- question: Une nacelle part de $I$ et fait un tour du cercle trigonométrique en {p} minutes, dans le sens direct. Quel réel de $]-π ; π]$ correspond à sa position après {t} minutes ?
- expect: number
- answer: {pi: b}
- wrong: {pi: -b}
- wrong: {pi: r/p}
- wrong: {if: a > 1 | {pi: a - 1} | {pi: a - 2 + 1}}
- hint: Comptez d’abord les tours complets.
- solution: {t} minutes, c’est {k} tour{if: k > 1 | s} complet{if: k > 1 | s} et {r} minute{if: r > 1 | s} : ${t} = {k} × {p} + {r}$.
- solution: En {r} minute{if: r > 1 | s}, la nacelle avance de :
- solution: ${r}/{p} × 2π = {pi: a}$
- solution: {if: a > 1 | Ce réel dépasse $π$ : on enlève un tour. | Ce réel est déjà entre $-π$ et $π$.}
- solution: ${if: a > 1 | {pi: a} - 2π = {pi: b} | x = {pi: b}}$

## tr-mes-08

- level: defis
- draw: a = 1/6 | 1/4 | 1/3 | 2/3 | 3/4 | 5/4 | 5/3 ; n = 2..8
- question: Combien de réels de l’intervalle $[0 ; {2*n}π]$ correspondent au même point que ${pi: a}$ ?
- expect: number
- answer: {n}
- wrong: {n + 1}
- wrong: {2*n}
- wrong: {n - 1}
- hint: Combien de tours fait-on de $0$ à ${2*n}π$ ?
- solution: De $0$ à ${2*n}π$, on fait ${2*n}/2 = {n}$ tours.
- solution: ${pi: a}$ n’est pas au départ d’un tour. On passe donc une fois par ce point à chaque tour.
- solution: On part de ${pi: a}$ et on ajoute $2π$ à chaque fois, jusqu’à ${pi: a + 2*n - 2}$ : il y a {n} réels.

## tr-mes-09

- level: defis
- draw: a = 1/6 | 1/4 | 1/3 | 2/3 | 3/4 | 5/6 | 2/5 ; m = 1..6
- question: Quel réel de $[{2*m}π ; {2*m + 2}π[$ correspond au même point que ${pi: -a}$ ?
- expect: number
- answer: {pi: 2*m + 2 - a}
- wrong: {pi: 2*m - a}
- wrong: {pi: 2*m + a}
- wrong: {pi: 2*m + 1 - a}
- hint: Ajoutez des tours, un par un, jusqu’à entrer dans l’intervalle.
- solution: On ajoute $2kπ$, avec $k$ entier, jusqu’à entrer dans l’intervalle.
- solution: Avec {m} tour{if: m > 1 | s}, on est encore avant ${2*m}π$. Il en faut {m + 1} :
- solution: ${pi: -a} + {2*m + 2}π = {pi: 2*m + 2 - a}$
