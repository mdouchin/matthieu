---
skill: sd-nul
sheet: produit-nul
---

# Produit nul

## sd-nul-01

- level: bases
- draw: r = -9..9 ; s = -9..9
- where: r < s ; r*s ≠ 0 ; r + s ≠ 0
- question: Résolvez $(x - {r})(x - {s}) = 0$.
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {r}
- wrong: {r*s}
- hint: L’un des deux facteurs doit être nul.
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: $x - {r} = 0$ ou $x - {s} = 0$
- solution: $x = {r}$ ou $x = {s}$

## sd-nul-02

- level: bases
- draw: a = 2..5 ; r = -8..8
- where: r ≠ 0
- question: Résolvez ${a}x(x - {r}) = 0$.
- expect: set
- answer: 0 ; {r}
- wrong: {r}
- wrong: 0 ; {-r}
- wrong: {a} ; {r}
- hint: ${a}x$ est aussi un facteur.
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: ${a}x = 0$ ou $x - {r} = 0$
- solution: $x = 0$ ou $x = {r}$

## sd-nul-03

- level: bases
- draw: r = -9..9
- where: r ≠ 0
- question: Résolvez $(x - {r})^2 = 0$.
- expect: set
- answer: {r}
- wrong: {-r}
- wrong: {-abs(r)} ; {abs(r)}
- wrong: ∅
- hint: C’est le produit de $x - {r}$ par lui-même.
- solution: Le carré est un produit : $(x - {r})(x - {r}) = 0$.
- solution: Les deux facteurs sont les mêmes : $x - {r} = 0$.
- solution: $x = {r}$. Il y a une seule solution.

## sd-nul-04

- level: bases
- draw: a = 2..9 ; b = 1..9
- where: a ≠ b
- question: Quelle équation peut-on résoudre tout de suite avec la règle du produit nul ?
- expect: choice
- answer: $(x - {a})(x + {b}) = 0$
- wrong: $(x - {a})(x + {b}) = 1$
- wrong: $(x - {a}) + (x + {b}) = 0$
- wrong: $x^2 - {a} = {b}x$
- hint: Il faut un produit, et 0 de l’autre côté.
- solution: La règle demande deux choses : un *produit*, et un second membre égal à *0*.
- solution: Seule $(x - {a})(x + {b}) = 0$ a les deux. Ses solutions sont ${a}$ et ${-b}$.

## sd-nul-05

- level: methodes
- draw: k = -9..9
- where: k ≠ 0 ; k ≠ 1
- question: Résolvez $x^2 = {k}x$.
- expect: set
- answer: 0 ; {k}
- wrong: {k}
- wrong: 0 ; {-k}
- wrong: {-abs(k)} ; {abs(k)}
- hint: Mettez tout à gauche, puis factorisez. Ne divisez pas par $x$.
- solution: On met tout dans le même membre, puis $x$ en facteur :
- solution: $x^2 - {k}x = 0$
- solution: $x(x - {k}) = 0$
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: $x = 0$ ou $x - {k} = 0$
- solution: $x = 0$ ou $x = {k}$

## sd-nul-06

- level: methodes
- draw: p = 2..5 ; q = -7..7 ; r = 2..5 ; s = -7..7
- where: q ≠ 0 ; s ≠ 0 ; gcd(p;q) = 1 ; gcd(r;s) = 1 ; p*s ≠ q*r ; p*s ≠ -q*r
- question: Résolvez $({p}x - {q})({r}x - {s}) = 0$.
- expect: set
- answer: {q/p} ; {s/r}
- wrong: {-q/p} ; {-s/r}
- wrong: {p/q} ; {r/s}
- wrong: {q} ; {s}
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: ${p}x - {q} = 0$ ou ${r}x - {s} = 0$
- solution: ${p}x = {q}$ ou ${r}x = {s}$
- solution: $x = {q/p}$ ou $x = {s/r}$

## sd-nul-07

- level: methodes
- draw: p = 2..7 ; q = 1..9
- where: gcd(p;q) = 1
- question: Résolvez ${p^2}x^2 - {q^2} = 0$ en factorisant.
- expect: set
- answer: {-q/p} ; {q/p}
- wrong: {q/p}
- wrong: {q^2/p^2}
- wrong: {-p/q} ; {p/q}
- hint: Reconnaissez une différence de deux carrés.
- solution: On utilise $a^2 - b^2 = (a - b)(a + b)$, avec $a = {p}x$ et $b = {q}$ :
- solution: $({p}x - {q})({p}x + {q}) = 0$
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: ${p}x - {q} = 0$ ou ${p}x + {q} = 0$
- solution: $x = {q/p}$ ou $x = {-q/p}$

## sd-nul-08

- level: methodes
- draw: k = 2..10 ; t = -1 | 1
- question: Résolvez $x^2 + {2*t*k}x + {k^2} = 0$ avec une identité remarquable.
- expect: set
- answer: {-t*k}
- wrong: {t*k}
- wrong: {-k} ; {k}
- wrong: ∅
- hint: Le premier membre est un carré.
- solution: On reconnaît {if: t > 0 | $a^2 + 2ab + b^2 = (a + b)^2$ | $a^2 - 2ab + b^2 = (a - b)^2$}, avec $a = x$ et $b = {k}$ :
- solution: $(x + {t*k})^2 = 0$
- solution: $x + {t*k} = 0$
- solution: $x = {-t*k}$. Il y a une seule solution.

