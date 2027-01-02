---
skill: tr-val
sheet: valeurs-remarquables
---

# Valeurs remarquables

## tr-val-01

- level: bases
- draw: a = 1/6 | 1/4 | 1/3 ; f = 0 | 1
- let: v = round(4*((1 - f)*cos(π*a)^2 + f*sin(π*a)^2))
- question: Donnez la valeur exacte de ${if: f = 0 | cos | sin}({pi: a})$.
- expect: number
- answer: {if: f = 0 | {cos: a} | {sin: a}}
- wrong: {if: v = 1 | √3/2 | 1/2}
- wrong: {if: v = 2 | √3/2 | √2/2}
- wrong: {if: v = 1 | 2 | √{v}}
- hint: {if: f = 0 | Plus l’angle est grand, plus le cosinus est petit. | Plus l’angle est grand, plus le sinus est grand.}
- solution: C’est une valeur à savoir par cœur. On peut la retrouver sur le cercle :
- solution: circle: {pi: a} | drop
- solution: ${if: f = 0 | cos({pi: a}) = {cos: a} | sin({pi: a}) = {sin: a}}$

## tr-val-02

- level: bases
- draw: a = 1/6 | 1/4 | 1/3 ; f = 0 | 1
- question: $x$ est entre $0$ et $π/2$, et ${if: f = 0 | cos(x) = {cos: a} | sin(x) = {sin: a}}$. Quelle est la valeur de $x$ ?
- expect: number
- answer: {pi: a}
- wrong: {if: a = 1/6 | π/3 | π/6}
- wrong: {if: a = 1/4 | π/3 | π/4}
- wrong: π/2
- hint: Cherchez cette valeur dans le tableau des valeurs remarquables.
- solution: Dans le tableau des valeurs remarquables, on lit :
- solution: ${if: f = 0 | cos({pi: a}) = {cos: a} | sin({pi: a}) = {sin: a}}$
- solution: Entre $0$ et $π/2$, c’est le seul réel qui convient : $x = {pi: a}$.

## tr-val-03

- level: bases
- draw: h = 4 | 6 | 8 | 10 | 12 | 14 ; a = 1/6 | 1/4 | 1/3 ; f = 0 | 1
- let: v = round(4*((1 - f)*cos(π*a)^2 + f*sin(π*a)^2)) ; w = 4 - v
- question: Le triangle $ABC$ est rectangle en $B$, avec $AC = {h}$. L’angle en $A$ mesure ${pi: a}$ radians. Calculez la longueur exacte ${if: f = 0 | AB | BC}$.
- figure: plan: 8 5 | shape: 0,5 8,5 8,0 | label: 0,5 w A | label: 8,5 e B | label: 8,0 e C | label: 4,2.5 nw {h}
- expect: number
- answer: {h/2}{if: v = 1 | | √{v}}
- wrong: {if: v = 2 | {h/2} | {h/2}{if: w = 1 | | √{w}}}
- wrong: {h}{if: v = 1 | | √{v}}
- wrong: {h/4}{if: v = 1 | | √{v}}
- hint: $AC$ est l’hypoténuse, et ${if: f = 0 | AB | BC}$ est le côté {if: f = 0 | adjacent | opposé} à l’angle en $A$.
- solution: ${if: f = 0 | AB | BC}$ est le côté {if: f = 0 | adjacent | opposé} à l’angle en $A$ : on multiplie l’hypoténuse par le {if: f = 0 | cosinus | sinus}.
- solution: ${h} × {if: f = 0 | cos | sin}({pi: a}) = {h} × {if: f = 0 | {cos: a} | {sin: a}} = {h/2}{if: v = 1 | | √{v}}$

## tr-val-04

