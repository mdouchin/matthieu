---
skill: pb-tab
sheet: tableau-croise
---

# Tableaux croisés

## pb-tab-01

- level: bases
- draw: a = 10..45 ; b = 8..35 ; c = 10..45 ; d = 8..35
- where: n ≤ 140 ; a ≠ c ; b ≠ c ; a ≠ b ; a ≠ d
- let: n = a + b + c + d
- figure: grid: ; Demi-pens. ; Externes ; Total | Filles ; {a} ; {b} ; {a+b} | Garçons ; {c} ; {d} ; {c+d} | Total ; {a+c} ; {b+d} ; {n}
- question: On choisit un élève au hasard. Quelle est la probabilité que ce soit une fille ?
- expect: number
- answer: {(a+b)/n}
- wrong: {(c+d)/n}
- wrong: {a/n}
- wrong: {a/(a+b)}
- solution: Il y a {a+b} filles sur {n} élèves : la probabilité est ${a+b}/{n}{if: gcd(a+b;n) > 1 | = {(a+b)/n} | }$.

## pb-tab-02

- level: bases
- draw: a = 10..45 ; b = 8..35 ; c = 10..45 ; d = 8..35
- where: n ≤ 140 ; a ≠ c ; b ≠ c ; a ≠ b ; a ≠ d
- let: n = a + b + c + d
- figure: grid: ; Demi-pens. ; Externes ; Total | Filles ; {a} ; {b} ; {a+b} | Garçons ; {c} ; {d} ; {c+d} | Total ; {a+c} ; {b+d} ; {n}
- question: On choisit un élève au hasard. Quelle est la probabilité que ce soit une fille demi-pensionnaire ?
- expect: number
- answer: {a/n}
- wrong: {a/(a+b)}
- wrong: {a/(a+c)}
- wrong: {(a+b)/n}
- hint: L’élève est choisi parmi tous.
- solution: {a} élèves sont à la fois des filles et demi-pensionnaires, sur {n} élèves au total.
- solution: La probabilité est ${a}/{n}{if: gcd(a;n) > 1 | = {a/n} | }$. C’est une intersection.

## pb-tab-03

- level: bases
- draw: a = 10..45 ; b = 8..35 ; c = 10..45 ; d = 8..35
- where: n ≤ 140 ; a ≠ c ; b ≠ c ; a ≠ b ; a ≠ d
- let: n = a + b + c + d
- figure: grid: ; Demi-pens. ; Externes ; Total | Filles ; {a} ; {b} ; {a+b} | Garçons ; {c} ; {d} ; {c+d} | Total ; {a+c} ; {b+d} ; {n}
- question: On choisit une *fille* au hasard. Quelle est la probabilité qu’elle soit demi-pensionnaire ?
- expect: number
- answer: {a/(a+b)}
- wrong: {a/n}
- wrong: {a/(a+c)}
- wrong: {b/(a+b)}
- hint: Regardez seulement la ligne « Filles ».
- solution: On choisit parmi les {a+b} filles. {a} sont demi-pensionnaires.
- solution: La probabilité est ${a}/{a+b}{if: gcd(a;a+b) > 1 | = {a/(a+b)} | }$.
- solution: C’est une probabilité conditionnelle : on divise par le total de la ligne.

## pb-tab-04

- level: methodes
- draw: a = 10..45 ; b = 8..35 ; c = 10..45 ; d = 8..35
- where: n ≤ 140 ; a ≠ c ; b ≠ c ; a ≠ b ; a ≠ d
- let: n = a + b + c + d
- figure: grid: ; Demi-pens. ; Externes ; Total | Filles ; {a} ; {b} ; {a+b} | Garçons ; {c} ; {d} ; {c+d} | Total ; {a+c} ; {b+d} ; {n}
- question: On choisit un élève au hasard. $F$ : « c’est une fille » ; $D$ : « il est demi-pensionnaire ». Calculez $P_D(F)$.
- expect: number
- answer: {a/(a+c)}
- wrong: {a/(a+b)}
- wrong: {a/n}
- wrong: {c/(a+c)}
- hint: Sachant $D$ : regardez seulement les demi-pensionnaires.
- solution: On sait que l’élève est demi-pensionnaire : il est parmi les {a+c} de cette colonne.
- solution: Parmi eux, il y a {a} filles.
- solution: $P_D(F) = {a}/{a+c}{if: gcd(a;a+c) > 1 | = {a/(a+c)} | }$

