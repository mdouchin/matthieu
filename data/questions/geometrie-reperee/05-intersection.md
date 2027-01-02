---
skill: gr-sec
sheet: gr-intersection
---

# Point d’intersection

## gr-sec-01

- level: bases
- draw: a = 2..5 ; b = -5..5 ; c = -5..5 ; d = 2..5 ; p = -4..4 ; q = -4..4 ; t = 0 | 1
- where: b ≠ 0 ; c ≠ 0 ; a*d - b*c ≠ 0 ; p ≠ 0 ; q ≠ 0
- let: e = 0 - a*p - b*q ; f = t - c*p - d*q
- question: Les droites $d$ et $d'$ ont pour équations ${a}x + {b}y + {e} = 0$ et ${c}x + {d}y + {f} = 0$. Le point $I({p} ; {q})$ est-il leur point d’intersection ?
- expect: choice
- answer: {if: t = 0 | oui | non}
- wrong: {if: t = 0 | non | oui}
- hint: Il doit vérifier les deux équations.
- solution: Sur $d$ : ${a} × ({p}) + ({b}) × ({q}) + ({e}) = 0$
- solution: Sur $d'$ : ${c} × ({p}) + {d} × ({q}) + ({f}) = {t}$
- solution: {if: t = 0 | Le point est sur les deux droites : c’est leur point d’intersection. | Le point est sur $d$, mais pas sur $d'$.}

## gr-sec-02

- level: bases
- draw: m = -4..4 ; p = 1..4 ; a = 1..4 ; b = 1..4
- where: m ≠ 0 ; a + b*m ≠ 0
- question: Trouvez le point d’intersection des droites d’équations $y = {m}x$ et ${a}x + {b}y + {-(a + b*m)*p} = 0$.
- expect: point
- answer: ({p} ; {m*p})
- wrong: ({m*p} ; {p})
- wrong: ({p} ; {-m*p})
- wrong: ({p} ; {p + m})
- hint: Remplacez $y$ par ${m}x$ dans la seconde équation.
- solution: ${a}x + {b} × ({m}x) + ({-(a + b*m)*p}) = 0$
- solution: ${a + b*m}x = {(a + b*m)*p}$, donc $x = {p}$.
- solution: $y = {m} × {p} = {m*p}$
- solution: Le point est $({p} ; {m*p})$.

## gr-sec-03

- level: bases
- draw: a = 1..6 ; b = 1..3 ; p = -5..5 ; q = -5..5 ; t = 0 | 1
- where: p ≠ 0 ; q ≠ 0 ; p ≠ q ; a ≠ b
- question: Trouvez le point d’intersection des droites d’équations ${if: t = 0 | x = {p} | y = {q}}$ et ${a}x + {b}y + {-a*p - b*q} = 0$.
- expect: point
- answer: ({p} ; {q})
- wrong: ({q} ; {p})
- wrong: {if: t = 0 | ({p} ; {-q}) | ({-p} ; {q})}
- wrong: {if: t = 0 | ({p} ; 0) | (0 ; {q})}
- hint: Une coordonnée est déjà connue.
- solution: On remplace {if: t = 0 | $x$ par ${p}$ | $y$ par ${q}$} dans la seconde équation.
- solution: {if: t = 0 | ${b}y = {b*q}$, donc $y = {q}$. | ${a}x = {a*p}$, donc $x = {p}$.}
- solution: Le point est $({p} ; {q})$.

## gr-sec-04

- level: methodes
- draw: m = -3..3 ; k = -5..5 ; a = 2..5 ; b = -4..4 ; p = -4..4
- where: m ≠ 0 ; k ≠ 0 ; b ≠ 0 ; a + b*m ≠ 0 ; p ≠ 0 ; m*p + k ≠ p ; m*p + k ≠ 0
- let: q = m*p + k ; c = 0 - a*p - b*q
- question: Trouvez le point d’intersection des droites d’équations ${m}x - y + {k} = 0$ et ${a}x + {b}y + {c} = 0$.
- expect: point
- answer: ({p} ; {q})
- wrong: ({q} ; {p})
- wrong: ({-p} ; {-m*p + k})
- wrong: ({p} ; {-q})
- hint: La première équation donne $y$ en fonction de $x$.
- solution: La première équation donne $y = {m}x + {k}$.
- solution: On remplace : ${a}x + ({b})({m}x + {k}) + ({c}) = 0$.
- solution: ${a + b*m}x + ({b*k + c}) = 0$, donc $x = {p}$.
- solution: $y = {m} × ({p}) + ({k}) = {q}$. Le point est $({p} ; {q})$.

## gr-sec-05

- level: methodes
- draw: a = 2..5 ; b = 2..5 ; c = 2..5 ; d = 2..5 ; p = -3..4 ; q = -3..4
- where: p ≠ 0 ; q ≠ 0 ; p ≠ q ; gcd(a;b) = 1 ; gcd(c;d) = 1 ; a*p + b*q ≠ 0
- question: Trouvez le point d’intersection des droites d’équations ${a}x + {b}y = {a*p + b*q}$ et ${c}x - {d}y = {c*p - d*q}$.
- expect: point
- answer: ({p} ; {q})
- wrong: ({q} ; {p})
- wrong: ({p} ; {-q})
- wrong: ({-p} ; {q})
- hint: Multipliez la première équation par ${d}$ et la seconde par ${b}$, puis ajoutez.
- solution: On multiplie la première par ${d}$ : ${a*d}x + {b*d}y = {d*(a*p + b*q)}$.
- solution: On multiplie la seconde par ${b}$ : ${b*c}x - {b*d}y = {b*(c*p - d*q)}$.
- solution: On ajoute : ${a*d + b*c}x = {(a*d + b*c)*p}$, donc $x = {p}$.
- solution: ${a} × ({p}) + {b}y = {a*p + b*q}$, donc $y = {q}$. Le point est $({p} ; {q})$.

## gr-sec-06

- level: methodes
- draw: a = 1..5 ; b = -5..5 ; k = -3 | -2 | 2 | 3 ; t = 0 | 1 | 2 ; c = 1..7
- where: b ≠ 0 ; abs(b) ≠ a
- let: q = b*k*(1 - t)*(2 - t)/2 + b*k*t*(2 - t) - b*k*t*(t - 1)/2 ; r = c*k + t*(2 - t)
- question: Combien de points communs ont les droites d’équations ${a}x + {b}y + {c} = 0$ et ${a*k}x + {q}y + {r} = 0$ ?
- expect: choice
- answer: {if: t = 0 | une infinité | {if: t = 1 | aucun | un seul}}
- wrong: {if: t = 0 | aucun | une infinité}
- wrong: {if: t = 2 | aucun | un seul}
- hint: Comparez les vecteurs normaux, puis les équations entières.
- solution: Les vecteurs normaux sont $({a} ; {b})$ et $({a*k} ; {q})$. {if: t = 2 | Ils ne sont pas colinéaires | Ils sont colinéaires, avec le facteur {k}}.
- solution: {if: t = 0 | La seconde équation est la première, multipliée par ${k}$ : c’est la même droite. | {if: t = 1 | Mais ${k} × {c} = {c*k}$, et non ${r}$ : les droites sont parallèles, et distinctes. | Les droites se coupent en un seul point.}}

## gr-sec-07

- level: defis
- draw: m = -3..3 ; n = -3..3 ; p = -4..4 ; q = -4..4 ; a = 1..5
- where: m ≠ n ; m ≠ 0 ; n ≠ 0 ; p ≠ 0 ; q ≠ 0 ; p + a ≠ 0
- question: Les droites d’équations $y = {m}x + {q - m*p}$ et $y = {n}x + {q - n*p}$ se coupent en $I$. Pour quelle valeur de $c$ la droite d’équation ${a}x + y + c = 0$ passe-t-elle aussi par $I$ ?
- expect: number
- answer: {-a*p - q}
- wrong: {a*p + q}
- wrong: {q - a*p}
- wrong: {a*p - q}
- hint: Trouvez d’abord les coordonnées de $I$.
- solution: ${m}x + {q - m*p} = {n}x + {q - n*p}$
- solution: ${m - n}x = {(m - n)*p}$, donc $x = {p}$.
- solution: $y = {m} × ({p}) + ({q - m*p}) = {q}$ : $I({p} ; {q})$.
- solution: ${a} × ({p}) + ({q}) + c = 0$, donc $c = {-a*p - q}$.

## gr-sec-08

- level: defis
- draw: a = 1..4 ; b = 1..4 ; h = 2..6 ; w = 3..9
- where: a ≠ b ; round(w^2/h) = w^2/h ; w^2/h ≠ h*a*b ; w^2/h ≠ w*a
- question: On donne $A(0 ; 0)$, $B({w*(a + b)} ; 0)$, et $C({w*a} ; {h*a*b})$. La hauteur issue de $A$ coupe la hauteur issue de $C$ en un point $H$. Quelles sont ses coordonnées ?
- expect: point
- answer: ({w*a} ; {w^2/h})
- wrong: ({w*a} ; {h*a*b})
- wrong: ({w*a} ; 0)
- wrong: ({w^2/h} ; {w*a})
- hint: La hauteur issue de $C$ est verticale. Pour l’autre, $vec(BC)$ est normal.
- solution: $(AB)$ est l’axe des abscisses : la hauteur issue de $C$ est la droite $x = {w*a}$.
- solution: $vec(BC)({-w*b} ; {h*a*b})$ est normal à la hauteur issue de $A$, qui passe par l’origine : ${-w*b}x + {h*a*b}y = 0$.
- solution: Avec $x = {w*a}$ : ${h*a*b}y = {w*b} × {w*a} = {w^2*a*b}$.
- solution: $y = {w^2/h}$. Le point est $H({w*a} ; {w^2/h})$.

## gr-sec-09

- level: defis
- draw: r = -3..4 ; s = -3..4 ; c = -4..4
- where: r < s ; r ≠ 0 ; s ≠ 0 ; r + s ≠ 0 ; c ≠ 0
- question: La droite d’équation ${r + s}x - y + {c} = 0$ coupe la parabole d’équation $y = x^2 + {r*s + c}$ en deux points. Quelles sont leurs abscisses ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: 0 ; {r + s}
- wrong: {r + s}
- hint: Écrivez $y$ en fonction de $x$ pour la droite, puis l’égalité des deux $y$.
- solution: La droite s’écrit $y = {r + s}x + {c}$.
- solution: $x^2 + {r*s + c} = {r + s}x + {c}$
- solution: $x^2 - {r + s}x + {r*s} = 0$
- solution: $Δ = ({r + s})^2 - 4 × ({r*s}) = {(r - s)^2}$
- solution: $x = {r}$ ou $x = {s}$
