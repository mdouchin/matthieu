---
skill: sd-ide
sheet: identites
---

# Identités remarquables

## sd-ide-01

- level: bases
- draw: k = 2..9 ; t = 1 | 2 | 3
- question: Quelle identité remarquable sert à développer {if: t = 1 | $(x + {k})^2$ | {if: t = 2 | $(x - {k})^2$ | $(x - {k})(x + {k})$}} ?
- expect: choice
- answer: {if: t = 1 | $(a + b)^2 = a^2 + 2ab + b^2$ | {if: t = 2 | $(a - b)^2 = a^2 - 2ab + b^2$ | $(a - b)(a + b) = a^2 - b^2$}}
- wrong: {if: t = 1 | $(a - b)^2 = a^2 - 2ab + b^2$ | $(a + b)^2 = a^2 + 2ab + b^2$}
- wrong: {if: t = 3 | $(a - b)^2 = a^2 - 2ab + b^2$ | $(a - b)(a + b) = a^2 - b^2$}
- solution: {if: t = 1 | C’est le carré d’une somme | {if: t = 2 | C’est le carré d’une différence | C’est une différence multipliée par une somme}}, avec $a = x$ et $b = {k}$.
- solution: On obtient {if: t = 1 | $x^2 + {2*k}x + {k^2}$ | {if: t = 2 | $x^2 - {2*k}x + {k^2}$ | $x^2 - {k^2}$}}.

## sd-ide-02

- level: bases
- draw: k = 2..12
- question: Développez $(x + {k})^2$ avec une identité remarquable.
- expect: expanded
- answer: x^2 + {2*k}x + {k^2}
- wrong: x^2 + {k^2}
- wrong: x^2 + {k}x + {k^2}
- wrong: x^2 + {2*k}x + {2*k}
- hint: $(a + b)^2 = a^2 + 2ab + b^2$, avec $a = x$ et $b = {k}$.
- solution: On utilise $(a + b)^2 = a^2 + 2ab + b^2$, avec $a = x$ et $b = {k}$ :
- solution: $(x + {k})^2 = x^2 + 2 × x × {k} + {k}^2 = x^2 + {2*k}x + {k^2}$

## sd-ide-03

- level: bases
- draw: k = 2..12
- question: Développez $(x - {k})^2$ avec une identité remarquable.
- expect: expanded
- answer: x^2 - {2*k}x + {k^2}
- wrong: x^2 - {k^2}
- wrong: x^2 - {2*k}x - {k^2}
- wrong: x^2 + {k^2}
- hint: $(a - b)^2 = a^2 - 2ab + b^2$, avec $a = x$ et $b = {k}$.
- solution: On utilise $(a - b)^2 = a^2 - 2ab + b^2$, avec $a = x$ et $b = {k}$ :
- solution: $(x - {k})^2 = x^2 - 2 × x × {k} + {k}^2 = x^2 - {2*k}x + {k^2}$

## sd-ide-04

- level: bases
- draw: k = 2..12
- question: Développez $(x - {k})(x + {k})$ avec une identité remarquable.
- expect: expanded
- answer: x^2 - {k^2}
- wrong: x^2 + {k^2}
- wrong: x^2 - {2*k}x - {k^2}
- wrong: x^2 - {2*k}
- hint: $(a - b)(a + b) = a^2 - b^2$, avec $a = x$ et $b = {k}$.
- solution: On utilise $(a - b)(a + b) = a^2 - b^2$, avec $a = x$ et $b = {k}$ :
- solution: $(x - {k})(x + {k}) = x^2 - {k}^2 = x^2 - {k^2}$

## sd-ide-05

- level: bases
- draw: k = 2..10 ; t = -1 | 1
- question: Par quel nombre faut-il remplacer les points pour obtenir un carré ? $x^2 {if: t > 0 | + | -} {2*k}x + … = (x {if: t > 0 | + | -} {k})^2$
- expect: number
- answer: {k^2}
- wrong: {k}
- wrong: {2*k}
- wrong: {-k^2}
- hint: Le dernier terme est $b^2$.
- solution: On reconnaît {if: t > 0 | $a^2 + 2ab + b^2$ | $a^2 - 2ab + b^2$}, avec $a = x$ et $b = {k}$.
- solution: Le nombre cherché est $b^2 = {k}^2 = {k^2}$.

## sd-ide-06

