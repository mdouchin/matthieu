---
skill: al-lin
sheet: al-linearite
---

# Linéarité

## al-lin-01

- level: bases
- draw: e = -5..8 ; a = 2..6 ; b = -9..9
- where: e ≠ 0 ; b ≠ 0 ; e ≠ 1
- question: On donne $E(X) = {e}$. Calculez $E({a}X + {b})$.
- expect: number
- answer: {a*e + b}
- wrong: {a*(e + b)}
- wrong: {a*e}
- wrong: {e + b}
- hint: $E(aX + b) = aE(X) + b$.
- solution: $E({a}X + {b}) = {a} × ({e}) + ({b}) = {a*e + b}$

## al-lin-02

- level: bases
- draw: e = 1..9 ; f = 1..9 ; m = 1..5
- where: 10*e + f ≠ 10*m ; 10*e + f ≠ 20*m
- question: Un jeu rapporte en moyenne {dec: (10*e + f)/10} € par partie. Il faut payer {m} € pour jouer. Quel est le gain moyen par partie, une fois la mise payée ?
- expect: number
- answer: {dec: (10*e + f)/10 - m}
- wrong: {dec: (10*e + f)/10 + m}
- wrong: {dec: m - (10*e + f)/10}
- wrong: {dec: (10*e + f)/10}
- hint: $E(X - {m}) = E(X) - {m}$.
- solution: On note $X$ ce que le jeu rapporte : le gain réel est $X - {m}$.
- solution: $E(X - {m}) = E(X) - {m} = {dec: (10*e + f)/10} - {m} = {dec: (10*e + f)/10 - m}$

## al-lin-03

- level: bases
- draw: e = 2..9 ; f = -6..8
- where: f ≠ 0 ; f ≠ e
- question: $X$ et $Y$ sont deux gains, avec $E(X) = {e}$ et $E(Y) = {f}$. Calculez $E(X + Y)$.
- expect: number
- answer: {e + f}
- wrong: {e*f}
- wrong: {(e + f)/2}
- wrong: {e - f}
- hint: L’espérance d’une somme est la somme des espérances.
- solution: $E(X + Y) = E(X) + E(Y) = {e} + ({f}) = {e + f}$

## al-lin-04

- level: methodes
- draw: f = 40..90 ; v = 3..9 ; e = 4..15
- where: round(f/10) = f/10
- question: Un vendeur gagne {f} € par jour, plus {v} € par vente. Il fait en moyenne {e} ventes par jour. Combien gagne-t-il en moyenne par jour, en euros ?
- expect: number
- answer: {v*e + f}
- wrong: {(f + v)*e}
- wrong: {v*e}
- wrong: {f + v + e}
- hint: Si $X$ est le nombre de ventes, il gagne ${v}X + {f}$.
- solution: On note $X$ le nombre de ventes : le salaire est ${v}X + {f}$.
- solution: $E({v}X + {f}) = {v} × {e} + {f} = {v*e + f}$

## al-lin-05

- level: methodes
- draw: a = 2..6 ; e = -4..7 ; b = -9..9
- where: e ≠ 0 ; b ≠ 0
- question: On donne $E(X) = {e}$ et $E({a}X + b) = {a*e + b}$. Que vaut $b$ ?
- expect: number
- answer: {b}
- wrong: {a*e}
- wrong: {(a - 1)*e + b}
- wrong: {-b}
- hint: Écrivez $E({a}X + b)$ en fonction de $b$.
- solution: $E({a}X + b) = {a} × ({e}) + b = {a*e} + b$
- solution: ${a*e} + b = {a*e + b}$, donc $b = {b}$.

## al-lin-06

- level: methodes
- draw: n = 2..6 ; k = 1..4
- question: On lance {n} dés équilibrés. On gagne {k} {if: k = 1 | point | points} par unité : avec une somme de 10, on a {10*k} points. Combien de points obtient-on en moyenne ?
- expect: number
- answer: {dec: n*k*7/2}
- wrong: {dec: k*7/2}
- wrong: {n*k*6}
- wrong: {n*k*3}
- hint: L’espérance d’un dé est 3,5.
- solution: L’espérance d’un dé est $(1 + 2 + 3 + 4 + 5 + 6)/6 = 3,5$.
- solution: L’espérance de la somme des {n} dés est ${n} × 3,5 = {dec: n*7/2}$.
- solution: En points : ${k} × {dec: n*7/2} = {dec: n*k*7/2}$.

## al-lin-07

- level: defis
- draw: a = -5..6 ; e = -5..8 ; b = -9..9
- where: abs(a) > 1 ; e ≠ 0 ; b ≠ 0
- question: On donne $E({a}X + {b}) = {a*e + b}$. Que vaut $E(X)$ ?
- expect: number
- answer: {e}
- wrong: {a*e}
- wrong: {(a*e + b)/a}
- wrong: {-e}
- hint: Résolvez ${a}E(X) + {b} = {a*e + b}$.
- solution: ${a}E(X) + ({b}) = {a*e + b}$
- solution: ${a}E(X) = {a*e}$
- solution: $E(X) = {e}$

## al-lin-08

- level: defis
- draw: p = 2..8 ; n = 3..9 ; g = 2..6 ; m = 1..5
- where: p ≠ 5 ; g*n*p/10 > m
- question: Un joueur répond à {n} questions. À chacune, il a raison avec la probabilité {dec: p/10}, et marque alors {g} points. À la fin, on retire {m} {if: m = 1 | point | points}. Calculez l’espérance de son score.
- expect: number
- answer: {dec: g*n*p/10 - m}
- wrong: {dec: g*n*p/10}
- wrong: {dec: n*(g*p/10 - m)}
- wrong: {g*n - m}
- hint: Calculez l’espérance des points d’une seule question.
- solution: Pour une question, l’espérance des points est ${g} × {dec: p/10} + 0 × {dec: 1 - p/10} = {dec: g*p/10}$.
- solution: Pour {n} questions, l’espérance de la somme est ${n} × {dec: g*p/10} = {dec: g*n*p/10}$.
- solution: On retire {m} {if: m = 1 | point | points} : ${dec: g*n*p/10} - {m} = {dec: g*n*p/10 - m}$.

## al-lin-09

- level: defis
- draw: e = 2..9 ; f = 2..9 ; a = 2..5 ; b = 2..5
- where: e ≠ f ; a*e - b*f ≠ 0 ; a ≠ b
- question: On donne $E(X) = {e}$ et $E(X + Y) = {e + f}$. Calculez $E({a}X - {b}Y)$.
- expect: number
- answer: {a*e - b*f}
- wrong: {a*e + b*f}
- wrong: {a*e - b*(e + f)}
- wrong: {(a - b)*(e + f)}
- hint: Trouvez d’abord $E(Y)$.
- solution: $E(X + Y) = E(X) + E(Y)$, donc $E(Y) = {e + f} - {e} = {f}$.
- solution: $E({a}X - {b}Y) = {a} × {e} - {b} × {f} = {a*e - b*f}$
