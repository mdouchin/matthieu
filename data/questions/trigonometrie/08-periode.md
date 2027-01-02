---
skill: tr-fon
sheet: periode-et-parite
---

# Parité et période

## tr-fon-01

- level: bases
- draw: n = 1..4 ; a = 2..7 ; b = 1..9
- question: La fonction $f(x) = {if: n = 1 | {a}cos(x) + {b} | {if: n = 2 | {a}sin(x) | {if: n = 3 | sin(x) + {b} | -{a}cos(x)}}}$ est-elle paire, impaire, ou ni l’une ni l’autre ?
- expect: choice
- answer: {if: n = 2 | impaire | {if: n = 3 | ni paire ni impaire | paire}}
- wrong: {if: n = 2 | paire | impaire}
- wrong: {if: n = 3 | paire | ni paire ni impaire}
- hint: Remplacez $x$ par $-x$, avec $cos(-x) = cos(x)$ et $sin(-x) = -sin(x)$.
- solution: On remplace $x$ par $-x$ :
- solution: $f(-x) = {if: n = 1 | {a}cos(x) + {b} | {if: n = 2 | -{a}sin(x) | {if: n = 3 | -sin(x) + {b} | -{a}cos(x)}}}$
- solution: {if: n = 2 | $f(-x) = -f(x)$ : la fonction est impaire. | {if: n = 3 | Ce n’est ni $f(x)$ ni $-f(x)$ : la fonction n’est ni paire ni impaire. | $f(-x) = f(x)$ : la fonction est paire.}}

## tr-fon-02

- level: bases
- draw: a = -7..7 ; b = -9..9 ; f = 0 | 1 ; m = 0 | 1
- where: a ≠ 0 ; abs(a) ≠ 1 ; b ≠ 0
- let: d = abs(a)
- question: Quel est le {if: m = 0 | maximum | minimum} de la fonction $f(x) = {a}{if: f = 0 | cos | sin}(x) + {b}$ ?
- expect: number
- answer: {if: m = 0 | {b + d} | {b - d}}
- wrong: {if: m = 0 | {b - d} | {b + d}}
- wrong: {if: m = 0 | 1 | -1}
- wrong: {b}
- hint: ${if: f = 0 | cos | sin}(x)$ prend toutes les valeurs de $-1$ à $1$.
- solution: ${if: f = 0 | cos | sin}(x)$ va de $-1$ à $1$, donc ${a}{if: f = 0 | cos | sin}(x)$ va de ${-d}$ à ${d}$.
- solution: On ajoute ${b}$ :
- solution: ${if: m = 0 | {d} + ({b}) = {b + d} | {-d} + ({b}) = {b - d}}$

## tr-fon-03

- level: bases
- draw: p = 3..8 ; a = 1..7 ; k = 2..6 ; y = -9..9
- where: a < p ; y ≠ 0
- let: x = a + k*p
- question: $f$ est périodique, de période {p}, et $f({a}) = {y}$. Que vaut $f({x})$ ?
- expect: number
- answer: {y}
- wrong: {k*y}
- wrong: {y + k*p}
- wrong: {-y}
- hint: Écrivez {x} avec {a} et un multiple de {p}.
- solution: On enlève des périodes :
- solution: ${x} = {a} + {k} × {p}$
- solution: $f$ a pour période {p}, donc $f({x}) = f({a})$, soit ${y}$.

## tr-fon-04

- level: methodes
- draw: a = 2 | 3 | 4 | 5 | 6 | 8 | 10 | 1/2 | 1/3 | 1/4 ; f = 0 | 1
- question: Quelle est la plus petite période de la fonction ${if: f = 0 | cos | sin}({a}x)$ ?
- expect: number
- answer: {pi: 2/a}
- wrong: {pi: 2*a}
- wrong: {pi: 1/a}
- wrong: 2π
- hint: Le contenu de la parenthèse doit augmenter de $2π$.
- solution: La fonction ${if: f = 0 | cos | sin}(ax)$ a pour plus petite période $2π/a$.
- solution: Ici, $a = {a}$ :
- solution: $2π/({a}) = {pi: 2/a}$
- solution: En effet, quand $x$ augmente de ${pi: 2/a}$, ${a}x$ augmente de $2π$.

## tr-fon-05

- level: methodes
- draw: n = 1..5 ; a = 2..6
- question: La fonction $f(x) = {if: n = 1 | {a}x × sin(x) | {if: n = 2 | {a}x × cos(x) | {if: n = 3 | cos(x) + {a}x^2 | {if: n = 4 | sin(x) + {a}x^3 | sin(x) + {a}cos(x)}}}}$ est-elle paire, impaire, ou ni l’une ni l’autre ?
- expect: choice
- answer: {if: n = 1 | paire | {if: n = 3 | paire | {if: n = 5 | ni paire ni impaire | impaire}}}
- wrong: {if: n = 1 | impaire | {if: n = 3 | impaire | paire}}
- wrong: {if: n = 5 | impaire | ni paire ni impaire}
- hint: Calculez $f(-x)$, sans oublier de changer aussi le $x$ hors de la parenthèse.
- solution: On remplace $x$ par $-x$ partout :
- solution: $f(-x) = {if: n = 1 | {a}(-x) × (-sin(x)) = {a}x × sin(x) | {if: n = 2 | {a}(-x) × cos(x) = -{a}x × cos(x) | {if: n = 3 | cos(x) + {a}(-x)^2 = cos(x) + {a}x^2 | {if: n = 4 | -sin(x) + {a}(-x)^3 = -sin(x) - {a}x^3 | -sin(x) + {a}cos(x)}}}}$
- solution: {if: n = 1 | $f(-x) = f(x)$ : la fonction est paire. | {if: n = 3 | $f(-x) = f(x)$ : la fonction est paire. | {if: n = 5 | Ce n’est ni $f(x)$ ni $-f(x)$ : elle n’est ni paire ni impaire. | $f(-x) = -f(x)$ : la fonction est impaire.}}}

