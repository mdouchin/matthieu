---
id: de-prb-2
level: bases
skill: de-prb
sheet: derivees
draw: a = 3..7 ; c = 2 | 3 | 4
let: v = 2*c*a ; d = c*a^2
---

# Le freinage

Une voiture roule à ${v}$ m/s quand le conducteur freine. La distance parcourue, en mètres, $x$ secondes après le début du freinage est $f(x) = {v}x - {c}x^2$, jusqu’à l’arrêt.

## Question

- question: Donnez $f'(x)$, la vitesse de la voiture à l’instant $x$.
- expect: function
- answer: {v} - {2*c}x
- wrong: {v} - {c}x
- wrong: {v}x - {2*c}x
- wrong: -{2*c}x
- solution: On dérive terme par terme :
- solution: $f'(x) = {v} - {c} × 2x = {v} - {2*c}x$

## Question

- question: Quelle est sa vitesse au bout de 1 seconde, en m/s ?
- expect: number
- answer: {v - 2*c}
- wrong: {v - c}
- wrong: {v}
- wrong: {2*c}
- solution: On remplace $x$ par 1 :
- solution: $f'(1) = {v} - {2*c} × 1 = {v - 2*c}$
- solution: Au bout de 1 seconde, la voiture roule à ${v - 2*c}$ m/s.

## Question

- question: À l’arrêt, la vitesse est nulle. Au bout de combien de secondes la voiture s’arrête-t-elle ?
- expect: number
- answer: {a}
- wrong: {2*a}
- wrong: {v}
- wrong: {a + 1}
- hint: Résolvez $f'(x) = 0$.
- solution: On résout $f'(x) = 0$ :
- solution: ${v} - {2*c}x = 0$
- solution: ${2*c}x = {v}$
- solution: $x = {v}/{2*c} = {a}$
- solution: La voiture s’arrête au bout de ${a}$ s.

## Question

- question: Quelle distance a-t-elle parcourue pendant le freinage, en mètres ?
- expect: number
- answer: {d}
- wrong: {v*a}
- wrong: {2*d + 1}
- wrong: {c*a}
- solution: On calcule la distance à l’instant de l’arrêt :
- solution: $f({a}) = {v} × {a} - {c} × {a}^2 = {v*a} - {c*a^2} = {d}$
- solution: La distance de freinage est de ${d}$ m.