## sd-nul-09

- level: methodes
- draw: r = -6..6 ; a = 1..4 ; b = -5..5 ; c = 1..3 ; d = -5..5
- where: r ≠ 0 ; b ≠ 0 ; d ≠ 0 ; b + d ≠ 0 ; -(b+d) ≠ r*(a+c)
- let: m = a + c ; n = b + d
- question: Résolvez $(x - {r})({a}x + {b}) + (x - {r})({c}x + {d}) = 0$.
- expect: set
- answer: {r} ; {-n/m}
- wrong: {-r} ; {n/m}
- wrong: {-n/m}
- wrong: {r} ; {n/m}
- hint: Il y a un facteur commun. Ne développez pas.
- solution: On met $x - {r}$ en facteur :
- solution: $(x - {r})({a}x + {b} + {c}x + {d}) = 0$
- solution: $(x - {r})({m}x + {n}) = 0$
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: $x - {r} = 0$ ou ${m}x + {n} = 0$
- solution: $x = {r}$ ou $x = {-n/m}$

## sd-nul-10

- level: methodes
- draw: r = 1..5 ; d = 1..4 ; s = 1..4
- let: k = d*(d + r + s)
- question: Pour résoudre $(x - {r})(x + {s}) = {k}$, un élève écrit : « $x - {r} = {k}$ ou $x + {s} = {k}$ ». Qu’en pensez-vous ?
- expect: choice
- answer: c’est faux : la règle ne marche que si le produit est égal à 0
- wrong: c’est juste
- wrong: c’est faux : il fallait écrire « et » à la place de « ou »
- wrong: c’est faux : il fallait diviser ${k}$ par 2
- solution: Un produit peut valoir ${k}$ sans qu’aucun facteur ne soit égal à ${k}$.
- solution: Il faut d’abord développer et ramener 0 dans un membre :
- solution: $x^2 + {s-r}x - {r*s} = {k}$
- solution: $x^2 + {s-r}x - {r*s+k} = 0$
- solution: On peut ensuite factoriser, ou calculer le discriminant.

## sd-nul-11

- level: defis
- draw: p = 3..5 ; q = 1..7 ; r = -5..5
- where: r ≠ 0 ; q ≠ r ; q ≠ -r
- let: a = p - 1 ; b = q - r ; c = p + 1 ; d = q + r
- question: Résolvez $({p}x - {q})^2 = (x - {r})^2$.
- expect: set
- answer: {b/a} ; {d/c}
- wrong: {b/a}
- wrong: {-b/a} ; {-d/c}
- wrong: {d/c}
- hint: Mettez tout à gauche : c’est une différence de deux carrés.
- solution: $({p}x - {q})^2 - (x - {r})^2 = 0$
- solution: On utilise $a^2 - b^2 = (a - b)(a + b)$, avec $a = {p}x - {q}$ et $b = x - {r}$ :
- solution: $({a}x - {b})({c}x - {d}) = 0$
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: ${a}x - {b} = 0$ ou ${c}x - {d} = 0$
- solution: $x = {b/a}$ ou $x = {d/c}$
- solution: En enlevant les carrés sans réfléchir, on ne trouverait que la première solution.

## sd-nul-12

- level: defis
- draw: k = 2..9
- question: Résolvez $x^3 = {k^2}x$.
- expect: set
- answer: {-k} ; 0 ; {k}
- wrong: {-k} ; {k}
- wrong: 0 ; {k}
- wrong: 0 ; {k^2}
- hint: Mettez $x$ en facteur, puis cherchez une identité remarquable.
- solution: $x^3 - {k^2}x = 0$
- solution: $x(x^2 - {k^2}) = 0$
- solution: On utilise $a^2 - b^2 = (a - b)(a + b)$, avec $a = x$ et $b = {k}$ :
- solution: $x(x - {k})(x + {k}) = 0$
- solution: Un produit est nul si et seulement si l’un de ses facteurs est nul :
- solution: $x = 0$ ou $x - {k} = 0$ ou $x + {k} = 0$
- solution: $x = 0$ ou $x = {k}$ ou $x = {-k}$

## sd-nul-13

- level: defis
- draw: r = -7..7 ; k = 2..6
- where: r ≠ 0 ; abs(r) ≠ k
- question: Résolvez $x^2(x - {r}) = {k^2}(x - {r})$.
- expect: set
- answer: {-k} ; {k} ; {r}
- wrong: {-k} ; {k}
- wrong: {k} ; {r}
- wrong: {r}
- hint: Ne divisez pas par $x - {r}$ : ce nombre peut être nul. Mettez-le en facteur.
- solution: On met tout dans le même membre, puis $x - {r}$ en facteur :
- solution: $x^2(x - {r}) - {k^2}(x - {r}) = 0$
- solution: $(x - {r})(x^2 - {k^2}) = 0$
- solution: On factorise $x^2 - {k^2}$ avec l’identité $a^2 - b^2$ :
- solution: $(x - {r})(x - {k})(x + {k}) = 0$
- solution: $x = {r}$ ou $x = {k}$ ou $x = {-k}$