## pb-tab-05

- level: bases
- draw: a = 10..45 ; b = 8..35 ; c = 10..45 ; d = 8..35
- where: a ≠ c ; b ≠ d ; b ≠ c
- let: n = a + b + c + d
- figure: grid: ; Demi-pens. ; Externes ; Total | Filles ; {a} ;  ; {a+b} | Garçons ;  ; ? ;  | Total ; {a+c} ;  ; {n}
- question: Quel nombre va dans la case marquée d’un point d’interrogation ?
- expect: number
- answer: {d}
- wrong: {b}
- wrong: {c}
- wrong: {b + d}
- hint: Commencez par le total des garçons.
- solution: Total des garçons : ${n} - {a+b} = {c+d}$.
- solution: Garçons demi-pensionnaires : ${a+c} - {a} = {c}$.
- solution: Garçons externes : ${c+d} - {c} = {d}$.

## pb-tab-06

- level: methodes
- draw: a = 10..45 ; b = 8..35 ; c = 10..45 ; d = 8..35
- where: n ≤ 140 ; a ≠ c ; b ≠ c ; a ≠ b ; a ≠ d
- let: n = a + b + c + d
- figure: grid: ; Demi-pens. ; Externes ; Total | Filles ; {a} ; {b} ; {a+b} | Garçons ; {c} ; {d} ; {c+d} | Total ; {a+c} ; {b+d} ; {n}
- question: On choisit un élève au hasard. $F$ : « c’est une fille » ; $D$ : « il est demi-pensionnaire ». Quelle probabilité est égale à ${c}/{a+c}$ ?
- expect: choice
- answer: $P_D(~F)$
- wrong: $P_~F(D)$
- wrong: $P(D ∩ ~F)$
- wrong: $P_D(F)$
- hint: Que compte le dénominateur ?
- solution: Le dénominateur, {a+c}, compte les demi-pensionnaires : on sait $D$.
- solution: Le numérateur, {c}, compte les garçons parmi eux.
- solution: C’est donc $P_D(~F)$.

## pb-tab-07

- level: methodes
- draw: a = 10..45 ; b = 8..35 ; c = 10..45 ; d = 8..35
- where: n ≤ 140 ; a ≠ c ; b ≠ c ; a ≠ b ; a ≠ d
- let: n = a + b + c + d
- figure: grid: ; Demi-pens. ; Externes ; Total | Filles ; {a} ; {b} ; {a+b} | Garçons ; {c} ; {d} ; {c+d} | Total ; {a+c} ; {b+d} ; {n}
- question: On choisit un élève au hasard. $F$ : « c’est une fille » ; $D$ : « il est demi-pensionnaire ». Calculez $P(F ∪ D)$.
- expect: number
- answer: {(a+b+c)/n}
- wrong: {(2*a+b+c)/n}
- wrong: {a/n}
- wrong: {(b+c)/n}
- hint: Quels élèves ne sont ni l’un ni l’autre ?
- solution: Le contraire de $F ∪ D$ est « c’est un garçon externe » : {d} élèves.
- solution: $P(F ∪ D) = 1 - {d}/{n} = {a+b+c}/{n}{if: gcd(a+b+c;n) > 1 | = {(a+b+c)/n} | }$

## pb-tab-08

- level: defis
- draw: n = 200 | 400 | 500 ; p = 40 | 45 | 55 | 60 ; q = 20 | 30 | 40 | 60 ; e = 11..40
- let: f = n*p/100 ; g = f*q/100 ; t = g + e
- question: Un lycée compte {n} élèves en première, dont {p} % de filles. {q} % des filles font du sport au lycée. En tout, {t} élèves de première font du sport au lycée. Combien de garçons en font ?
- expect: number
- answer: {e}
- wrong: {t}
- wrong: {n - f}
- wrong: {g}
- hint: Construisez le tableau, en commençant par le nombre de filles.
- solution: Nombre de filles : ${p}/100 × {n} = {f}$.
- solution: Filles qui font du sport : ${q}/100 × {f} = {g}$.
- solution: Garçons qui en font : ${t} - {g} = {e}$.

## pb-tab-09

