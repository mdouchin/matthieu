---
skill: ex-equ
sheet: exp-equations
---

# Équations et inéquations

## ex-equ-01

- level: bases
- draw: a = 2..6 ; x = -5..6 ; b = -9..9
- let: c = a*x + b
- where: x ≠ 0 ; b ≠ 0 ; c ≠ 0 ; c ≠ 1
- question: Résolvez $e^({a}x + {b}) = e^({c})$.
- expect: set
- answer: {x}
- wrong: {(c + b)/a}
- wrong: {c - b}
- wrong: ∅
- hint: Deux exponentielles sont égales quand leurs exposants sont égaux.
- solution: Deux exponentielles sont égales quand leurs exposants sont égaux :
- solution: ${a}x + {b} = {c}$
- solution: ${a}x = {c - b}$
- solution: $x = {x}$

## ex-equ-02

- level: bases
- draw: a = 2..8 ; b = -12..12 ; t = 0 | 1
- where: b ≠ 0 ; t ≠ b
- question: Résolvez $e^({a}x + {b}) = {if: t = 0 | 1 | e}$.
- expect: set
- answer: {(t - b)/a}
- wrong: {(t + b)/a}
- wrong: {(1 - t - b)/a}
- wrong: ∅
- hint: {if: t = 0 | $1 = e^0$. | $e = e^1$.}
- solution: On écrit {if: t = 0 | $1 = e^0$ | $e = e^1$}, puis on compare les exposants :
- solution: ${a}x + {b} = {t}$
- solution: ${a}x = {t - b}$
- solution: $x = {(t - b)/a}$

## ex-equ-03

- level: bases
- draw: k = -5..5 ; m = 1..6
- where: k ≠ 0
- question: Combien de solutions l’équation $e^x + {m} = {m + k}$ a-t-elle ?
- expect: number
- answer: {if: k > 0 | 1 | 0}
- wrong: {if: k > 0 | 0 | 1}
- wrong: 2
- hint: Isolez $e^x$, et pensez à son signe.
- solution: On isole l’exponentielle : $e^x = {k}$.
- solution: {if: k > 0 | La fonction exponentielle est croissante, et prend toutes les valeurs de $]0 ; +∞[$ : elle prend la valeur {k} une seule fois. | Une exponentielle est strictement positive : elle ne vaut jamais ${k}$.}
- solution: Il y a {if: k > 0 | une solution | 0 solution}.

## ex-equ-04

- level: methodes
- draw: r = -5..4 ; d = 1..6
- let: s = r + d
- where: r ≠ 0 ; s ≠ 0 ; r + s ≠ 0
- question: Résolvez $e^(x^2) = e^({r + s}x + {-r*s})$.
- expect: set
- answer: {r} ; {s}
- wrong: {-r} ; {-s}
- wrong: {r}
- wrong: {r + s} ; {-r*s}
- hint: Écrivez l’égalité des exposants : c’est une équation du second degré.
- solution: On compare les exposants :
- solution: $x^2 = {r + s}x + {-r*s}$
- solution: $x^2 + {-r-s}x + {r*s} = 0$
- solution: $Δ = ({-r-s})^2 - 4 × ({r*s}) = {d^2}$
- solution: $x = ({r+s} - {d})/2 = {r}$ ou $x = ({r+s} + {d})/2 = {s}$

## ex-equ-05

- level: methodes
- draw: a = 2..6 ; b = -12..12 ; k = 2..5
- where: b ≠ 0
- question: Résolvez $({a}x + {b})e^({k}x) = 0$.
- expect: set
- answer: {-b/a}
- wrong: {-b/a} ; 0
- wrong: {b/a}
- wrong: 0
- hint: L’un des deux facteurs ne s’annule jamais.
- solution: Un produit est nul quand l’un de ses facteurs est nul.
- solution: $e^({k}x)$ n’est jamais nul, donc ${a}x + {b} = 0$.
- solution: $x = {-b/a}$

## ex-equ-06

