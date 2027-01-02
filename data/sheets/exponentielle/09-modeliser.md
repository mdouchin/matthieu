---
id: exp-modeliser
level: methodes
skills: ex-mod
preview: $u_n = Ae^(kn)$
---

# Croissance et décroissance exponentielles

> Une suite géométrique compte heure par heure, ou année par année. Mais des bactéries ne s’arrêtent pas entre deux heures. Combien y en a-t-il au bout d’une heure et demie ?

Une quantité suit une évolution *exponentielle* quand elle est multipliée par le même nombre à chaque durée égale. Heure par heure, c’est une suite géométrique. En continu, c’est une fonction $f(x) = Ae^(kx)$.

## Le lien avec les suites géométriques

La suite $u_n = e^(an)$ est géométrique, de premier terme 1 et de raison $e^a$.

- En effet, $u_(n+1) = e^(a(n+1)) = e^(an) × e^a = u_n × e^a$.
- Plus généralement, $u_n = Ae^(kn)$ a pour premier terme $A$ et pour raison $e^k$.

cloud: 1 ; 1.49 ; 2.23 ; 3.32 ; 4.95 | y: 0..6

## Lire un modèle

Dans $f(x) = Ae^(kx)$, avec $A > 0$ :

- $A = f(0)$ est la valeur de départ ;
- si $k > 0$, la quantité augmente ; si $k < 0$, elle diminue ;
- $f'(x) = k × f(x)$ : la vitesse est proportionnelle à la quantité présente.

## Durée et multiplication

Si la quantité est multipliée par $q$ en une durée $T$, alors elle est multipliée par $q^n$ en $n$ durées $T$.

- *Demi-vie* d’un corps radioactif : la durée au bout de laquelle il en reste la moitié. Après 3 demi-vies, il reste $(1/2)^3 = 1/8$ du départ.
- Une multiplication par $1,08$ est une hausse de 8 % : on retire 1, puis on multiplie par 100.

## Examples

| Exemple | Explication |
|---|---|
| $u_n = 5e^(2n)$ | géométrique : premier terme 5, raison $e^2$ |
| $f(x) = 200e^(-0,1x)$ | départ 200, décroissance, $f'(x) = -0,1f(x)$ |
| $f(4) = Ae$ | $4k = 1$, donc $k = 1/4$ |
| $e^(0,03) ≈ 1,0305$ | hausse d’environ 3,05 % à chaque unité de temps |

## Trap

« Exponentielle » ne veut pas dire « rapide » : une hausse de 0,1 % par an est exponentielle. Et une décroissance exponentielle l’est aussi.
