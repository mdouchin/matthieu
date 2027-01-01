---
skill: su-mod
sheet: modeliser
---

# Modéliser une situation

## su-mod-01

- level: bases
- draw: a = 20..90 ; b = 5..19
- question: Une tirelire contient {a} €. On y ajoute {b} € par mois. On note $u_n$ la somme, en euros, au bout de $n$ mois. Exprimez $u_(n+1)$ en fonction de $u_n$.
- expect: sequence
- answer: u_n + {b}
- wrong: {b}u_n
- wrong: u_n + {b}n
- wrong: {a} + {b}
- hint: Que fait-on pour passer d’un mois au suivant ?
- solution: D’un mois au suivant, on ajoute {b} € :
- solution: $u_(n+1) = u_n + {b}$

## su-mod-02

- level: bases
- draw: t = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 12 | 15 ; a = 2..9
- let: q = 1 + t/100
- question: Une ville a {a}000 habitants. Sa population augmente de {t} % par an. On note $u_n$ le nombre d’habitants au bout de $n$ années. Exprimez $u_(n+1)$ en fonction de $u_n$.
- expect: sequence
- answer: {dec: q}u_n
- wrong: {dec: t/100}u_n
- wrong: u_n + {t}
- wrong: {dec: 1 + t/10}u_n
- hint: Par quel nombre multiplie-t-on pour augmenter de {t} % ?
- solution: Augmenter de {t} %, c’est multiplier par $1 + {t}/100 = {dec: q}$.
- solution: $u_(n+1) = {dec: q}u_n$

## su-mod-03

- level: bases
- draw: t = 3..45
- where: t ≠ 10
- question: Une quantité diminue de {t} % chaque heure. Par quel nombre la multiplie-t-on à chaque heure ?
- expect: number
- answer: {dec: 1 - t/100}
- wrong: {dec: t/100}
- wrong: {dec: 1 + t/100}
- wrong: {-t}
- hint: Quel pourcentage reste-t-il ?
- solution: Il reste {100 - t} % de la quantité :
- solution: $1 - {t}/100 = {dec: 1 - t/100}$

## su-mod-04

- level: methodes
- draw: t = 5 | 10 | 15 | 20 | 25 | 30 | 40 ; b = 3..12
- let: q = 1 - t/100 ; c = 10*b
- question: Chaque année, un club perd {t} % de ses membres, puis {c} personnes s’inscrivent. On note $u_n$ le nombre de membres la $n$-ième année. Exprimez $u_(n+1)$ en fonction de $u_n$.
- expect: sequence
- answer: {dec: q}u_n + {c}
- wrong: {dec: t/100}u_n + {c}
- wrong: {dec: 1 + t/100}u_n + {c}
- wrong: {dec: q}(u_n + {c})
- hint: D’abord la baisse, puis les inscriptions.
- solution: Perdre {t} %, c’est multiplier par $1 - {t}/100 = {dec: q}$. Il reste ${dec: q}u_n$ membres.
- solution: On ajoute ensuite les {c} inscrits :
- solution: $u_(n+1) = {dec: q}u_n + {c}$

## su-mod-05

- level: methodes
- draw: c = 3..6
- question: On aligne des {if: c = 3 | triangles | {if: c = 4 | carrés | {if: c = 5 | pentagones | hexagones}}} en allumettes : le premier en demande {c}. Chaque nouvelle figure partage un côté avec la précédente. Combien faut-il d’allumettes pour $n$ figures ? Répondez en fonction de $n$.
- expect: sequence
- answer: {c-1}n + 1
- wrong: {c}n
- wrong: {c}n + {c-1}
- wrong: {c-1}n + {c}
- hint: Un côté est déjà posé : combien d’allumettes ajoute-t-on à chaque fois ?
- solution: Chaque nouvelle figure a un côté déjà posé : elle demande ${c} - 1 = {c-1}$ allumettes.
- solution: Il y a la première figure, puis $n - 1$ figures de plus :
- solution: ${c} + {c-1}(n - 1) = {c-1}n + 1$

## su-mod-06