## tr-fon-06

- level: methodes
- draw: a = 1..3 ; b = -2..2 ; f = 0 | 1 ; t = -1 | 1
- where: b ≠ 0 ; a ≠ b ; a ≠ -b ; a + abs(b) < 5
- question: La courbe d’une fonction $f$ est tracée ici. Quelle est l’expression de $f(x)$ ?
- figure: curve: {t*a}{if: f = 0 | cos | sin}(x) + ({b}) | x: -2..4 | y: -5..5 | unit: π/2 | numbers
- expect: choice
- answer: ${t*a}{if: f = 0 | cos | sin}(x) + {b}$
- wrong: ${-t*a}{if: f = 0 | cos | sin}(x) + {b}$
- wrong: ${t*a}{if: f = 0 | sin | cos}(x) + {b}$
- wrong: ${b}{if: f = 0 | cos | sin}(x) + {t*a}$
- hint: Lisez le maximum et le minimum, puis l’image de 0.
- solution: Le maximum est ${b + a}$ et le minimum est ${b - a}$. Leur milieu est ${b}$ : c’est le nombre ajouté.
- solution: La moitié de l’écart est {a} : c’est le nombre qui multiplie, au signe près.
- solution: {if: f = 0 | L’image de 0 est un {if: t > 0 | maximum | minimum} : c’est un cosinus, multiplié par ${t*a}$. | L’image de 0 est au milieu, et la courbe y {if: t > 0 | monte | descend} : c’est un sinus, multiplié par ${t*a}$.}
- solution: $f(x) = {t*a}{if: f = 0 | cos | sin}(x) + {b}$

## tr-fon-07

- level: defis
- draw: a = 2..9 ; b = -6..9 ; m = 0 | 1
- where: b ≠ 0 ; a ≠ b
- question: Soit $f(x) = a × cos(x) + b$, avec $a > 0$. Le maximum de $f$ est ${b + a}$ et son minimum est ${b - a}$. Trouvez ${if: m = 0 | a | b}$.
- expect: number
- answer: {if: m = 0 | {a} | {b}}
- wrong: {if: m = 0 | {b} | {a}}
- wrong: {if: m = 0 | {2*a} | {2*b}}
- wrong: {b + a}
- hint: Le maximum est $b + a$ et le minimum est $b - a$.
- solution: $cos(x)$ va de $-1$ à $1$, et $a$ est positif : le maximum est $b + a$, et le minimum est $b - a$.
- solution: {if: m = 0 | On les soustrait : $2a$ est l’écart entre les deux. | On les ajoute : $a$ disparaît, et la somme vaut $2b$.}
- solution: ${if: m = 0 | a = ({b + a} - ({b - a}))/2 = {a} | b = ({b + a} + ({b - a}))/2 = {b}}$

## tr-fon-08

- level: defis
- draw: p = 4..9 ; a = 1..4 ; k = 2..5 ; y = 2..9 ; t = -1 | 1
- where: 2*a < p
- let: n = k*p - a
- question: $f$ est {if: t > 0 | paire | impaire} et périodique, de période {p}. On sait que $f({a}) = {y}$. Que vaut $f({n})$ ?
- expect: number
- answer: {t*y}
- wrong: {-t*y}
- wrong: {k*y}
- wrong: {k*p - y}
- hint: Enlevez {k} périodes, puis utilisez la parité.
- solution: On enlève {k} périodes :
- solution: ${n} - {k} × {p} = {-a}$
- solution: Donc $f({n}) = f({-a})$.
- solution: $f$ est {if: t > 0 | paire : $f({-a}) = f({a})$, soit ${y}$ | impaire : $f({-a}) = -f({a})$, soit ${-y}$}.

## tr-fon-09

- level: defis
- draw: n = 3 | 4 | 5 | 6 | 8 | 10 | 12 ; a = 2..5 ; b = 6..12
- question: Dans un port, la hauteur d’eau, en mètres, $x$ heures après minuit est $h(x) = {a}cos(πx/{n}) + {b}$. Combien d’heures s’écoulent entre deux marées hautes ?
- expect: number
- answer: {2*n}
- wrong: {n}
- wrong: {pi: 2*n}
- wrong: {2/n}
- hint: C’est la plus petite période de $h$.
- solution: L’eau retrouve sa hauteur maximale après une période.
- solution: $πx/{n}$ s’écrit $ax$ avec $a = π/{n}$. La période est $2π/a$ :
- solution: $2π × {n}/π = {2*n}$
- solution: Il y a une marée haute toutes les {2*n} heures.
