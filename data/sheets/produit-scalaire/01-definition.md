---
id: ps-definition
level: bases
skills: ps-ang
preview: $vec(u) • vec(v) = norm(vec(u)) × norm(vec(v)) × cos(θ)$
---

# Le produit scalaire, avec un angle

> On tire une luge avec une corde inclinée : une partie seulement de la force la fait avancer. Comment mesurer ce qui est utile ? Il faut un calcul qui combine deux longueurs *et* un angle.

Le *produit scalaire* de deux vecteurs est un *nombre* : on multiplie leurs longueurs, puis le cosinus de l’angle qu’ils forment. $vec(u) • vec(v) = norm(vec(u)) × norm(vec(v)) × cos(θ)$.

plan: 8 5 | arrow: 0,5 7,5 | arrow: 0,5 3,0.5 | angle: 0,5 7,5 3,0.5 θ | label: 4,5 s vec v | label: 3/2,2.75 nw vec u

$norm(vec(u))$ se lit « norme de $vec(u)$ » : c’est sa longueur. Les deux vecteurs partent du même point. Si l’un d’eux est le vecteur nul $vec(0)$, le produit scalaire vaut 0.

## Le signe dépend de l’angle

| Angle | Cosinus | Produit scalaire |
|---|---|---|
| aigu | positif | positif |
| droit | 0 | 0 |
| obtus | négatif | négatif |

## Les cosinus à connaître

| Angle | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ |
|---|---|---|---|---|---|
| cosinus | 1 | $√3/2$ | $√2/2$ | $1/2$ | 0 |

Pour un angle obtus, on change le signe : $cos(120°) = -cos(60°) = -1/2$, $cos(135°) = -√2/2$ et $cos(150°) = -√3/2$.

## Deux vecteurs colinéaires

- De même sens, l’angle est nul : $vec(u) • vec(v) = norm(vec(u)) × norm(vec(v))$.
- De sens contraires, l’angle est plat et $cos(180°) = -1$ : $vec(u) • vec(v) = -norm(vec(u)) × norm(vec(v))$.
- En particulier, $vec(u) • vec(u) = norm(vec(u))^2$. On l’écrit aussi $vec(u)^2$.

## Avec des points

$vec(AB) • vec(AC) = AB × AC × cos(angle(BAC))$. Les deux vecteurs partent de $A$ : sinon, on remplace un vecteur par son opposé. Par exemple, $vec(AB) • vec(BC) = -vec(BA) • vec(BC)$.

En physique, le *travail* d’une force est un produit scalaire : $W = F × d × cos(θ)$, en joules, pour une force de $F$ newtons et un trajet de $d$ mètres.

## Examples

| Exemple | Explication |
|---|---|
| normes 4 et 5, angle de $60°$ | $4 × 5 × 1/2 = 10$ |
| normes 2 et 3, angle de $150°$ | $2 × 3 × (-√3/2) = -3√3$ |
| triangle équilatéral de côté 6 | $vec(AB) • vec(AC) = 6 × 6 × 1/2 = 18$ |
| même triangle | $vec(AB) • vec(BC) = -vec(BA) • vec(BC) = -18$ |

## Trap

Le résultat est un nombre, pas un vecteur. Et l’angle se mesure entre deux vecteurs qui partent du *même point* : entre $vec(AB)$ et $vec(BC)$, ce n’est pas l’angle $angle(ABC)$.
