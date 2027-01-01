---
id: sd-pro-12
level: defis
skill: sd-pro
sheet: variations
draw: p = 4 | 8 | 12 | 15 ; q = 3 | 5 | 6 | 8 | 9
where: q < p ; isSquare(p^2 + q^2) = 1
let: s = p + q ; h = p*q/2 ; y = (p + q - round((p^2 + q^2)^(1/2)))/2 ; g = p + q - y ; u = q/5 ; e = 2*p/5 ; t = (q - q/5)/2
figure: plan: {p} {q} | zone: {e},0 {e+u},0 {e+u},{t} {p},{t} {p},{t+u} {e+u},{t+u} {e+u},{q} {e},{q} {e},{t+u} 0,{t+u} 0,{t} {e},{t} | shape: 0,0 {p},0 {p},{q} 0,{q} | label: {e+u/2},0 n x | label: 0,{t+u/2} w x | label: {3*p/4},{q} s {p} | label: {p},{q/6} e {q}
---

# Le drapeau à croix

Un drapeau rectangulaire mesure ${p}$ dm sur ${q}$ dm. Il porte une croix dont les deux bandes ont la même largeur $x$, en dm. On cherche quelle largeur donner aux bandes.

## Question

- question: Les deux bandes se croisent : leur partie commune est un carré, à ne compter qu’une fois. Quelle est l’aire de la croix, en dm² ?
- expect: choice
- answer: ${p}x + {q}x - x^2$
- wrong: ${p}x + {q}x$
- wrong: ${p}x + {q}x - 2x^2$
- wrong: ${p*q} - x^2$
- hint: Ajoutez les aires des deux bandes, puis retirez une fois le carré.
- solution: La bande horizontale a pour aire ${p}x$, et la bande verticale ${q}x$.
- solution: Leur partie commune est un carré de côté $x$. Il est compté deux fois : on le retire une fois.
- solution: L’aire est ${p}x + {q}x - x^2$.

## Question

- question: On note $f(x)$ cette aire. Donnez la forme développée et réduite de $f(x)$.
- expect: expanded
- answer: -x^2 + {s}x
- wrong: x^2 + {s}x
- wrong: -x^2 + {p*q}x
- wrong: -x^2 - {s}x
- solution: On réduit les termes en $x$ :
- solution: $f(x) = {p}x + {q}x - x^2 = -x^2 + {s}x$

## Question

- question: Calculez $α$, la valeur de $x$ où $f$ change de sens de variation sur $ℝ$.
- expect: number
- answer: {s/2}
- wrong: {s}
- wrong: {-s/2}
- wrong: {q/2}
- hint: $α = -b/(2a)$.
- solution: $α = -b/(2a) = -{s}/(2 × (-1)) = {s/2}$

## Question

- question: La largeur $x$ va de 0 à ${q}$ dm. Regardez si $α$ est dans cet intervalle, puis dressez le tableau de variations de $f$ sur $[0 ; {q}]$.
- expect: table
- answer: table: 0 ; {q} | 0 ↗ {p*q}
- wrong: table: 0 ; {s/2} ; {q} | 0 ↗ {s^2/4} ↘ {p*q}
- wrong: table: 0 ; {q} | 0 ↘ {-p*q}
- wrong: table: 0 ; {q/2} ; {q} | 0 ↗ {p*q} ↘ 0
- hint: Si $α$ n’est pas dans l’intervalle, il n’y a qu’une seule flèche.
- solution: ${s/2} > {q}$ : $α$ n’est pas dans l’intervalle $[0 ; {q}]$. $f$ n’y change donc pas de sens.
- solution: $a = -1$ est négatif : $f$ est croissante avant $α$, donc sur tout l’intervalle.
- solution: $f(0) = 0$
- solution: $f({q}) = -{q}^2 + {s} × {q} = -{q^2} + {s*q} = {p*q}$
- solution: table: 0 ; {q} | 0 ↗ {p*q}

## Question

- question: La moitié du drapeau a une aire de ${h}$ dm². Pour quelle largeur $x$ la croix a-t-elle exactement cette aire ?
- expect: number
- answer: {y}
- wrong: {g}
- wrong: {q/2}
- wrong: {y + 1}
- hint: Résolvez $f(x) = {h}$. Vérifiez que votre solution est dans l’intervalle.
- solution: L’aire du drapeau est ${p} × {q} = {p*q}$, et sa moitié est ${h}$. On résout :
- solution: $-x^2 + {s}x = {h}$
- solution: $-x^2 + {s}x - {h} = 0$
- solution: $Δ = b^2 - 4ac = {s}^2 - 4 × (-1) × (-{h}) = {s^2} - {4*h} = {p^2 + q^2}$
- solution: $√Δ = √{p^2 + q^2} = {s - 2*y}$
- solution: $x_1 = (-b + √Δ)/(2a) = (-{s} + {s - 2*y})/(-2) = {y}$
- solution: $x_2 = (-b - √Δ)/(2a) = (-{s} - {s - 2*y})/(-2) = {g}$
- solution: La largeur est au plus ${q}$, donc ${g}$ ne convient pas.
- solution: Les bandes doivent mesurer ${y}$ dm de large.

## Question

- question: À l’aide du tableau de variations, dites pour quelles largeurs la croix couvre au moins la moitié du drapeau.
- expect: interval
- answer: [{y} ; {q}]
- wrong: [0 ; {y}]
- wrong: ]{y} ; {g}[
- wrong: [{y} ; +∞[
- hint: Servez-vous du tableau de variations : $f$ est croissante.
- solution: On cherche les $x$ de $[0 ; {q}]$ tels que $f(x) ≥ {h}$.
- solution: On sait que $f({y}) = {h}$, et que $f$ est croissante sur $[0 ; {q}]$.
- solution: Donc $f(x) ≥ {h}$ quand $x ≥ {y}$.
- solution: $S = [{y} ; {q}]$
