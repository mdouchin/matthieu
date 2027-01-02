---
id: tr-prb-8
level: defis
skill: tr-prb
sheet: equations-cercle
draw: e = -1 | 1 ; m = -5..6
where: m ≠ 0
let: a = 1/2 - e/6
---

# Un cosinus au carré

On étudie la fonction $f(x) = cos^2(x) + {-e}cos(x) + {m}$, définie sur $ℝ$.

## Question

- sheet: periode-et-parite
- question: Calculez $f(-x)$. Que peut-on dire de $f$ ?
- expect: choice
- answer: elle est paire
- wrong: elle est impaire
- wrong: elle n’est ni paire ni impaire
- hint: $cos(-x) = cos(x)$.
- solution: $cos(-x) = cos(x)$, donc tous les termes gardent leur valeur :
- solution: $f(-x) = cos^2(x) + {-e}cos(x) + {m} = f(x)$
- solution: La fonction est paire. De plus, $f(x + 2π) = f(x)$ : il suffit de l’étudier sur $[0 ; π]$.

## Question

- sheet: canonique
- question: On pose $X = cos(x)$. Mettez $X^2 + {-e}X + {m}$ sous forme canonique.
- expect: choice
- answer: $(X + {-e/2})^2 + {m - 1/4}$
- wrong: $(X + {e/2})^2 + {m - 1/4}$
- wrong: $(X + {-e/2})^2 + {m}$
- wrong: $(X + {-e/2})^2 + {m + 1/4}$
- hint: $X^2 + {-e}X$ est le début du carré $(X + {-e/2})^2$.
- solution: $(X + {-e/2})^2 = X^2 + {-e}X + 1/4$
- solution: Donc $X^2 + {-e}X = (X + {-e/2})^2 - 1/4$.
- solution: On ajoute ${m}$, et ${m} - 1/4 = {m - 1/4}$ :
- solution: $X^2 + {-e}X + {m} = (X + {-e/2})^2 + {m - 1/4}$

## Question

- sheet: cosinus-sinus
- question: D’après la question précédente, $f(x) = (cos(x) + {-e/2})^2 + {m - 1/4}$. Quel est le minimum de $f$ ?
- expect: number
- answer: {m - 1/4}
- wrong: {m}
- wrong: {m - 1}
- wrong: {m + 1/4}
- hint: Un carré est au moins égal à 0. Peut-il être nul ici ?
- solution: Un carré est positif ou nul : $f(x) ≥ {m - 1/4}$.
- solution: Il est nul quand $cos(x) = {e/2}$. C’est possible, car ${e/2}$ est entre $-1$ et 1.
- solution: Le minimum est donc ${m - 1/4}$.

## Question

- question: Ce minimum est atteint quand $cos(x) = {e/2}$. Pour quelle valeur de $x$ dans $[0 ; π]$ ?
- expect: number
- answer: {pi: a}
- wrong: {pi: 1 - a}
- wrong: π/6
- wrong: π/2
- hint: Cherchez cette valeur sur le cercle.
- solution: $cos({pi: a}) = {e/2}$, et c’est la seule solution dans $[0 ; π]$.
- solution: circle: {pi: a} | x: {e/2} | drop
- solution: $x = {pi: a}$

## Question

- sheet: cosinus-sinus
- question: Le carré $(cos(x) + {-e/2})^2$ est le plus grand quand $cos(x)$ est le plus loin possible de ${e/2}$. Quel est le maximum de $f$ ?
- expect: number
- answer: {m + 2}
- wrong: {m}
- wrong: {m + 1}
- wrong: {m + 9/4}
- hint: $cos(x)$ est entre $-1$ et 1. Laquelle de ces deux bornes est la plus loin de ${e/2}$ ?
- solution: $cos(x)$ est entre $-1$ et 1. La borne la plus loin de ${e/2}$ est ${-e}$.
- solution: On remplace $cos(x)$ par ${-e}$ dans $f(x)$ :
- solution: $({-e})^2 + ({-e}) × ({-e}) + {m} = {m + 2}$
