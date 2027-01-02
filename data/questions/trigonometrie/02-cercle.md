---
skill: tr-cer
sheet: cercle-trigonometrique
---

# Lire le cercle

## tr-cer-01

- level: bases
- draw: n = 1..11
- where: gcd(n;6) < 3
- let: a = n/6
- question: Le cercle est partagé en 12 arcs égaux. Quel réel de $[0 ; 2π[$ correspond au point $M$ ?
- figure: circle: M {pi: a} | parts: 12
- expect: number
- answer: {pi: a}
- wrong: {pi: 2 - a}
- wrong: {pi: a/2}
- wrong: {pi: a + 1/6}
- hint: Comptez les arcs de $I$ à $M$, dans le sens direct.
- solution: Chaque arc mesure :
- solution: $2π/12 = π/6$
- solution: De $I$ à $M$, dans le sens direct, on compte {n} arc{if: n > 1 | s} :
- solution: ${n} × π/6 = {pi: a}$

## tr-cer-02

- level: bases
- draw: q = 4 | 6 ; n = 1..5
- where: n < q ; n ≠ q/2
- let: a = n/q
- question: Le cercle est partagé en {2*q} arcs égaux. Quel réel de $]-π ; 0]$ correspond au point $M$ ?
- figure: circle: M {pi: -a} | parts: {2*q}
- expect: number
- answer: {pi: -a}
- wrong: {pi: a}
- wrong: {pi: a - 1}
- wrong: {pi: -a/2}
- hint: Le réel est négatif : partez de $I$ et tournez dans le sens des aiguilles d’une montre.
- solution: Chaque arc mesure :
- solution: $2π/{2*q} = π/{q}$
- solution: De $I$ à $M$, dans le sens des aiguilles d’une montre, on compte {n} arc{if: n > 1 | s} :
- solution: $-{n} × π/{q} = {pi: -a}$

## tr-cer-03

- level: bases
- draw: n = -3..4
- let: c = round(cos(π*n/2)) ; s = round(sin(π*n/2))
- question: Quel point correspond au réel ${pi: n/2}$ ?
- figure: circle: I′ π ; J′ -π/2
- expect: choice
- answer: {if: c = 1 | $I$ | {if: c = -1 | $I'$ | {if: s = 1 | $J$ | $J'$}}}
- wrong: {if: c = 1 | $I'$ | {if: c = -1 | $I$ | {if: s = 1 | $J'$ | $J$}}}
- wrong: {if: c = 1 | $J$ | {if: c = -1 | $J'$ | {if: s = 1 | $I$ | $I'$}}}
- wrong: {if: c = 1 | $J'$ | {if: c = -1 | $J$ | {if: s = 1 | $I'$ | $I$}}}
- hint: $π/2$ est un quart de tour. Un réel négatif tourne vers le bas.
- solution: $π/2$ est un quart de tour.
- solution: {if: n = 0 | Pour $0$, on ne bouge pas : on reste en $I$. | À partir de $I$, on fait {abs(n)} quart{if: abs(n) > 1 | s} de tour {if: n > 0 | dans le sens direct | dans le sens des aiguilles d’une montre}.}
- solution: On arrive en {if: c = 1 | $I$ | {if: c = -1 | $I'$ | {if: s = 1 | $J$ | $J'$}}}.

## tr-cer-04

