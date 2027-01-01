---
skill: su-geo
sheet: geometrique
---

# Suites géométriques

## su-geo-01

- level: bases
- draw: a = 2..12 ; q = 2 | 3 | 4 | 5 | -2 | -3 | 1/2 | 3/2
- where: a*q = round(a*q)
- question: Une suite géométrique commence par $u_0 = {a}$ et $u_1 = {a*q}$. Quelle est sa raison ?
- expect: number
- answer: {q}
- wrong: {1/q}
- wrong: {a*q - a}
- wrong: {-q}
- hint: Par quel nombre multiplie-t-on $u_0$ pour obtenir $u_1$ ?
- solution: On divise un terme par celui qui le précède :
- solution: $q = u_1/u_0 = {a*q}/{a} = {q}$

## su-geo-02

- level: bases
- sheet: geometrique-terme
- draw: a = 2..9 ; q = 2 | 3 | 4 | 5 | 6 | 7 | -2 | -3 | 1/2 | 1/3
- where: a ≠ q
- question: Soit $u$ la suite géométrique avec $u_0 = {a}$ et $q = {q}$. Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {a} × ({q})^n
- wrong: ({a*q})^n
- wrong: {a} + {q}n
- wrong: {a} × ({q})^(n-1)
- hint: On multiplie $n$ fois par la raison.
- solution: De $u_0$ à $u_n$, on multiplie $n$ fois par la raison :
- solution: $u_n = u_0 × q^n$
- solution: $u_n = {a} × ({q})^n$

## su-geo-03

- level: bases
- sheet: geometrique-terme
- draw: a = 2..9 ; q = 2 | 3 | 10 | -2 ; n = 3..5
- question: Soit $u$ la suite géométrique avec $u_0 = {a}$ et $q = {q}$. Calculez $u_{n}$.
- expect: number
- answer: {a*q^n}
- wrong: {a*q*n}
- wrong: {a*q^(n+1)}
- wrong: {a + q^n}
- hint: $u_n = u_0 × q^n$. La puissance d’abord.
- solution: On calcule la puissance, puis on multiplie :
- solution: $u_{n} = {a} × ({q})^{n} = {a} × ({q^n}) = {a*q^n}$

## su-geo-04

- level: bases
- draw: a = 2..5 ; q = 2 | 3 | 4 ; d = 0 | 2 | -1
- let: b = a*q ; c = b*q + d
- question: Une suite commence par {a}, {b}, {c}. Que peut-on dire ?
- expect: choice
- answer: {if: d = 0 | Elle peut être géométrique, mais trois termes ne le prouvent pas. | Elle n’est pas géométrique.}
- wrong: {if: d = 0 | Elle n’est pas géométrique. | Elle peut être géométrique, mais trois termes ne le prouvent pas.}
- wrong: Elle est géométrique, c’est certain.
- hint: Comparez les deux quotients.
- solution: On calcule les deux quotients :
- solution: ${b}/{a} = {q}$
- solution: {if: d = 0 | ${c}/{b} = {q}$ | ${c}/{b} ≈ {dec: round(100*c/b)/100}$}
- solution: {if: d = 0 | Ils sont égaux. Mais on ne sait rien des termes suivants : il faudrait le vérifier pour tous les rangs. | Ils ne sont pas égaux : la suite n’est pas géométrique.}

## su-geo-05

- level: methodes
- draw: t = 3..40 ; s = 1 | -1
- question: Le prix d’un objet {if: s = 1 | augmente | baisse} de {t} % par an. Les prix, année après année, forment une suite géométrique. Quelle est sa raison ?
- expect: number
- answer: {dec: 1 + s*t/100}
- wrong: {dec: 1 - s*t/100}
- wrong: {dec: t/100}
- wrong: {t}
- hint: Quel pourcentage de l’ancien prix faut-il payer ?
- solution: {if: s = 1 | Une hausse de {t} % : | Une baisse de {t} % :}
- solution: $q = 1 {if: s = 1 | + | -} {t}/100 = {dec: 1 + s*t/100}$

## su-geo-06

- level: methodes
- sheet: geometrique-terme
- draw: a = 2..9 ; q = 2 | 3 | 4 | 5
- where: a ≠ q
- question: Soit $u$ la suite géométrique avec $u_1 = {a}$ et $q = {q}$. Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {a} × {q}^(n-1)
- wrong: {a} × {q}^n
- wrong: {a} × {q}^(n+1)
- wrong: {a} + {q}(n - 1)
- hint: Combien de fois multiplie-t-on de $u_1$ à $u_n$ ?
- solution: De $u_1$ à $u_n$, on multiplie $n - 1$ fois par la raison :
- solution: $u_n = u_1 × q^(n-1)$
- solution: $u_n = {a} × {q}^(n-1)$

