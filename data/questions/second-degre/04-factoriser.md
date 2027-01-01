---
skill: sd-fac
sheet: factoriser
---

# Factoriser

## sd-fac-01

- level: bases
- draw: k = 2..10
- question: Factorisez $f(x) = x^2 - {k^2}$.
- expect: factored
- answer: (x - {k})(x + {k})
- wrong: (x - {k})^2
- wrong: (x - {k^2})(x + 1)
- wrong: (x + {k})^2
- hint: Pensez à $a^2 - b^2 = (a - b)(a + b)$.
- solution: On reconnaît une différence de deux carrés, avec $a^2 - b^2 = (a - b)(a + b)$ :
- solution: $f(x) = x^2 - {k^2} = x^2 - {k}^2 = (x - {k})(x + {k})$

## sd-fac-02

- level: bases
- draw: a = 2..5 ; t = -1 | 1 ; s = -6..6
- where: s ≠ 0
- question: Factorisez $f(x) = {t*a}x^2 + {-t*a*s}x$.
- expect: factored
- answer: {t*a}x(x - {s})
- wrong: {t*a}x(x + {s})
- wrong: {t*a}(x - {s})
- wrong: x(x - {s})
- hint: $x$ est un facteur commun.
- solution: On cherche le facteur commun : ${t*a}x$.
- solution: $f(x) = {t*a}x^2 + {-t*a*s}x = {t*a}x × x + {t*a}x × ({-s}) = {t*a}x(x - {s})$

## sd-fac-03

- level: bases
- draw: m = -8..8
- where: m ≠ 0 ; abs(m) ≠ 1
- question: Factorisez $f(x) = x^2 - {2*m}x + {m^2}$.
- expect: factored
- answer: (x - {m})^2
- wrong: (x + {m})^2
- wrong: (x - {m})(x + {m})
- wrong: (x - {m^2})(x - 1)
- hint: C’est une identité remarquable.
- solution: On cherche une identité remarquable :
- solution: ${m^2} = {abs(m)}^2$
- solution: ${2*abs(m)}x = 2 × x × {abs(m)}$
- solution: On reconnaît {if: m > 0 | $a^2 - 2ab + b^2 = (a - b)^2$ | $a^2 + 2ab + b^2 = (a + b)^2$}, avec $a = x$ et $b = {abs(m)}$ :
- solution: $f(x) = x^2 - {2*m}x + {m^2} = (x - {m})^2$

## sd-fac-04

- level: methodes
- draw: r = -6..6 ; s = -6..6
- where: r < s ; r * s ≠ 0 ; r + s ≠ 0
- question: Factorisez $f(x) = x^2 - {r+s}x + {r*s}$. Ses racines sont des entiers.
- expect: factored
- answer: (x - {r})(x - {s})
- wrong: (x + {r})(x + {s})
- wrong: (x - {r})(x + {s})
- wrong: (x - {r+s})(x - {r*s})
- hint: Cherchez deux entiers de somme ${r+s}$ et de produit ${r*s}$.
- solution: On cherche deux entiers de somme ${r+s}$ et de produit ${r*s}$ :
- solution: ${r} + ({s}) = {r+s}$
- solution: ${r} × ({s}) = {r*s}$
- solution: Les racines sont ${r}$ et ${s}$, et le coefficient de $x^2$ est 1 :
- solution: $f(x) = x^2 - {r+s}x + {r*s} = (x - {r})(x - {s})$

## sd-fac-05

- level: methodes
- draw: a = 2 | 3 | -1 | -2 ; e = -1 | 1 ; s = -5..5
- where: s ≠ 0 ; abs(s) ≠ 1
- let: b = -a*(e+s) ; c = a*e*s
- question: Factorisez $f(x) = {a}x^2 + {b}x + {c}$, après avoir calculé $f({e})$.
- expect: factored
- answer: {a}(x - {e})(x - {s})
- wrong: (x - {e})(x - {s})
- wrong: {a}(x + {e})(x + {s})
- wrong: {a}(x - {e})(x - {a*s})
- hint: Le produit des racines vaut $c/a$ : vous en connaissez déjà une.
- solution: On calcule $f({e})$ :
- solution: $f({e}) = {a} × ({e})^2 + ({b}) × ({e}) + ({c}) = {a} + ({b*e}) + ({c}) = 0$
- solution: Donc ${e}$ est une racine. On trouve l’autre avec le produit des racines :
- solution: $x_1 x_2 = c/a = ({c})/({a}) = {e*s}$
- solution: $({e}) × x_2 = {e*s}$
- solution: $x_2 = {s}$
- solution: On écrit la forme factorisée, sans oublier le coefficient ${a}$ :
- solution: $f(x) = {a}(x - {e})(x - {s})$

