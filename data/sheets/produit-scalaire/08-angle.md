---
id: ps-angle
level: methodes
skills: ps-agl
preview: $cos(θ) = (vec(u) • vec(v))/(norm(vec(u)) × norm(vec(v)))$
---

# Calculer un angle

> On connaît les coordonnées de deux vecteurs, et on veut leur angle. Or le produit scalaire contient le cosinus de cet angle : il reste à l’isoler.

On calcule le produit scalaire d’une première façon, souvent avec les coordonnées. Puis on le divise par les deux normes : $cos(θ) = (vec(u) • vec(v))/(norm(vec(u)) × norm(vec(v)))$.

frame: -1..5 -1..5 | arrow: 0,0 4,2 | force: 0,0 1,3 | angle: 0,0 4,2 1,3 θ | label: 4,2 n vec u | label: 1,3 n vec v

Ici, $vec(u)(4 ; 2)$ et $vec(v)(1 ; 3)$.

- Produit scalaire : $4 × 1 + 2 × 3 = 10$.
- Normes : $norm(vec(u)) = √20$ et $norm(vec(v)) = √10$.
- $cos(θ) = 10/(√20 × √10) = 10/√200 = 10/(10√2) = √2/2$, donc $θ = 45°$.

## Du cosinus à l’angle

| Cosinus | 1 | $√3/2$ | $√2/2$ | $1/2$ | 0 |
|---|---|---|---|---|---|
| Angle | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ |

| Cosinus | $-1/2$ | $-√2/2$ | $-√3/2$ | $-1$ |
|---|---|---|---|---|
| Angle | $120°$ | $135°$ | $150°$ | $180°$ |

- Entre deux vecteurs, l’angle est compris entre $0°$ et $180°$ : un cosinus donne un seul angle.
- Pour un autre cosinus, la calculatrice donne une valeur approchée. Par exemple, $cos(37°) ≈ 0,8$.

## Le signe suffit parfois

Si $vec(u) • vec(v)$ est positif, l’angle est aigu. S’il est négatif, l’angle est obtus. S’il est nul, l’angle est droit.

## Avec des longueurs

Si $norm(vec(u)) = norm(vec(v)) = norm(vec(u) + vec(v)) = a$, alors $a^2 = a^2 + 2 vec(u) • vec(v) + a^2$. Donc $vec(u) • vec(v) = -a^2/2$, et $cos(θ) = -1/2$ : l’angle mesure $120°$.

## Examples

| Exemple | Explication |
|---|---|
| produit 6, normes 3 et 4 | $cos(θ) = 6/12 = 1/2$, donc $θ = 60°$ |
| $(3 ; 4)$ et $(4 ; 3)$ | $cos(θ) = 24/(5 × 5) = 24/25$ |
| $(1 ; 2)$ et $(-3 ; -1)$ | produit $-5$, normes $√5$ et $√10$ : $cos(θ) = -5/√50 = -√2/2$, donc $135°$ |

## Trap

On divise par le *produit* des deux normes. Pour l’angle $angle(BAC)$, on prend $vec(AB)$ et $vec(AC)$ : avec $vec(BA)$ et $vec(AC)$, on trouverait $180°$ moins l’angle cherché.
