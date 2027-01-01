---
skill: va-tab
sheet: etudier
---

# Étudier une fonction

## va-tab-01

- level: bases
- draw: k = 1 | 2 | -1 | -2 ; m = -4..4 ; y = -8..8
- where: m ≠ 0 ; y ≠ 0 ; y ≠ m
- question: $f$ est définie sur $ℝ$, avec $f'(x) = {2*k}(x - {m})$ et $f({m}) = {y}$. Dressez son tableau de variations.
- expect: table
- answer: table: -∞ ; {m} ; +∞ | {if: k > 0 | - 0 + | + 0 -} | {if: k > 0 | ↘ {y} ↗ | ↗ {y} ↘}
- wrong: table: -∞ ; {m} ; +∞ | {if: k > 0 | + 0 - | - 0 +} | {if: k > 0 | ↗ {y} ↘ | ↘ {y} ↗}
- wrong: table: -∞ ; {-m} ; +∞ | {if: k > 0 | - 0 + | + 0 -} | {if: k > 0 | ↘ {y} ↗ | ↗ {y} ↘}
- wrong: table: -∞ ; {y} ; +∞ | {if: k > 0 | - 0 + | + 0 -} | {if: k > 0 | ↘ {m} ↗ | ↗ {m} ↘}
- hint: Cherchez où $f'(x)$ s’annule, puis son signe de chaque côté.
- solution: $f'(x) = 0$ pour $x = {m}$.
- solution: ${2*k}$ est {if: k > 0 | positif : $f'(x)$ est négatif avant ${m}$, et positif après | négatif : $f'(x)$ est positif avant ${m}$, et négatif après}.
- solution: $f$ est donc {if: k > 0 | décroissante, puis croissante | croissante, puis décroissante}.
- solution: table: -∞ ; {m} ; +∞ | {if: k > 0 | - 0 + | + 0 -} | {if: k > 0 | ↘ {y} ↗ | ↗ {y} ↘}

## va-tab-02

- level: methodes
- draw: d = 1 | 2 ; c = -9..9 ; t = 1 | -1
- where: c ≠ 0 ; c ≠ 2*d^3 ; c ≠ -2*d^3
- let: b = -3*t*d^2 ; y = c + 2*t*d^3 ; z = c - 2*t*d^3
- question: Soit $f(x) = {t}x^3 + {b}x + {c}$, définie sur $ℝ$. Dressez son tableau de variations.
- expect: table
- answer: table: -∞ ; {-d} ; {d} ; +∞ | {if: t > 0 | + 0 - 0 + | - 0 + 0 -} | {if: t > 0 | ↗ {y} ↘ {z} ↗ | ↘ {y} ↗ {z} ↘}
- wrong: table: -∞ ; {-d} ; {d} ; +∞ | {if: t > 0 | - 0 + 0 - | + 0 - 0 +} | {if: t > 0 | ↘ {z} ↗ {y} ↘ | ↗ {z} ↘ {y} ↗}
- wrong: table: -∞ ; 0 ; +∞ | {if: t > 0 | - 0 + | + 0 -} | {if: t > 0 | ↘ {c} ↗ | ↗ {c} ↘}
- wrong: table: -∞ ; {d} ; +∞ | {if: t > 0 | - 0 + | + 0 -} | {if: t > 0 | ↘ {z} ↗ | ↗ {z} ↘}
- hint: $f'(x)$ est un trinôme. Factorisez-le avec $a^2 - b^2 = (a - b)(a + b)$. Il faudra une colonne de plus.
- solution: On dérive, puis on factorise :
- solution: $f'(x) = {3*t}x^2 + {b} = {3*t}(x^2 - {d^2}) = {3*t}(x - {d})(x + {d})$
- solution: Les racines de $f'(x)$ sont ${-d}$ et ${d}$. Le coefficient de $x^2$ est {if: t > 0 | positif : $f'(x)$ est négatif entre les racines | négatif : $f'(x)$ est positif entre les racines}.
- solution: On calcule les images :
- solution: $f({-d}) = {t} × ({-d})^3 + ({b}) × ({-d}) + ({c}) = {-t*d^3} + ({-b*d}) + ({c}) = {y}$
- solution: $f({d}) = {t} × {d}^3 + ({b}) × {d} + ({c}) = {t*d^3} + ({b*d}) + ({c}) = {z}$
- solution: table: -∞ ; {-d} ; {d} ; +∞ | {if: t > 0 | + 0 - 0 + | - 0 + 0 -} | {if: t > 0 | ↗ {y} ↘ {z} ↗ | ↘ {y} ↗ {z} ↘}

## va-tab-03

