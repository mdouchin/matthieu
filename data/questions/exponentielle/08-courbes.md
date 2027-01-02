---
skill: ex-cou
sheet: exp-courbes
---

# Courbes exponentielles

## ex-cou-01

- level: bases
- draw: n = 1..4
- question: Quelle fonction est représentée ici ?
- figure: curve: {if: n = 1 | e^x | {if: n = 2 | e^(-x) | {if: n = 3 | -e^x | -e^(-x)}}} | x: -4..4 | y: {if: n < 3 | -1..5 | -5..1} | numbers
- expect: choice
- answer: {if: n = 1 | $e^x$ | {if: n = 2 | $e^(-x)$ | {if: n = 3 | $-e^x$ | $-e^(-x)$}}}
- wrong: {if: n = 1 | $e^(-x)$ | {if: n = 2 | $e^x$ | {if: n = 3 | $-e^(-x)$ | $-e^x$}}}
- wrong: {if: n = 1 | $-e^x$ | {if: n = 2 | $-e^(-x)$ | {if: n = 3 | $e^x$ | $e^(-x)$}}}
- wrong: {if: n = 1 | $-e^(-x)$ | {if: n = 2 | $-e^x$ | {if: n = 3 | $e^(-x)$ | $e^x$}}}
- hint: La courbe est-elle au-dessus de l’axe horizontal ? Monte-t-elle ?
- solution: La courbe est {if: n < 3 | au-dessus de l’axe des abscisses : il n’y a pas de signe moins devant | en dessous de l’axe des abscisses : il y a un signe moins devant}.
- solution: {if: n = 1 | Elle monte : c’est $e^x$. | {if: n = 2 | Elle descend : c’est $e^(-x)$. | {if: n = 3 | $e^x$ monte, donc son opposé descend : c’est $-e^x$. | $e^(-x)$ descend, donc son opposé monte : c’est $-e^(-x)$.}}}

## ex-cou-02

- level: bases
- draw: k = 2..9 ; a = 2..9 ; t = 0 | 1
- question: Par quel point passe la courbe de $f(x) = {if: t = 0 | e^({k}x) | {a}e^({k}x)}$ ?
- expect: choice
- answer: $(0 ; {if: t = 0 | 1 | {a}})$
- wrong: $(0 ; {if: t = 0 | 0 | 1})$
- wrong: $(0 ; {if: t = 0 | {k} | {a*k}})$
- wrong: $({if: t = 0 | 1 | {a}} ; 0)$
- hint: Calculez $f(0)$.
- solution: $f(0) = {if: t = 0 | e^0 = 1 | {a} × e^0 = {a}}$
- solution: La courbe passe par le point $(0 ; {if: t = 0 | 1 | {a}})$.

## ex-cou-03

- level: bases
- draw: k = -9..9 ; a = 2..9
- where: k ≠ 0
- question: Quel est le sens de variation de la fonction $f(x) = {a}e^({dec: k/10}x)$ ?
- expect: choice
- answer: {if: k > 0 | croissante | décroissante}
- wrong: {if: k > 0 | décroissante | croissante}
- wrong: elle change de sens en 0
- hint: Regardez le signe du coefficient de $x$ dans l’exposant.
- solution: $f'(x) = {a} × ({dec: k/10})e^({dec: k/10}x)$
- solution: {a} et l’exponentielle sont positifs : $f'(x)$ a le signe de ${dec: k/10}$.
- solution: $f$ est {if: k > 0 | croissante | décroissante} sur $ℝ$.

## ex-cou-04

- level: methodes
- draw: a = 1..9 ; b = 1..9 ; t = 0 | 1
- where: a ≠ b
- question: Pour $x {if: t = 0 | > | <} 0$, quelle courbe est au-dessus : celle de $e^({a}x)$ ou celle de $e^({b}x)$ ?
- expect: choice
- answer: celle de $e^({if: t = 0 | {max(a;b)} | {min(a;b)}}x)$
- wrong: celle de $e^({if: t = 0 | {min(a;b)} | {max(a;b)}}x)$
- wrong: elles se croisent encore
- hint: Comparez ${a}x$ et ${b}x$, quand $x$ est {if: t = 0 | positif | négatif}.
- solution: L’exponentielle garde l’ordre : on compare les exposants.
- solution: $x$ est {if: t = 0 | positif | négatif}, et ${min(a;b)} < {max(a;b)}$. Donc ${min(a;b)}x {if: t = 0 | < | >} {max(a;b)}x$.
- solution: La courbe de $e^({if: t = 0 | {max(a;b)} | {min(a;b)}}x)$ est au-dessus.