- level: methodes
- draw: a = 2..9 ; b = 2..9 ; n = 1..4
- where: a ≠ b
- question: Calculez ${a}{if: n = 1 | cos(π/3) | {if: n = 2 | sin(π/2) | {if: n = 3 | sin(π/6) | cos(π/2)}}} + {b}{if: n = 1 | sin(π/2) | {if: n = 2 | sin(π/6) | {if: n = 3 | cos(π) | cos(π/3)}}}$.
- expect: number
- answer: {if: n = 1 | {a/2 + b} | {if: n = 2 | {a + b/2} | {if: n = 3 | {a/2 - b} | {b/2}}}}
- wrong: {if: n = 1 | {a/2} | {if: n = 2 | {b/2} | {if: n = 3 | {a/2 + b} | {a + b/2}}}}
- wrong: {a + b}
- wrong: {(a + b)/2}
- hint: Remplacez chaque cosinus ou sinus par sa valeur, puis multipliez.
- solution: {if: n = 1 | $cos(π/3) = 1/2$ et $sin(π/2) = 1$ | {if: n = 2 | $sin(π/2) = 1$ et $sin(π/6) = 1/2$ | {if: n = 3 | $sin(π/6) = 1/2$ et $cos(π) = -1$ | $cos(π/2) = 0$ et $cos(π/3) = 1/2$}}}
- solution: On remplace :
- solution: ${if: n = 1 | {a} × 1/2 + {b} × 1 = {a/2 + b} | {if: n = 2 | {a} × 1 + {b} × 1/2 = {a + b/2} | {if: n = 3 | {a} × 1/2 + {b} × (-1) = {a/2 - b} | {a} × 0 + {b} × 1/2 = {b/2}}}}$

## tr-val-05

- level: methodes
- draw: a = 1/6 | 1/4 | 1/3 ; b = 1/6 | 1/4 | 1/3
- let: v = round(4*cos(π*a)^2) ; w = round(4*sin(π*b)^2) ; n = v*w ; r = √n
- question: Calculez $cos({pi: a}) × sin({pi: b})$.
- expect: number
- answer: {if: isSquare(n) = 1 | {r/4} | √{n}/4}
- wrong: {if: isSquare(n) = 1 | {r/2} | √{n}/2}
- wrong: √{v + w}/4
- wrong: {(v + w)/4}
- hint: On multiplie les numérateurs entre eux, et les dénominateurs entre eux.
- solution: $cos({pi: a}) = {cos: a}$ et $sin({pi: b}) = {sin: b}$.
- solution: On multiplie les deux fractions :
- solution: ${cos: a} × {sin: b} = {if: isSquare(n) = 1 | {r/4} | √{n}/4}$

## tr-val-06

- level: methodes
- draw: a = 1/6 | 1/4 | 1/3 ; f = 0 | 1 ; k = 2 | 4 | 6 | 8 ; m = -5..5
- where: m ≠ 0
- let: v = round(4*((1 - f)*cos(π*a)^2 + f*sin(π*a)^2))
- question: Calculez ${k}{if: f = 0 | cos | sin}^2({pi: a}) + {m}$.
- expect: number
- answer: {k*v/4 + m}
- wrong: {k^2*v/4 + m}
- wrong: {k*v/2 + m}
- wrong: {if: v = 2 | {k + m} | {k*(4 - v)/4 + m}}
- hint: ${if: f = 0 | cos | sin}^2({pi: a})$ est le carré de ${if: f = 0 | cos | sin}({pi: a})$.
- solution: On calcule d’abord le carré :
- solution: ${if: f = 0 | cos | sin}^2({pi: a}) = ({if: f = 0 | {cos: a} | {sin: a}})^2 = {v/4}$
- solution: Puis on remplace :
- solution: ${k} × {v/4} + {m} = {k*v/4 + m}$

## tr-val-07

