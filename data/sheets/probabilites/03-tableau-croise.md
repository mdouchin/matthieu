---
id: tableau-croise
level: bases
skills: pb-tab
preview: $P_D(F) = 24/60$
---

# Lire un tableau croisé

> Une enquête compte des personnes selon deux critères à la fois. Comment ranger ces nombres pour y lire une probabilité ?

Un tableau croisé range une population selon deux critères. Pour une probabilité conditionnelle, on divise par le total de *la ligne ou de la colonne* que l’on connaît.

grid: ; Demi-pens. ; Externes ; Total | Filles ; 24 ; 26 ; 50 | Garçons ; 36 ; 14 ; 50 | Total ; 60 ; 40 ; 100

On choisit un élève au hasard. $F$ : « c’est une fille » ; $D$ : « il est demi-pensionnaire ».

| Question | Calcul |
|---|---|
| $P(F)$ | $50/100 = 0,5$ |
| $P(F ∩ D)$ | $24/100 = 0,24$ |
| $P_F(D)$ | $24/50 = 0,48$, dans la ligne « Filles » |
| $P_D(F)$ | $24/60 = 0,4$, dans la colonne « Demi-pensionnaires » |

- Pour compléter un tableau, on cherche une ligne ou une colonne où il manque un seul nombre.
- La case en bas à droite est l’effectif total.

## Examples

| Exemple | Explication |
|---|---|
| $P_D(~F)$ | $36/60 = 0,6$ |
| $P(F ∪ D)$ | $1 - 14/100 = 0,86$ : tous, sauf les garçons externes |

## Trap

$P(F ∩ D)$, $P_F(D)$ et $P_D(F)$ ont le même numérateur, 24. Seul le dénominateur change : choisissez-le d’abord.