## sd-fac-06

- level: methodes
- draw: m = -5..5 ; k = 2..6
- where: m ≠ 0 ; abs(m) ≠ k ; abs(m) ≠ k^2
- question: Factorisez $f(x) = (x - {m})^2 - {k^2}$.
- expect: factored
- answer: (x - {m+k})(x - {m-k})
- wrong: (x - {m+k^2})(x - {m-k^2})
- wrong: (x - {m+k})^2
- wrong: (x + {m+k})(x + {m-k})
- hint: Pensez à $a^2 - b^2$ avec $a = x - {m}$ et $b = {k}$.
- solution: On reconnaît $a^2 - b^2 = (a - b)(a + b)$, avec $a = x - {m}$ et $b = {k}$ :
- solution: $f(x) = (x - {m})^2 - {k}^2 = (x - {m} - {k})(x - {m} + {k}) = (x - {m+k})(x - {m-k})$

## sd-fac-07

- level: defis
- draw: p = 2..4 ; q = -5..5 ; s = -4..4
- where: q ≠ 0 ; s ≠ 0 ; gcd(p;q) = 1 ; p * s + q ≠ 0 ; p * s ≠ q
- let: b = -(p*s + q) ; c = q*s ; D = b^2 - 4*p*c
- question: Factorisez $f(x) = {p}x^2 + {b}x + {c}$.
- expect: factored
- answer: ({p}x - {q})(x - {s})
- wrong: (x - {q/p})(x - {s})
- wrong: ({p}x + {q})(x + {s})
- wrong: ({p}x - {s})(x - {q})
- hint: Calculez le discriminant, puis les deux racines. N’oubliez pas le coefficient de $x^2$.
- solution: On calcule le discriminant :
- solution: $Δ = b^2 - 4ac = ({b})^2 - 4 × {p} × ({c}) = {b^2} - ({4*p*c}) = {D}$
- solution: $√Δ = √{D} = {abs(p*s-q)}$
- solution: On calcule les deux racines :
- solution: $x_1 = (-b - √Δ)/(2a) = ({-b} - {abs(p*s-q)})/(2 × {p}) = {-b-abs(p*s-q)}/{2*p} = {(-b-abs(p*s-q))/(2*p)}$
- solution: $x_2 = (-b + √Δ)/(2a) = ({-b} + {abs(p*s-q)})/(2 × {p}) = {-b+abs(p*s-q)}/{2*p} = {(-b+abs(p*s-q))/(2*p)}$
- solution: On écrit la forme factorisée, sans oublier le coefficient ${p}$ :
- solution: $f(x) = {p}(x - {q/p})(x - {s}) = ({p}x - {q})(x - {s})$

## sd-fac-08

- level: defis
- draw: m = -5..5 ; n = 2 | 3 | 5 | 6 | 7
- where: m ≠ 0
- let: c = m^2 - n
- question: Factorisez $f(x) = x^2 - {2*m}x + {c}$.
- expect: factored
- answer: (x - {m} - √{n})(x - {m} + √{n})
- wrong: (x + {m} - √{n})(x + {m} + √{n})
- wrong: (x - {m} - {n})(x - {m} + {n})
- wrong: (x - {m} - √{n})^2
- hint: Passez par la forme canonique.
- solution: On écrit la forme canonique :
- solution: $f(x) = x^2 - {2*m}x + {c} = (x - {m})^2 - {m^2} + {c} = (x - {m})^2 - {n}$
- solution: Comme ${n} = (√{n})^2$, on reconnaît une différence de deux carrés :
- solution: $f(x) = (x - {m})^2 - (√{n})^2 = (x - {m} - √{n})(x - {m} + √{n})$

## sd-fac-09

- level: defis
- draw: r = -6..6 ; s = -6..6
- where: r*s ≠ 0 ; r + s ≠ 0 ; r ≠ s
- let: m = -(r+s) ; c = r*s
- question: Pour quelle valeur de $m$ peut-on mettre $x - {r}$ en facteur dans $x^2 + mx + {c}$ ?
- expect: number
- answer: {m}
- wrong: {-m}
- wrong: {s}
- wrong: {c}
- hint: Alors ${r}$ est une racine : l’expression est nulle pour $x = {r}$.
- solution: Si $x - {r}$ est un facteur, l’expression est nulle pour $x = {r}$ :
- solution: $({r})^2 + ({r})m + ({c}) = 0$
- solution: ${r}m = {-r^2 - c}$
- solution: $m = {-r^2 - c}/({r}) = {m}$