- level: methodes
- draw: q = 5 | 7 | 8 | 9 | 10 ; n = 1..19
- where: n < 2*q ; gcd(n;q) = 1 ; 2*n ≠ q ; 2*n ≠ 3*q
- let: a = n/q
- question: Entre quels points se trouve le point associé à ${pi: a}$, dans le sens direct ?
- figure: circle: I′ π ; J′ -π/2
- expect: choice
- answer: {if: a < 1/2 | entre $I$ et $J$ | {if: a < 1 | entre $J$ et $I'$ | {if: a < 3/2 | entre $I'$ et $J'$ | entre $J'$ et $I$}}}
- wrong: {if: a < 1/2 | entre $J$ et $I'$ | {if: a < 1 | entre $I'$ et $J'$ | {if: a < 3/2 | entre $J'$ et $I$ | entre $I$ et $J$}}}
- wrong: {if: a < 1/2 | entre $I'$ et $J'$ | {if: a < 1 | entre $J'$ et $I$ | {if: a < 3/2 | entre $I$ et $J$ | entre $J$ et $I'$}}}
- wrong: {if: a < 1/2 | entre $J'$ et $I$ | {if: a < 1 | entre $I$ et $J$ | {if: a < 3/2 | entre $J$ et $I'$ | entre $I'$ et $J'$}}}
- hint: Comparez ${n/q}$ avec $1/2$, 1 et $3/2$.
- solution: ${n/q} {if: round(a;2) = a | = | ≈} {dec: round(a;2)}$, à comparer avec 0,5, puis 1, puis 1,5.
- solution: ${pi: a}$ est donc entre {if: a < 1/2 | $0$ et $π/2$ | {if: a < 1 | $π/2$ et $π$ | {if: a < 3/2 | $π$ et $3π/2$ | $3π/2$ et $2π$}}}.
- solution: Le point est {if: a < 1/2 | entre $I$ et $J$ | {if: a < 1 | entre $J$ et $I'$ | {if: a < 3/2 | entre $I'$ et $J'$ | entre $J'$ et $I$}}}.

## tr-cer-05

- level: methodes
- draw: n = 1..3 ; a = 1/8 | 1/6 | 1/5 | 1/4 | 1/3
- let: b = (n-2)*(n-3)/2*(-a) + (n-1)*(3-n)*(1 - a) + (n-1)*(n-2)/2*(1 + a)
- question: $M$ est associé à ${pi: a}$ et $N$ à ${pi: b}$. Par rapport à quoi ces deux points sont-ils symétriques ?
- expect: choice
- answer: {if: n = 1 | l’axe horizontal | {if: n = 2 | l’axe vertical | le centre $O$}}
- wrong: {if: n = 1 | l’axe vertical | {if: n = 2 | le centre $O$ | l’axe horizontal}}
- wrong: {if: n = 1 | le centre $O$ | {if: n = 2 | l’axe horizontal | l’axe vertical}}
- hint: Faites un dessin. Comparez aussi la somme et la différence des deux réels.
- solution: {if: n = 1 | Les deux réels sont opposés : on tourne autant, mais dans l’autre sens. | {if: n = 2 | La somme des deux réels est $π$ : ${pi: b} = π - {pi: a}$. | La différence est un demi-tour : ${pi: b} = {pi: a} + π$.}}
- solution: circle: M {pi: a} ; N {pi: b}
- solution: Les points sont symétriques par rapport {if: n = 1 | à l’axe horizontal | {if: n = 2 | à l’axe vertical | au centre $O$}}.

## tr-cer-06

- level: methodes
- draw: a = 1/2 | 2/3 | 3/4 | 5/6 | 1 | 5/4 | 4/3 ; b = 1/6 | 1/4 | 1/3 | 3/2 | 5/3
- where: a ≠ b
- question: On part de $I$. On avance de ${pi: a}$ dans le sens direct, puis on recule de ${pi: b}$. À quel réel correspond le point d’arrivée ? Donnez la réponse sans ajouter de tour.
- expect: number
- answer: {pi: a - b}
- wrong: {pi: a + b}
- wrong: {pi: b - a}
- wrong: {pi: (a - b)/2}
- hint: Dans le sens direct, on ajoute. Dans l’autre sens, on retire.
- solution: On calcule avec le même dénominateur, 12 :
- solution: ${pi: a} - {pi: b} = {12*a}π/12 - {12*b}π/12 = {pi: a - b}$

## tr-cer-07