- level: defis
- sheet: independance
- draw: n = 100 | 200 ; r = 2 | 3 | 4 | 6 | 7 ; k = 2 | 3 | 6 | 8
- where: r ≠ k
- let: a = n*r/10 ; b = n*k/10 ; c = a*b/n
- figure: grid: ; $B$ ; $~B$ ; Total | $A$ ; ? ; ; {a} | $~A$ ; ; ; {n-a} | Total ; {b} ; {n-b} ; {n}
- question: On choisit une personne au hasard parmi ces {n}. Quel effectif faut-il à la place du point d’interrogation pour que $A$ et $B$ soient indépendants ?
- expect: number
- answer: {c}
- wrong: {min(a;b)}
- wrong: {a/2}
- wrong: {b/2}
- hint: Il faut $P(A ∩ B) = P(A) × P(B)$.
- solution: $P(A) × P(B) = {a}/{n} × {b}/{n} = {dec: r/10} × {dec: k/10} = {dec: r*k/100}$
- solution: L’effectif cherché est ${dec: r*k/100} × {n} = {c}$.
- solution: Vérification dans la ligne $A$ : ${c}/{a} = {dec: k/10}$, comme dans tout le tableau.

## pb-tab-10

- level: defis
- draw: n = 200 | 400 | 500 ; p = 40 | 45 | 55 | 60 ; q = 20 | 25 | 40 | 50 ; r = 10 | 20 | 30 | 60
- let: f = n*p/100 ; m = n - f ; g = f*q/100 ; h = m*r/100 ; s = g + h
- where: g = round(g) ; h = round(h) ; q ≠ r ; g ≠ h ; g/(g+h) ≠ q/100
- question: Un lycée compte {n} élèves, dont {f} filles. {q} % des filles et {r} % des garçons sont internes. On choisit un *interne* au hasard. Quelle est la probabilité que ce soit une fille ?
- expect: number
- answer: {g/(g+h)}
- wrong: {q/100}
- wrong: {g/n}
- wrong: {h/(g+h)}
- hint: Remplissez un tableau avec les effectifs, puis divisez par le nombre d’internes.
- solution: Filles internes : ${q}/100 × {f} = {g}$.
- solution: Il y a ${n} - {f} = {m}$ garçons. Garçons internes : ${r}/100 × {m} = {h}$.
- solution: On met ces effectifs dans un tableau :
- solution: grid: ; Internes ; Externes ; Total | Filles ; {g} ; {f-g} ; {f} | Garçons ; {h} ; {m-h} ; {m} | Total ; {g+h} ; {n-g-h} ; {n}
- solution: On sait que l’élève est interne : on divise par le total des internes.
- solution: ${g}/{g+h}{if: gcd(g;s) > 1 | = {g/s} | }$

## pb-tab-11

- level: defis
- draw: n = 200 | 400 | 500 ; p = 40 | 45 | 55 | 60 ; q = 20 | 40 | 50 | 60 ; w = 30 | 35 | 45 | 50 | 55
- let: f = n*p/100 ; g = f*q/100 ; d = n*w/100 ; e = d - g
- where: g = round(g) ; e > 9 ; e < n - f ; e ≠ g
- question: On choisit au hasard un élève parmi {n}. $F$ : « c’est une fille » ; $D$ : « il est demi-pensionnaire ». On sait que $P(F) = {dec: p/100}$, $P_F(D) = {dec: q/100}$ et $P(D) = {dec: w/100}$. Combien de garçons sont demi-pensionnaires ?
- expect: number
- answer: {e}
- wrong: {d}
- wrong: {g}
- wrong: {n - f}
- hint: Remplissez un tableau avec des effectifs, en commençant par le nombre de filles.
- solution: Nombre de filles : ${dec: p/100} × {n} = {f}$.
- solution: Filles demi-pensionnaires : ${dec: q/100} × {f} = {g}$.
- solution: Demi-pensionnaires en tout : ${dec: w/100} × {n} = {d}$.
- solution: Garçons demi-pensionnaires : ${d} - {g} = {e}$.
- solution: grid: ; Demi-pens. ; Externes ; Total | Filles ; {g} ; {f-g} ; {f} | Garçons ; {e} ; {n-f-e} ; {n-f} | Total ; {d} ; {n-d} ; {n}