- level: methodes
- draw: a = -6..6 ; x = -5..5 ; b = -8..8 ; t = 0 | 1
- let: c = a*x + b ; u = a*(2*t - 1)
- where: abs(a) > 1 ; x ≠ 0 ; b ≠ 0 ; c ≠ 0 ; c ≠ 1
- question: Résolvez $e^({a}x + {b}) {if: t = 0 | ≤ | ≥} e^({c})$.
- expect: interval
- answer: {if: u > 0 | [{x} ; +∞[ | ]-∞ ; {x}]}
- wrong: {if: u > 0 | ]-∞ ; {x}] | [{x} ; +∞[}
- wrong: {if: u > 0 | ]{x} ; +∞[ | ]-∞ ; {x}[}
- wrong: {if: u > 0 | [{-x} ; +∞[ | ]-∞ ; {-x}]}
- hint: L’exponentielle garde l’ordre. Attention en divisant par ${a}$.
- solution: L’exponentielle est strictement croissante : l’inégalité est la même entre les exposants.
- solution: ${a}x + {b} {if: t = 0 | ≤ | ≥} {c}$
- solution: ${a}x {if: t = 0 | ≤ | ≥} {c - b}$
- solution: On divise par ${a}$, qui est {if: a > 0 | positif : l’ordre ne change pas. | négatif : l’ordre change.}
- solution: $x {if: u > 0 | ≥ | ≤} {x}$
- solution: $S = {if: u > 0 | [{x} ; +∞[ | ]-∞ ; {x}]}$

## ex-equ-07

- level: defis
- draw: a = -5..5 ; b = -5..5 ; k = 1..9
- where: a ≠ b ; a ≠ 0 ; a ≠ 1 ; b ≠ 0
- question: Résolvez $(e^x - e^({a}))(x + {-b})(e^x + {k}) = 0$.
- expect: set
- answer: {a} ; {b}
- wrong: {a} ; {-b}
- wrong: {a} ; {b} ; {-k}
- wrong: {b}
- hint: Étudiez chaque facteur. L’un d’eux est toujours positif.
- solution: Un produit est nul quand l’un de ses facteurs est nul.
- solution: $e^x - e^({a}) = 0$ donne $e^x = e^({a})$, donc $x = {a}$.
- solution: $x + {-b} = 0$ donne $x = {b}$.
- solution: $e^x + {k}$ est plus grand que {k} : il n’est jamais nul.
- solution: $x = {min(a;b)}$ ou $x = {max(a;b)}$

## ex-equ-08

- level: defis
- draw: k = 2..9 ; a = -4..5
- where: a ≠ 0
- question: Résolvez $(e^(x + {-a}))^2 + {k - 1}e^(x + {-a}) - {k} = 0$.
- expect: set
- answer: {a}
- wrong: {a} ; {-k}
- wrong: {a + 1}
- wrong: {-a}
- hint: Posez $X = e^(x + {-a})$.
- solution: On pose $X = e^(x + {-a})$ : $X^2 + {k - 1}X - {k} = 0$.
- solution: $Δ = {k - 1}^2 - 4 × (-{k}) = {(k + 1)^2}$
- solution: Les solutions sont $(-{k - 1} + {k + 1})/2 = 1$ et $(-{k - 1} - {k + 1})/2 = {-k}$.
- solution: $X$ est une exponentielle, donc $X > 0$ : on ne garde que $X = 1$.
- solution: $e^(x + {-a}) = e^0$, donc $x + {-a} = 0$.
- solution: $x = {a}$

## ex-equ-09

- level: defis
- draw: r = -5..3 ; d = 2..7 ; t = 0 | 1
- let: s = r + d
- where: r ≠ 0 ; s ≠ 0 ; r + s ≠ 0
- question: Résolvez $e^(x^2 + {r*s}) {if: t = 0 | < | >} e^({r + s}x)$.
- expect: interval
- answer: {if: t = 0 | ]{r} ; {s}[ | ]-∞ ; {r}[ ∪ ]{s} ; +∞[}
- wrong: {if: t = 0 | ]-∞ ; {r}[ ∪ ]{s} ; +∞[ | ]{r} ; {s}[}
- wrong: {if: t = 0 | ]{-s} ; {-r}[ | ]-∞ ; {-s}[ ∪ ]{-r} ; +∞[}
- wrong: {if: t = 0 | [{r} ; {s}] | ]-∞ ; {r}] ∪ [{s} ; +∞[}
- hint: Comparez les exposants, puis étudiez le signe d’un trinôme.
- solution: L’exponentielle est strictement croissante : elle garde l’ordre.
- solution: $x^2 + {r*s} {if: t = 0 | < | >} {r + s}x$
- solution: $x^2 + {-r-s}x + {r*s} {if: t = 0 | < | >} 0$
- solution: $Δ = ({-r-s})^2 - 4 × ({r*s}) = {d^2}$ : les racines sont ${r}$ et ${s}$.
- solution: Le coefficient de $x^2$ est positif : le trinôme est {if: t = 0 | négatif entre les racines | positif à l’extérieur des racines}.
- solution: $S = {if: t = 0 | ]{r} ; {s}[ | ]-∞ ; {r}[ ∪ ]{s} ; +∞[}$