- level: defis
- draw: l = 2..9 ; v = 1 | 2 | 3
- question: Une rampe rectiligne monte de {l} m. Elle fait un angle de ${if: v = 1 | π/6 | {if: v = 2 | π/4 | π/3}}$ radians avec le sol horizontal. Quelle est la longueur exacte de la rampe, en m ?
- expect: number
- answer: {if: v = 1 | {2*l} | {if: v = 2 | {l}√2 | {2*l}√3/3}}
- wrong: {if: v = 1 | {l/2} | {if: v = 2 | {l}√2/2 | {l}√3/2}}
- wrong: {if: v = 1 | {2*l}√3/3 | {if: v = 2 | {2*l} | {2*l}}}
- wrong: {if: v = 1 | {l}√3 | {if: v = 2 | {2*l}√2 | {2*l}√3}}
- hint: La rampe est l’hypoténuse d’un triangle rectangle. La hauteur est le côté opposé à l’angle.
- solution: La rampe est l’hypoténuse, et la hauteur est le côté opposé à l’angle :
- solution: On note $L$ la longueur de la rampe : ${l} = L × sin({if: v = 1 | π/6 | {if: v = 2 | π/4 | π/3}})$.
- solution: On isole $L$ en divisant par le sinus, ${if: v = 1 | 1/2 | {if: v = 2 | √2/2 | √3/2}}$ :
- solution: $L = {if: v = 1 | {l} × 2 = {2*l} | {if: v = 2 | {l} × 2/√2 = {l}√2 | {l} × 2/√3 = {2*l}√3/3}}$

## tr-val-08

- level: defis
- draw: l = 4 | 6 | 8 | 10 | 12 ; n = 1..3
- question: Une échelle de {l} m est appuyée contre un mur vertical. Son angle avec le sol passe de ${if: n = 3 | π/4 | π/6}$ à ${if: n = 1 | π/4 | π/3}$. De combien de mètres monte le haut de l’échelle ? Donnez la valeur exacte.
- expect: number
- answer: {l/2}({if: n = 1 | √2 - 1 | {if: n = 2 | √3 - 1 | √3 - √2}})
- wrong: {l}({if: n = 1 | √2 - 1 | {if: n = 2 | √3 - 1 | √3 - √2}})
- wrong: {l/2}({if: n = 1 | √3 - √2 | {if: n = 2 | √2 - 1 | √3 - 1}})
- wrong: {l/2}({if: n = 1 | √2 + 1 | {if: n = 2 | √3 + 1 | √3 + √2}})
- hint: L’échelle est l’hypoténuse : calculez la hauteur du haut de l’échelle, avant et après.
- solution: L’échelle est l’hypoténuse, et la hauteur est le côté opposé à l’angle avec le sol.
- solution: Avant : ${l} × sin({if: n = 3 | π/4 | π/6}) = {if: n = 3 | {l/2}√2 | {l/2}}$
- solution: Après : ${l} × sin({if: n = 1 | π/4 | π/3}) = {if: n = 1 | {l/2}√2 | {l/2}√3}$
- solution: On fait la différence, et on met ${l/2}$ en facteur :
- solution: ${if: n = 1 | {l/2}√2 - {l/2} | {if: n = 2 | {l/2}√3 - {l/2} | {l/2}√3 - {l/2}√2}} = {l/2}({if: n = 1 | √2 - 1 | {if: n = 2 | √3 - 1 | √3 - √2}})$

## tr-val-09

- level: defis
- question: Un élève écrit : « $π/3$ est le double de $π/6$, donc $sin(π/3) = 2 × sin(π/6) = 2 × 1/2 = 1$. » Quelle est son erreur ?
- expect: choice
- answer: doubler un angle ne double pas son sinus
- wrong: $π/3$ n’est pas le double de $π/6$
- wrong: $sin(π/6)$ ne vaut pas $1/2$
- wrong: il n’y a pas d’erreur
- hint: Comparez avec la valeur que vous connaissez pour $sin(π/3)$.
- solution: $π/3$ est bien le double de $π/6$, et $sin(π/6) = 1/2$.
- solution: Mais $sin(π/3) = √3/2$, et non 1.
- solution: La hauteur d’un point du cercle n’est pas proportionnelle à l’angle : doubler l’angle ne double pas le sinus.