- level: methodes
- draw: t = 2 | 3 | 4 | 5 ; v = 1..9 ; a = 1..9
- let: q = 1 + t/100 ; k = 100*v ; s = 1000*a
- question: On place {s} € à {t} % d’intérêts par an. À la fin de chaque année, on ajoute les intérêts, puis on verse {k} €. Quelle somme, en euros, a-t-on au bout d’un an ?
- expect: number
- answer: {q*s + k}
- wrong: {q*(s + k)}
- wrong: {t/100*s + k}
- wrong: {s + k}
- hint: Les intérêts d’abord, le versement ensuite.
- solution: Avec les intérêts, on multiplie par {dec: q} :
- solution: ${dec: q} × {s} = {q*s}$
- solution: Puis on ajoute le versement :
- solution: ${q*s} + {k} = {q*s + k}$

## su-mod-07

- level: methodes
- draw: t = 10 | 20 | 30 | 40 ; b = 2..9
- let: q = 1 - t/100 ; c = 10*b
- question: Quelle situation correspond à $u_(n+1) = {dec: q}u_n + {c}$ ?
- expect: choice
- answer: Chaque mois, {t} % des arbres sont vendus, puis on en plante {c}.
- wrong: Chaque mois, {100 - t} % des arbres sont vendus, puis on en plante {c}.
- wrong: Chaque mois, le nombre d’arbres augmente de {100 - t} %, puis on en plante {c}.
- wrong: Chaque mois, {t} arbres sont vendus, puis on en plante {c}.
- hint: Multiplier par {dec: q}, c’est garder {100 - t} %.
- solution: Multiplier par {dec: q}, c’est garder {100 - t} %, donc perdre {t} %.
- solution: Ajouter {c}, c’est planter {c} arbres.

## su-mod-08

- level: defis
- draw: a = 2..6
- question: On empile des boîtes. L’étage du haut, numéro 1, a {a} boîtes. Chaque étage a une boîte de plus que celui du dessus. On note $u_n$ le nombre total de boîtes des $n$ premiers étages. Exprimez $u_(n+1)$ en fonction de $u_n$ et de $n$.
- expect: sequence
- answer: u_n + n + {a}
- wrong: u_n + n + {a-1}
- wrong: u_n + {a}
- wrong: u_n + n + {a+1}
- hint: Combien de boîtes l’étage $n + 1$ a-t-il ?
- solution: L’étage 1 a {a} boîtes. L’étage $n + 1$ est $n$ étages plus bas : il en a ${a} + n$.
- solution: On ajoute cet étage au total :
- solution: $u_(n+1) = u_n + n + {a}$

## su-mod-09

- level: defis
- draw: t = 20 | 25 | 40 | 50 ; b = 2..6 ; a = 4 | 8 | 10
- let: q = 1 - t/100 ; c = 10*b ; s = 100*a ; k = q*s + c ; m = q*k + c
- question: Un étang contient {s} poissons. Chaque année, on en pêche {t} %, puis on en remet {c}. Combien y a-t-il de poissons après 2 ans ?
- expect: number
- answer: {m}
- wrong: {k}
- wrong: {(1 - 2*t/100)*s + 2*c}
- wrong: {q*q*s + c}
- where: m = round(m) ; k = round(k)
- hint: Calculez le nombre de poissons après 1 an, puis recommencez.
- solution: Pêcher {t} %, c’est multiplier par {dec: q}. Puis on ajoute {c}.
- solution: Après 1 an : ${dec: q} × {s} + {c} = {k}$.
- solution: Après 2 ans : ${dec: q} × {k} + {c} = {m}$.

## su-mod-10

- level: defis
- draw: t = 10 | 20 | 25 | 40 ; m = 2..9
- let: n = 100*m ; c = n*t/100
- question: Chaque année, un club perd {t} % de ses membres, puis {c} personnes s’inscrivent. Pour quel nombre de membres l’effectif reste-t-il le même d’une année à l’autre ?
- expect: number
- answer: {n}
- wrong: {c}
- wrong: {c*(100+t)/100}
- wrong: {2*n}
- hint: Notez $x$ ce nombre. Après une année, il doit y avoir encore $x$ membres.
- solution: On note $x$ ce nombre. Après une année, il y a ${dec: 1-t/100}x + {c}$ membres. On veut le même nombre :
- solution: $x = {dec: 1-t/100}x + {c}$
- solution: ${dec: t/100}x = {c}$
- solution: $x = {c}/{dec: t/100} = {n}$
- solution: Avec {n} membres, il en part {c}, et il en arrive {c}.