- level: methodes
- draw: p = 2..5 ; q = 1..7 ; t = -1 | 1
- where: gcd(p;q) = 1
- question: Développez $({p}x {if: t > 0 | + | -} {q})^2$.
- expect: expanded
- answer: {p^2}x^2 + {2*t*p*q}x + {q^2}
- wrong: {p}x^2 + {2*t*p*q}x + {q^2}
- wrong: {p^2}x^2 + {t*p*q}x + {q^2}
- wrong: {p^2}x^2 + {t*q^2}
- hint: Ici, $a = {p}x$ et $b = {q}$. Attention au carré de ${p}x$.
- solution: On utilise {if: t > 0 | $(a + b)^2 = a^2 + 2ab + b^2$ | $(a - b)^2 = a^2 - 2ab + b^2$}, avec $a = {p}x$ et $b = {q}$ :
- solution: $a^2 = ({p}x)^2 = {p^2}x^2$
- solution: $2ab = 2 × {p}x × {q} = {2*p*q}x$
- solution: $b^2 = {q}^2 = {q^2}$
- solution: $({p}x {if: t > 0 | + | -} {q})^2 = {p^2}x^2 + {2*t*p*q}x + {q^2}$

## sd-ide-07

- level: methodes
- draw: p = 2..7 ; q = 1..9
- where: gcd(p;q) = 1
- question: Développez $({p}x - {q})({p}x + {q})$.
- expect: expanded
- answer: {p^2}x^2 - {q^2}
- wrong: {p}x^2 - {q^2}
- wrong: {p^2}x^2 + {q^2}
- wrong: {p^2}x^2 - {2*p*q}x - {q^2}
- hint: $(a - b)(a + b) = a^2 - b^2$, avec $a = {p}x$ et $b = {q}$.
- solution: On utilise $(a - b)(a + b) = a^2 - b^2$, avec $a = {p}x$ et $b = {q}$ :
- solution: $({p}x - {q})({p}x + {q}) = ({p}x)^2 - {q}^2 = {p^2}x^2 - {q^2}$

## sd-ide-08

- level: methodes
- draw: p = 2..7 ; q = 1..9
- where: gcd(p;q) = 1
- question: Factorisez ${p^2}x^2 - {q^2}$.
- expect: factored
- answer: ({p}x - {q})({p}x + {q})
- wrong: ({p}x - {q})^2
- wrong: ({p^2}x - {q})(x + {q})
- wrong: {p^2}(x - {q})(x + {q})
- hint: De quels nombres ${p^2}x^2$ et ${q^2}$ sont-ils les carrés ?
- solution: On écrit deux carrés : ${p^2}x^2 = ({p}x)^2$ et ${q^2} = {q}^2$.
- solution: On utilise $a^2 - b^2 = (a - b)(a + b)$, avec $a = {p}x$ et $b = {q}$ :
- solution: ${p^2}x^2 - {q^2} = ({p}x)^2 - {q}^2 = ({p}x - {q})({p}x + {q})$

## sd-ide-09

- level: methodes
- draw: p = 2..5 ; q = 1..7 ; t = -1 | 1
- where: gcd(p;q) = 1
- question: Factorisez ${p^2}x^2 + {2*t*p*q}x + {q^2}$.
- expect: factored
- answer: ({p}x + {t*q})^2
- wrong: ({p}x + {-t*q})^2
- wrong: ({p}x - {q})({p}x + {q})
- wrong: ({p^2}x + {t*q})(x + {t*q})
- hint: Cherchez deux carrés, puis vérifiez le double produit.
- solution: Deux termes sont des carrés : ${p^2}x^2 = ({p}x)^2$ et ${q^2} = {q}^2$.
- solution: On vérifie le double produit : $2 × {p}x × {q} = {2*p*q}x$. Son signe est {if: t > 0 | plus | moins}.
- solution: C’est {if: t > 0 | $a^2 + 2ab + b^2 = (a + b)^2$ | $a^2 - 2ab + b^2 = (a - b)^2$}, avec $a = {p}x$ et $b = {q}$ :
- solution: ${p^2}x^2 + {2*t*p*q}x + {q^2} = ({p}x + {t*q})^2$

## sd-ide-10