- level: methodes
- draw: r = -3..1 ; d = 2 | 4 ; c = -6..6
- where: r ≠ 0 ; r + d ≠ 0 ; 2*r + d ≠ 0 ; c ≠ 0 ; r + d ≤ 4
- let: s = r + d ; b = -3*(r + s)/2 ; m = 3*r*s ; y = r^3 + b*r^2 + m*r + c ; z = s^3 + b*s^2 + m*s + c
- question: Soit $f(x) = x^3 + {b}x^2 + {m}x + {c}$, définie sur $ℝ$. Dressez son tableau de variations.
- expect: table
- answer: table: -∞ ; {r} ; {s} ; +∞ | + 0 - 0 + | ↗ {y} ↘ {z} ↗
- wrong: table: -∞ ; {r} ; {s} ; +∞ | - 0 + 0 - | ↘ {z} ↗ {y} ↘
- wrong: table: -∞ ; {-s} ; {-r} ; +∞ | + 0 - 0 + | ↗ {y} ↘ {z} ↗
- wrong: table: -∞ ; {s} ; +∞ | - 0 + | ↘ {z} ↗
- hint: Dérivez, cherchez les racines de $f'(x)$, puis son signe. Il faudra une colonne de plus.
- solution: On dérive :
- solution: $f'(x) = 3x^2 + {2*b}x + {m}$
- solution: $Δ = b^2 - 4ac = ({2*b})^2 - 4 × 3 × ({m}) = {4*b^2 - 12*m}$
- solution: $x_1 = ({-2*b} - {3*d})/(2 × 3) = {r}$
- solution: $x_2 = ({-2*b} + {3*d})/(2 × 3) = {s}$
- solution: Le coefficient 3 est positif : $f'(x)$ est négatif entre ${r}$ et ${s}$, positif ailleurs.
- solution: On calcule les images :
- solution: $f({r}) = ({r})^3 + ({b}) × ({r})^2 + ({m}) × ({r}) + ({c}) = {y}$
- solution: $f({s}) = ({s})^3 + ({b}) × ({s})^2 + ({m}) × ({s}) + ({c}) = {z}$
- solution: table: -∞ ; {r} ; {s} ; +∞ | + 0 - 0 + | ↗ {y} ↘ {z} ↗

## va-tab-04