## su-geo-07

- level: methodes
- sheet: geometrique-terme
- draw: a = 2..7 ; q = 2..6 ; p = 1..5
- question: Une suite géométrique a tous ses termes positifs. On sait que $u_{p} = {a}$ et $u_{p+2} = {a*q^2}$. Quelle est sa raison ?
- expect: number
- answer: {q}
- wrong: {q^2}
- wrong: {q^2/2}
- wrong: {-q}
- hint: De $u_{p}$ à $u_{p+2}$, on multiplie deux fois par $q$.
- solution: De $u_{p}$ à $u_{p+2}$, on multiplie deux fois par $q$ :
- solution: $q^2 = {a*q^2}/{a} = {q^2}$
- solution: Donc $q = {q}$ ou $q = {-q}$. Les termes sont positifs, donc $q = {q}$.

## su-geo-08

- level: methodes
- draw: a = 2..9 ; q = 2..7
- where: a ≠ q
- question: Soit $u_n = {a} × {q}^n$. Calculez $u_(n+1)/u_n$.
- expect: number
- answer: {q}
- wrong: {a*q}
- wrong: {a}
- wrong: {1/q}
- hint: ${q}^(n+1) = {q}^n × {q}$.
- solution: $u_(n+1) = {a} × {q}^(n+1) = {a} × {q}^n × {q}$
- solution: On divise par $u_n = {a} × {q}^n$ :
- solution: $u_(n+1)/u_n = ({a} × {q}^n × {q})/({a} × {q}^n) = {q}$
- solution: Ce nombre ne dépend pas de $n$ : la suite est géométrique, de raison {q}.

## su-geo-09

- level: defis
- draw: a = 2..5 ; m = -6..6
- where: m ≠ 0
- let: b = m - a*m
- question: Soit $u_(n+1) = {a}u_n + {b}$. On pose $v_n = u_n + {-m}$. Exprimez $v_(n+1)$ en fonction de $v_n$.
- expect: sequence
- answer: {a}v_n
- wrong: {a}v_n + {b}
- wrong: v_n + {a}
- wrong: {-m}v_n
- hint: Écrivez $v_(n+1) = u_(n+1) + {-m}$, puis remplacez $u_(n+1)$.
- solution: On écrit $v_(n+1)$ avec sa définition, puis on remplace $u_(n+1)$ :
- solution: $v_(n+1) = u_(n+1) + {-m}$
- solution: $v_(n+1) = {a}u_n + {b} + {-m} = {a}u_n + {b-m}$
- solution: On met {a} en facteur :
- solution: $v_(n+1) = {a}(u_n + {-m}) = {a}v_n$
- solution: La suite $v$ est géométrique, de raison {a}.

## su-geo-10

- level: defis
- sheet: geometrique-terme
- draw: a = 2..5 ; m = -6..6 ; c = 2..8
- where: m ≠ 0 ; c + m ≠ 0
- question: Une suite $u$ a pour premier terme $u_0 = {c + m}$. On pose $v_n = u_n + {-m}$, et on sait que $v$ est géométrique, de raison {a}. Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {c} × {a}^n + {m}
- wrong: {c} × {a}^n
- wrong: {c} × {a}^n + {-m}
- wrong: {c+m} × {a}^n
- hint: Calculez $v_0$, puis écrivez $v_n$ en fonction de $n$.
- solution: On calcule $v_0$ :
- solution: $v_0 = u_0 + {-m} = {c+m} + {-m} = {c}$
- solution: Donc $v_n = {c} × {a}^n$. On revient à $u_n$ :
- solution: $u_n = v_n + {m} = {c} × {a}^n + {m}$

## su-geo-11

- level: defis
- sheet: geometrique-terme
- draw: t = 10 | 20 | 30 | 40 | 50 | 60
- let: q = 1 + t/100 ; s = q^2*100 - 100
- question: Un prix a augmenté en tout de {s} % en deux ans. Quel est le taux annuel moyen, en pourcentage ?
- expect: number
- answer: {t}
- wrong: {s/2}
- wrong: {q}
- wrong: {t + 5}
- hint: On cherche $q$ positif tel que $q^2 = {dec: q^2}$.
- solution: En deux ans, on multiplie par $1 + {s}/100 = {dec: q^2}$.
- solution: Si on multiplie par $q$ chaque année :
- solution: $q^2 = {dec: q^2}$
- solution: $q$ est positif, donc $q = √{dec: q^2} = {dec: q}$.
- solution: Multiplier par {dec: q}, c’est augmenter de {t} %.

## su-geo-12