- level: methodes
- draw: k = 3..9
- question: Laquelle de ces expressions est le carré d’une somme ?
- expect: choice
- answer: $x^2 + {2*k}x + {k^2}$
- wrong: $x^2 + {k^2}$
- wrong: $x^2 + {k}x + {k^2}$
- wrong: $x^2 + {2*k}x - {k^2}$
- hint: Il faut deux carrés, et leur double produit.
- solution: $x^2$ et ${k^2} = {k}^2$ sont des carrés. Le double produit est $2 × x × {k} = {2*k}x$.
- solution: $x^2 + {2*k}x + {k^2} = (x + {k})^2$
- solution: Dans les autres expressions, il manque le double produit, ou un signe ne convient pas.

## sd-ide-11

- level: methodes
- draw: k = 1..9 ; n = 30 | 50 | 100
- question: Calculez de tête $({n} - {k}) × ({n} + {k})$, c’est-à-dire ${n-k} × {n+k}$.
- expect: number
- answer: {n^2 - k^2}
- wrong: {n^2 + k^2}
- wrong: {n^2 - k}
- wrong: {(n-k)^2}
- hint: $(a - b)(a + b) = a^2 - b^2$
- solution: On utilise $(a - b)(a + b) = a^2 - b^2$, avec $a = {n}$ et $b = {k}$ :
- solution: ${n-k} × {n+k} = {n}^2 - {k}^2 = {n^2} - {k^2} = {n^2 - k^2}$

## sd-ide-12

- level: defis
- draw: p = 3..5 ; q = 1..6 ; r = -5..5
- where: r ≠ 0 ; q ≠ r ; q ≠ -r ; gcd(p-1;q-r) = 1 ; gcd(p+1;q+r) = 1
- question: Factorisez $({p}x - {q})^2 - (x - {r})^2$.
- expect: factored
- answer: ({p-1}x - {q-r})({p+1}x - {q+r})
- wrong: ({p-1}x - {q+r})({p+1}x - {q-r})
- wrong: ({p-1}x - {q-r})^2
- wrong: ({p}x - {q})(x - {r})
- hint: C’est $a^2 - b^2$, avec $a = {p}x - {q}$ et $b = x - {r}$. Gardez les parenthèses.
- solution: On utilise $a^2 - b^2 = (a - b)(a + b)$, avec $a = {p}x - {q}$ et $b = x - {r}$.
- solution: $a - b = {p}x - {q} - (x - {r}) = {p-1}x - {q-r}$
- solution: $a + b = {p}x - {q} + x - {r} = {p+1}x - {q+r}$
- solution: $({p}x - {q})^2 - (x - {r})^2 = ({p-1}x - {q-r})({p+1}x - {q+r})$

## sd-ide-13

- level: defis
- draw: n = 2 | 3 | 5 | 6 | 7 ; k = 1..5 ; t = -1 | 1
- question: Calculez $(√{n} {if: t > 0 | + | -} {k})^2$. Donnez la valeur exacte.
- expect: number
- answer: {n + k^2} + {2*t*k}√{n}
- wrong: {n + k^2}
- wrong: {n - k^2}
- wrong: {n + k^2} + {t*k}√{n}
- hint: $a = √{n}$ et $b = {k}$. Que vaut $(√{n})^2$ ?
- solution: On utilise {if: t > 0 | $(a + b)^2 = a^2 + 2ab + b^2$ | $(a - b)^2 = a^2 - 2ab + b^2$}, avec $a = √{n}$ et $b = {k}$ :
- solution: $a^2 = (√{n})^2 = {n}$
- solution: $2ab = 2 × √{n} × {k} = {2*k}√{n}$
- solution: $(√{n} {if: t > 0 | + | -} {k})^2 = {n} + {2*t*k}√{n} + {k^2} = {n + k^2} + {2*t*k}√{n}$

## sd-ide-14

- level: defis
- draw: k = 3..9
- question: On sait que $x + 1/x = {k}$. Que vaut $x^2 + 1/x^2$ ?
- expect: number
- answer: {k^2 - 2}
- wrong: {k^2}
- wrong: {k^2 + 2}
- wrong: {2*k}
- hint: Développez $(x + 1/x)^2$. Que vaut le double produit ?
- solution: On met l’égalité au carré. Dans $(a + b)^2$, on prend $a = x$ et $b = 1/x$ :
- solution: $(x + 1/x)^2 = x^2 + 2 × x × 1/x + 1/x^2 = x^2 + 2 + 1/x^2$
- solution: Ce carré est égal à ${k}^2 = {k^2}$. On retire 2 :
- solution: $x^2 + 1/x^2 = {k^2} - 2 = {k^2 - 2}$