- level: defis
- draw: n = 5 | 8 | 9 | 10 | 12 | 15 | 20 ; k = 2..19
- where: k < n ; k ≠ n/2
- question: On partage le cercle en {n} arcs égaux, à partir de $I$. On numérote les points dans le sens direct : $I$ porte le numéro 0. Quel réel de $[0 ; 2π[$ correspond au point numéro {k} ?
- expect: number
- answer: {pi: 2*k/n}
- wrong: {pi: k/n}
- wrong: {pi: 2*(k - 1)/n}
- wrong: {pi: 2*(k + 1)/n}
- hint: Calculez d’abord la mesure d’un arc.
- solution: Un tour mesure $2π$ : chaque arc mesure :
- solution: $2π/{n}{if: gcd(2;n) = 2 | = {pi: 2/n}}$
- solution: De $I$ au point numéro {k}, il y a {k} arcs :
- solution: ${k} × {pi: 2/n} = {pi: 2*k/n}$

## tr-cer-08

- level: defis
- draw: a = 1/6 | 1/4 | 1/3 | 1/2 | 2/3 ; b = 3/4 | 5/6 | 1 | 5/4 | 4/3 | 3/2 | 5/3 | 11/6
- let: d = b - a
- where: d ≠ 1
- question: $M$ est associé à ${pi: a}$ et $N$ à ${pi: b}$. Quelle est la longueur du plus court des deux arcs qui joignent $M$ et $N$ ?
- expect: number
- answer: {pi: min(d;2 - d)}
- wrong: {pi: max(d;2 - d)}
- wrong: {pi: min(d;2 - d)/2}
- wrong: {pi: a + b}
- hint: Il y a deux chemins de $M$ à $N$. Ensemble, ils font un tour.
- solution: Dans le sens direct, de $M$ à $N$ :
- solution: ${pi: b} - {pi: a} = {pi: d}$
- solution: L’autre chemin est le reste du tour :
- solution: $2π - {pi: d} = {pi: 2 - d}$
- solution: Le rayon vaut 1 : ces angles sont aussi des longueurs. Le plus court arc mesure ${pi: min(d;2 - d)}$.

## tr-cer-09

- level: defis
- draw: p = 8 | 10 | 12 | 15 | 20 | 24 | 30 ; t = 2..29
- where: t < p ; t ≠ p/2
- question: Un point tourne sur le cercle trigonométrique à vitesse constante, dans le sens direct. Il part de $I$ et fait un tour en {p} secondes. Quel réel de $[0 ; 2π[$ correspond à sa position après {t} secondes ?
- expect: number
- answer: {pi: 2*t/p}
- wrong: {pi: t/p}
- wrong: {pi: 2*p/t}
- wrong: {pi: 2 - 2*t/p}
- hint: Quelle part d’un tour a-t-il faite ?
- solution: En {t} secondes, il fait ${t}/{p}$ de tour :
- solution: ${t}/{p} × 2π = {pi: 2*t/p}$

## tr-cer-10

- level: bases
- sheet: cosinus-sinus
- draw: m = 2..4 ; n = 1..3 ; s = -1 | 1 ; t = -1 | 1 ; f = 0 | 1
- where: n < m ; gcd(m;n) = 1 ; m + n ≠ 4
- let: c = m^2 + n^2 ; p = s*(m^2 - n^2)/c ; q = t*2*m*n/c
- question: Le point du cercle trigonométrique associé au réel $x$ est $M({p} ; {q})$. Que vaut ${if: f = 0 | cos | sin}(x)$ ?
- expect: number
- answer: {if: f = 0 | {p} | {q}}
- wrong: {if: f = 0 | {q} | {p}}
- wrong: {if: f = 0 | {-p} | {-q}}
- wrong: {p + q}
- hint: Une des coordonnées est le cosinus, l’autre est le sinus.
- solution: {if: f = 0 | Le cosinus de $x$ est l’abscisse de $M$, sa première coordonnée. | Le sinus de $x$ est l’ordonnée de $M$, sa seconde coordonnée.}
- solution: ${if: f = 0 | cos(x) = {p} | sin(x) = {q}}$

## tr-cer-11

- level: bases
- sheet: cosinus-sinus
- draw: n = -4..8 ; f = 0 | 1
- let: v = round((1 - f)*cos(π*n/2) + f*sin(π*n/2)) ; k = round((n - 1)/4)
- question: Calculez ${if: f = 0 | cos | sin}({pi: n/2})$.
- expect: number
- answer: {v}
- wrong: {if: v = 0 | 1 | 0}
- wrong: {if: v = 0 | -1 | {-v}}
- wrong: {pi: 1/2}
- hint: Trouvez le point sur le cercle, puis lisez {if: f = 0 | son abscisse | son ordonnée}.
- solution: Un quart de tour mesure $π/2$. Ici, on part de $I$ et on fait {abs(n)} quart{if: abs(n) > 1 | s} de tour{if: n < 0 | , dans le sens des aiguilles d’une montre}.
- solution: On arrive au point $({round(cos(π*n/2))} ; {round(sin(π*n/2))})$.
- solution: {if: f = 0 | Le cosinus est l’abscisse | Le sinus est l’ordonnée} : ${if: f = 0 | cos | sin}({pi: n/2}) = {v}$.

## tr-cer-12

- level: bases
- sheet: cosinus-sinus
- draw: n = 0..3
- let: c = sign(cos(π*(2*n + 1)/4)) ; s = sign(sin(π*(2*n + 1)/4))
- question: $x$ est strictement entre ${pi: n/2}$ et ${pi: (n + 1)/2}$. Quels sont les signes de $cos(x)$ et de $sin(x)$ ?
- expect: choice
- answer: $cos(x) {if: c > 0 | > | <} 0$ et $sin(x) {if: s > 0 | > | <} 0$
- wrong: $cos(x) {if: c > 0 | < | >} 0$ et $sin(x) {if: s > 0 | > | <} 0$
- wrong: $cos(x) {if: c > 0 | > | <} 0$ et $sin(x) {if: s > 0 | < | >} 0$
- wrong: $cos(x) {if: c > 0 | < | >} 0$ et $sin(x) {if: s > 0 | < | >} 0$
- hint: Placez un point dans ce quart de cercle.
- solution: On place un point dans ce quart de cercle :
- solution: circle: M {n/2 + 1/5}π | drop
- solution: Il est {if: c > 0 | à droite | à gauche} de l’axe vertical : $cos(x) {if: c > 0 | > | <} 0$.
- solution: Il est {if: s > 0 | au-dessus | en dessous} de l’axe horizontal : $sin(x) {if: s > 0 | > | <} 0$.

## tr-cer-13

- level: methodes
- sheet: cosinus-sinus
- draw: q = 5 | 7 | 8 | 9 | 10 ; n = 1..19 ; f = 0 | 1
- where: n < 2*q ; gcd(n;q) = 1
- let: a = n/q ; v = (1 - f)*cos(π*a) + f*sin(π*a)
- question: Sans calculatrice, donnez le signe de ${if: f = 0 | cos | sin}({pi: a})$.
- expect: choice
- answer: {if: v > 0 | positif | négatif}
- wrong: {if: v > 0 | négatif | positif}
- wrong: il est nul
- hint: Cherchez d’abord dans quel quart de cercle se trouve le point.
- solution: ${pi: a}$ est entre {if: a < 1/2 | $0$ et $π/2$ | {if: a < 1 | $π/2$ et $π$ | {if: a < 3/2 | $π$ et $3π/2$ | $3π/2$ et $2π$}}}.
- solution: circle: M {pi: a} | drop
- solution: {if: f = 0 | L’abscisse | L’ordonnée} du point est {if: v > 0 | positive | négative} : ${if: f = 0 | cos | sin}({pi: a}) {if: v > 0 | > | <} 0$.

## tr-cer-14

- level: methodes
- sheet: cosinus-sinus
- draw: a = 2..7 ; b = -9..9 ; f = 0 | 1
- where: b ≠ 0
- question: Quand $x$ prend toutes les valeurs réelles, quel intervalle décrit ${a}{if: f = 0 | cos | sin}(x) + {b}$ ?
- expect: interval
- answer: [{b - a} ; {b + a}]
- wrong: [-1 ; 1]
- wrong: [{b} ; {b + a}]
- wrong: [{-a} ; {a}]
- hint: Partez de $-1 ≤ {if: f = 0 | cos | sin}(x) ≤ 1$.
- solution: $-1 ≤ {if: f = 0 | cos | sin}(x) ≤ 1$
- solution: On multiplie par {a}, qui est positif :
- solution: $-{a} ≤ {a}{if: f = 0 | cos | sin}(x) ≤ {a}$
- solution: On ajoute ${b}$ :
- solution: ${b - a} ≤ {a}{if: f = 0 | cos | sin}(x) + {b} ≤ {b + a}$
- solution: Toutes ces valeurs sont prises : l’intervalle est $[{b - a} ; {b + a}]$.

## tr-cer-15

- level: methodes
- sheet: cosinus-sinus
- draw: a = 1..8 ; b = 3..9 ; t = -1 | 1 ; k = -5..5 ; f = 0 | 1
- where: a < b ; gcd(a;b) = 1 ; k ≠ 0
- let: p = t*a/b
- question: On sait que ${if: f = 0 | cos | sin}(x) = {p}$. Que vaut ${if: f = 0 | cos | sin}(x + {2*k}π)$ ?
- expect: number
- answer: {p}
- wrong: {-p}
- wrong: {p + 2*k}
- wrong: {1 - p}
- hint: Combien de tours fait-on de plus ?
- solution: ${2*k}π$ correspond à {abs(k)} tour{if: abs(k) > 1 | s} complet{if: abs(k) > 1 | s} : on retrouve le même point du cercle.
- solution: ${if: f = 0 | cos | sin}(x + {2*k}π) = {if: f = 0 | cos | sin}(x) = {p}$

## tr-cer-16

- level: defis
- sheet: cosinus-sinus
- draw: a = 2..6 ; b = -8..8 ; f = 0 | 1
- where: b ≠ 0
- question: Pour quelles valeurs de $m$ existe-t-il un réel $x$ tel que ${a}{if: f = 0 | cos | sin}(x) = m + {-b}$ ?
- expect: interval
- answer: [{b - a} ; {b + a}]
- wrong: [{-a} ; {a}]
- wrong: [{-b - a} ; {a - b}]
- wrong: [-1 ; 1]
- hint: Entre quels nombres est compris ${a}{if: f = 0 | cos | sin}(x)$ ?
- solution: ${if: f = 0 | cos | sin}(x)$ prend toutes les valeurs de $-1$ à $1$. Donc ${a}{if: f = 0 | cos | sin}(x)$ prend toutes les valeurs de ${-a}$ à ${a}$.
- solution: Il faut et il suffit que :
- solution: ${-a} ≤ m + {-b} ≤ {a}$
- solution: ${b - a} ≤ m ≤ {b + a}$
- solution: $S = [{b - a} ; {b + a}]$

## tr-cer-17

- level: defis
- sheet: cosinus-sinus
- draw: n = 1..6 ; f = 0 | 1
- let: v = (1 - f)*cos(n) + f*sin(n)
- question: Ici, l’angle est en radians. Sans calculatrice, donnez le signe de ${if: f = 0 | cos | sin}({n})$.
- expect: choice
- answer: {if: v > 0 | positif | négatif}
- wrong: {if: v > 0 | négatif | positif}
- hint: $π/2 ≈ 1,57$, $π ≈ 3,14$ et $3π/2 ≈ 4,71$.
- solution: On compare avec $π/2 ≈ 1,57$, $π ≈ 3,14$, $3π/2 ≈ 4,71$ et $2π ≈ 6,28$.
- solution: {n} est entre {if: n < 2 | $0$ et $π/2$ | {if: n < 4 | $π/2$ et $π$ | {if: n < 5 | $π$ et $3π/2$ | $3π/2$ et $2π$}}}.
- solution: circle: M {n} | drop
- solution: ${if: f = 0 | cos | sin}({n})$ est {if: v > 0 | positif | négatif}.

## tr-cer-18

- level: defis
- sheet: cosinus-sinus
- draw: m = 2..3 ; n = 1..2 ; s = -1 | 1 ; t = -1 | 1 ; r = 2..9 ; f = 0 | 1
- where: n < m
- let: c = m^2 + n^2 ; p = s*(m^2 - n^2)/c ; q = t*2*m*n/c
- question: $M$ est le point du cercle trigonométrique associé à $x$, avec $cos(x) = {p}$ et $sin(x) = {q}$. La demi-droite [OM) coupe le cercle de centre $O$ et de rayon {r} en $N$. Quelle est l’{if: f = 0 | abscisse | ordonnée} de $N$ ?
- expect: number
- answer: {if: f = 0 | {r*p} | {r*q}}
- wrong: {if: f = 0 | {r*q} | {r*p}}
- wrong: {if: f = 0 | {p} | {q}}
- wrong: {if: f = 0 | {r + p} | {r + q}}
- hint: $N$ est {r} fois plus loin de $O$ que $M$, dans la même direction.
- solution: $OM = 1$ et $ON = {r}$ : on multiplie les coordonnées de $M$ par {r}.
- solution: L’{if: f = 0 | abscisse | ordonnée} de $N$ est donc :
- solution: ${if: f = 0 | {r} × ({p}) = {r*p} | {r} × ({q}) = {r*q}}$
