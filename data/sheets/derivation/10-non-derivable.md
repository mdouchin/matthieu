---
id: non-derivable
level: defis
skills: de-dem
preview: 'curve: abs(x) - 1 | x: -3..3 | y: -2..3'
---

# Quand la dérivée n’existe pas

> Une courbe peut faire un angle. Quelle pente lui donner à cet endroit : celle de gauche, ou celle de droite ? Il n’y a pas de bonne réponse.

Une fonction peut être définie en $a$ sans y être dérivable. C’est le cas si le taux de variation ne tend pas vers un seul nombre quand $h$ tend vers 0.

## Un angle : la valeur absolue

curve: abs(x) | x: -3..3 | y: -1..3

- Le taux de variation de $f(x) = |x|$ entre 0 et $h$ vaut 1 si $h > 0$.
- Il vaut $-1$ si $h < 0$.
- Il n’a pas de limite : $f$ n’est pas dérivable en 0. Ailleurs, elle l’est.

## Une tangente verticale : la racine carrée

curve: √x | x: -1..5 | y: -1..3

- Le taux de variation de $f(x) = √x$ entre 0 et $h$ est $1/√h$.
- Il devient aussi grand que l’on veut : $f$ n’est pas dérivable en 0.

## Examples

| Exemple | Explication |
|---|---|
| valeur absolue de $x - 2$ | un angle en 2 : non dérivable en 2 |
| $3√x$ | dérivable sur $]0 ; +∞[$ |
| $x^3$ | dérivable sur $ℝ$ |

## Trap

« Définie en $a$ » ne veut pas dire « dérivable en $a$ ». En revanche, pour calculer $f'(a)$, il faut que $f(a)$ existe.