- level: defis
- draw: x = 2..9 ; q = 2 | 3 | 4
- let: a = x*(q-1) ; b = x*(q^2-1)
- question: Les nombres $x$, $x + {a}$ et $x + {b}$ sont, dans cet ordre, trois termes non nuls qui se suivent d’une suite géométrique. Trouvez $x$.
- expect: number
- answer: {x}
- wrong: {q}
- wrong: {a}
- wrong: {-x}
- hint: Les deux quotients sont égaux. Faites un produit en croix.
- solution: On passe de chaque nombre au suivant en multipliant par la même raison. Les deux quotients sont donc égaux :
- solution: $(x + {a})/x = (x + {b})/(x + {a})$
- solution: On fait un produit en croix :
- solution: $(x + {a})^2 = x(x + {b})$
- solution: $x^2 + {2*a}x + {a^2} = x^2 + {b}x$
- solution: Les $x^2$ s’éliminent :
- solution: ${b-2*a}x = {a^2}$
- solution: $x = {a^2}/{b-2*a} = {x}$

## su-geo-13

- level: defis
- draw: a = 3..6 ; c = 1..6
- where: a ≠ c
- let: b = c*(a-1)
- question: Soit $u_(n+1) = {a}u_n + {b}$. On pose $v_n = u_n + c$. Pour quelle valeur de $c$ la suite $v$ est-elle géométrique ?
- expect: number
- answer: {c}
- wrong: {b}
- wrong: {-c}
- wrong: {a}
- hint: On veut $v_(n+1) = {a}v_n$. Écrivez les deux membres avec $u_n$.
- solution: On écrit $v_(n+1)$ avec $u_n$ :
- solution: $v_(n+1) = u_(n+1) + c = {a}u_n + {b} + c$
- solution: On veut que ce soit ${a}v_n = {a}u_n + {a}c$. Il faut donc :
- solution: ${b} + c = {a}c$
- solution: ${a-1}c = {b}$
- solution: $c = {b}/{a-1} = {c}$

## su-geo-14

- level: bases
- sheet: geometrique-terme
- draw: a = 3..12 ; n = 4..8
- question: Dans une goutte d’eau, il y a {a} bactéries. Leur nombre double chaque heure. Combien y en a-t-il après {n} heures ?
- expect: number
- answer: {a*2^n}
- wrong: {2*a*n}
- wrong: {a*2^(n+1)}
- wrong: {a + 2^n}
- hint: C’est une suite géométrique de raison 2.
- solution: On note $u_n$ leur nombre après $n$ heures. La suite est géométrique, avec $u_0 = {a}$ et $q = 2$ :
- solution: $u_{n} = {a} × 2^{n} = {a} × {2^n} = {a*2^n}$

## su-geo-15

- level: methodes
- sheet: geometrique-terme
- draw: a = 2..5 ; q = 2 | 3 | 4
- where: a ≠ q
- question: Une suite géométrique a pour premier terme $u_0 = {a}$ et pour raison {q}. Un élève écrit $u_3 = {a*q}^3$. Quelle est son erreur ?
- expect: choice
- answer: la puissance porte sur {q} seulement, pas sur {a}
- wrong: il fallait multiplier par 3, et non prendre une puissance
- wrong: l’exposant devait être 4, et non 3
- wrong: aucune, son calcul est juste
- hint: Écrivez $u_1$, $u_2$ et $u_3$ en multipliant à chaque fois par {q}.
- solution: On part de {a}, et on multiplie trois fois par {q} :
- solution: $u_3 = {a} × {q}^3 = {a} × {q^3} = {a*q^3}$
- solution: Dans ${a*q}^3$, le nombre {a} serait compté trois fois.

## su-geo-16

- level: defis
- sheet: geometrique-terme
- draw: a = 2..7 ; q = 2 | 3 ; p = 1 | 2
- question: Une suite géométrique vérifie $u_{p} = {a*q^p}$ et $u_{p+3} = {a*q^(p+3)}$. Que vaut $u_0$ ?
- expect: number
- answer: {a}
- wrong: {a*q^p}
- wrong: {a*q^(p+1)}
- wrong: {a+1}
- hint: De $u_{p}$ à $u_{p+3}$, on multiplie trois fois par $q$. Trouvez $q$, puis revenez à $u_0$.
- solution: De $u_{p}$ à $u_{p+3}$, on multiplie trois fois par $q$ :
- solution: $q^3 = {a*q^(p+3)}/{a*q^p} = {q^3}$
- solution: Comme ${q}^3 = {q^3}$, la raison est $q = {q}$.
- solution: On revient à $u_0$ en divisant :
- solution: $u_0 = {a*q^p}/{q^p} = {a}$