- level: methodes
- draw: a = 1..6 ; k = 1..3
- let: m = k*a^2 ; y = 2*k*a
- question: Soit $f(x) = {k}x + {m}/x$, définie sur $]0 ; +∞[$. Dressez son tableau de variations.
- expect: table
- answer: table: 0 ; {a} ; +∞ | - 0 + | ↘ {y} ↗
- wrong: table: 0 ; {a} ; +∞ | + 0 - | ↗ {y} ↘
- wrong: table: 0 ; {a^2 + 1} ; +∞ | - 0 + | ↘ {y} ↗
- wrong: table: 0 ; {a} ; +∞ | - 0 + | 0 ↘ {y} ↗
- hint: $f'(x) = {k} - {m}/x^2$. La fonction n’est pas définie en 0 : laissez la case vide.
- solution: On dérive, puis on réduit au même dénominateur :
- solution: $f'(x) = {k} - {m}/x^2 = ({k}x^2 - {m})/x^2$
- solution: $f'(x)$ a le signe de ${k}x^2 - {m}$, qui s’annule pour $x^2 = {a^2}$.
- solution: Sur $]0 ; +∞[$, c’est pour $x = {a}$. $f'(x)$ est négatif avant, positif après.
- solution: $f({a}) = {k} × {a} + {m}/{a} = {k*a} + {k*a} = {y}$
- solution: table: 0 ; {a} ; +∞ | - 0 + | ↘ {y} ↗
- solution: Le trait double, sous 0, rappelle que $f(0)$ n’existe pas.

## va-tab-05

- level: defis
- draw: a = 1..5 ; n = 1..5
- let: k = 2*a*n ; c = a^2
- question: Soit $f(x) = ({k}x)/(x^2 + {c})$, définie sur $[0 ; +∞[$. Dressez son tableau de variations.
- expect: table
- answer: table: 0 ; {a} ; +∞ | + 0 - | 0 ↗ {n} ↘
- wrong: table: 0 ; {a} ; +∞ | - 0 + | 0 ↘ {-n} ↗
- wrong: table: 0 ; {c + 1} ; +∞ | + 0 - | 0 ↗ {n} ↘
- wrong: table: 0 ; +∞ | + | 0 ↗
- hint: $(u/v)' = (u'v - uv')/v^2$, et le dénominateur est positif.
- solution: On dérive le quotient :
- solution: $f'(x) = ({k}(x^2 + {c}) - {k}x × 2x)/(x^2 + {c})^2 = ({k*c} - {k}x^2)/(x^2 + {c})^2$
- solution: $f'(x)$ a le signe de ${k*c} - {k}x^2$, qui s’annule pour $x^2 = {c}$.
- solution: Sur $[0 ; +∞[$, c’est pour $x = {a}$. $f'(x)$ est positif avant, négatif après.
- solution: $f(0) = 0$
- solution: $f({a}) = ({k} × {a})/({a}^2 + {c}) = {k*a}/{2*c} = {n}$
- solution: table: 0 ; {a} ; +∞ | + 0 - | 0 ↗ {n} ↘

## va-tab-06

- level: defis
- draw: n = 1..5 ; c = -4..6 ; t = -1 | 1 ; p = 0..2 ; d = 1..3
- where: c ≠ 0
- let: q = p + d ; w = (p + 1)*(q + 1) ; k = t*n*w ; y = c + k/(p + 1) ; z = c + k/(q + 1) ; b = c + k
- question: Soit $f(x) = ({c}x + {b})/(x + 1)$, définie sur $[{p} ; {q}]$. Dressez son tableau de variations.
- expect: table
- answer: table: {p} ; {q} | {if: t > 0 | - | +} | {y} {if: t > 0 | ↘ | ↗} {z}
- wrong: table: {p} ; {q} | {if: t > 0 | + | -} | {z} {if: t > 0 | ↗ | ↘} {y}
- wrong: table: {p} ; {q} | {if: t > 0 | - | +} | {y + 1} {if: t > 0 | ↘ | ↗} {z - 1}
- hint: Le numérateur de $f'(x)$ est un nombre : son signe ne change pas.
- solution: On dérive le quotient, avec $u(x) = {c}x + {b}$ et $v(x) = x + 1$ :
- solution: $f'(x) = ({c}(x + 1) - ({c}x + {b}))/(x + 1)^2 = {c - b}/(x + 1)^2$
- solution: Le dénominateur est positif, et ${c - b}$ est {if: t > 0 | négatif | positif} : $f$ est {if: t > 0 | décroissante | croissante} sur $[{p} ; {q}]$.
- solution: $f({p}) = ({c} × {p} + {b})/({p} + 1) = {c*p + b}/{p + 1} = {y}$
- solution: $f({q}) = ({c} × {q} + {b})/({q} + 1) = {c*q + b}/{q + 1} = {z}$
- solution: table: {p} ; {q} | {if: t > 0 | - | +} | {y} {if: t > 0 | ↘ | ↗} {z}

## va-tab-07

- level: defis
- draw: n = 1..3
- let: k = 3*n ; m = 4*n^2 ; y = -4*n^3
- question: Soit $f(x) = x√x - {k}x$, définie sur $[0 ; +∞[$. On admet que $f'(x) = 3/2√x - {k}$. Dressez son tableau de variations.
- expect: table
- answer: table: 0 ; {m} ; +∞ | - 0 + | 0 ↘ {y} ↗
- wrong: table: 0 ; {m} ; +∞ | + 0 - | 0 ↗ {-y} ↘
- wrong: table: 0 ; {2*n} ; +∞ | - 0 + | 0 ↘ {y} ↗
- wrong: table: 0 ; +∞ | - | 0 ↘
- hint: Résolvez $3/2√x = {k}$, puis élevez au carré.
- solution: On cherche où $f'(x)$ s’annule :
- solution: $3/2√x = {k}$
- solution: $√x = {k} × (2/3) = {2*n}$
- solution: $x = {2*n}^2 = {m}$
- solution: $√x$ est croissante : $f'(x)$ est négatif avant ${m}$, positif après.
- solution: $f(0) = 0$
- solution: $f({m}) = {m} × √{m} - {k} × {m} = {m} × {2*n} - {k*m} = {y}$
- solution: table: 0 ; {m} ; +∞ | - 0 + | 0 ↘ {y} ↗

## va-tab-08

- level: bases
- draw: r = -4..1 ; d = 2..4 ; t = -1 | 1 ; n = 1..3
- let: s = r + d ; v = t*(2*(n - 2)^2 - 1)
- question: Voici le signe de $f'(x)$. Quel est le sens de variation de $f$ sur ${if: n = 1 | ]-∞ ; {r}] | {if: n = 2 | [{r} ; {s}] | [{s} ; +∞[}}$ ?
- figure: table: -∞ ; {r} ; {s} ; +∞ | {if: t > 0 | + 0 - 0 + | - 0 + 0 -} | ? ? ?
- expect: choice
- answer: {if: v > 0 | croissante | décroissante}
- wrong: {if: v > 0 | décroissante | croissante}
- wrong: elle change de sens dans cet intervalle
- solution: On lit le signe de $f'(x)$ sur cet intervalle : {if: v > 0 | plus | moins}.
- solution: $f'(x)$ est {if: v > 0 | positif : $f$ est croissante | négatif : $f$ est décroissante}.

## va-tab-09

- level: bases
- draw: m = 1..5 ; c = -6..9
- let: v = c - m^2
- where: v ≠ 0 ; c ≠ 0
- question: Soit $f(x) = x^2 - {2*m}x + {c}$. On a $f'(x) = 2x - {2*m}$. Un élève a dressé ce tableau : quelle est son erreur ?
- figure: table: -∞ ; {m} ; +∞ | - 0 + | ↘ 0 ↗
- expect: choice
- answer: sur la dernière ligne, il a écrit $f'({m})$ au lieu de $f({m})$
- wrong: les deux flèches sont inversées
- wrong: le signe de $f'(x)$ est inversé
- wrong: $f'(x)$ ne s’annule pas en {m}
- hint: Calculez $f({m})$.
- solution: $f'(x) = 0$ pour $x = {m}$ : la valeur {m}, les signes et les flèches sont justes.
- solution: Sur la dernière ligne, on écrit l’image de {m} par $f$ :
- solution: $f({m}) = {m}^2 - {2*m} × {m} + ({c}) = {v}$