## ex-cou-05

- level: methodes
- draw: k = 2..9 ; a = 2..9
- question: Comment obtient-on la courbe de ${a}e^(-{k}x)$ à partir de celle de ${a}e^({k}x)$ ?
- expect: choice
- answer: par symétrie par rapport à l’axe vertical
- wrong: par symétrie par rapport à l’axe horizontal
- wrong: par symétrie par rapport à l’origine
- wrong: en la décalant vers le bas
- hint: Comparez l’image de $x$ par l’une et l’image de $-x$ par l’autre.
- solution: Soit $f(x) = {a}e^({k}x)$. Alors $f(-x) = {a}e^(-{k}x)$.
- solution: L’autre fonction prend en $x$ la valeur que $f$ prend en $-x$ : on échange la droite et la gauche.
- solution: C’est une symétrie par rapport à l’axe vertical.

## ex-cou-06

- level: methodes
- draw: a = 1..4 ; t = -1 | 1 ; d = 1 | 2
- question: Quelle est l’expression de la fonction $f$ tracée ici ?
- figure: curve: {a}e^({t/d}x) | x: {if: t > 0 | -5..3 | -3..5} | y: -1..8 | points: (0 ; {a}) | numbers
- expect: choice
- answer: ${a}e^({t/d}x)$
- wrong: ${a}e^({-t/d}x)$
- wrong: $-{a}e^({t/d}x)$
- wrong: $e^({t/d}x) + {a}$
- hint: Lisez $f(0)$, puis regardez si la courbe monte ou descend.
- solution: $f(0) = {a}$ : le nombre devant l’exponentielle est {a}.
- solution: La courbe {if: t > 0 | monte : le coefficient de $x$ est positif | descend : le coefficient de $x$ est négatif}.
- solution: $f(x) = {a}e^({t/d}x)$. De plus, $e^({t/d}x) + {a}$ vaudrait {a + 1} en 0.

## ex-cou-07

- level: defis
- draw: a = 2..8 ; p = -12..12
- where: p ≠ 0 ; abs(p) ≠ a
- question: Soit $f(x) = {a}e^(kx)$. La tangente à sa courbe au point d’abscisse 0 a pour pente ${p}$. Trouvez $k$.
- expect: number
- answer: {p/a}
- wrong: {p}
- wrong: {a*p}
- wrong: {a/p}
- hint: Exprimez $f'(0)$ avec $k$.
- solution: $f'(x) = {a} × ke^(kx)$, donc $f'(0) = {a}k$.
- solution: La pente est $f'(0)$ : ${a}k = {p}$.
- solution: $k = {p/a}$

## ex-cou-08

- level: defis
- draw: a = 2..5 ; q = 2..5 ; n = 2..4
- where: a ≠ q
- question: Soit $f(x) = {a}e^(kx)$. On lit sur sa courbe que $f(1) = {a*q}$. Calculez $f({n})$.
- expect: number
- answer: {a*q^n}
- wrong: {a*q*n}
- wrong: {(a*q)^n}
- wrong: {a + n*(a*q - a)}
- hint: Trouvez d’abord $e^k$.
- solution: $f(1) = {a}e^k = {a*q}$, donc $e^k = {q}$.
- solution: $f({n}) = {a}e^({n}k) = {a} × (e^k)^{n}$
- solution: ${a} × {q}^{n} = {a*q^n}$

## ex-cou-09

- level: defis
- draw: a = 2..9 ; b = -9..-1 ; c = 2..9
- where: a ≠ c ; c ≠ 1
- question: En quelle abscisse les courbes de $e^({a}x)$ et de $e^({b}x + {c})$ se coupent-elles ?
- expect: number
- answer: {c/(a - b)}
- wrong: {c*(a - b)}
- wrong: 0
- wrong: {-c/(a - b)}
- hint: Les deux exponentielles sont égales quand leurs exposants sont égaux.
- solution: On résout $e^({a}x) = e^({b}x + {c})$ : les exposants sont égaux.
- solution: ${a}x = {b}x + {c}$
- solution: ${a - b}x = {c}$
- solution: $x = {c/(a - b)}$
