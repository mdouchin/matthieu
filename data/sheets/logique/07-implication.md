---
id: lo-implication
level: bases
skills: lo-imp
preview: $P ⇒ Q$
---

# Implication et réciproque

> « S’il pleut, je prends mon parapluie. » Si je prends mon parapluie, pleut-il ? Pas forcément. Confondre les deux sens est une erreur fréquente, dans la vie comme en mathématiques.

« Si $P$, alors $Q$ » est une *implication*, notée $P ⇒ Q$. Elle est vraie si, chaque fois que $P$ est vraie, $Q$ l’est aussi.

plan: 12 7 | round: 6,3.5 3.5 | round: 6,4.3 2 | label: 6,1.3 c Q : rectangle | label: 6,4.3 c P : carré

Tous les carrés sont dans l’ensemble des rectangles : « si c’est un carré, alors c’est un rectangle ». Une implication est une inclusion.

## La réciproque

La *réciproque* de $P ⇒ Q$ est $Q ⇒ P$ : on échange les deux. Elle peut être fausse quand la première est vraie. Ici, un rectangle n’est pas toujours un carré.

Pour montrer qu’une implication est fausse, on donne un contre-exemple : un cas où $P$ est vraie et $Q$ fausse.

## L’équivalence

Si $P ⇒ Q$ et $Q ⇒ P$ sont vraies toutes les deux, $P$ et $Q$ sont *équivalentes*. On note $P ⇔ Q$, et on lit « $P$ si et seulement si $Q$ ».

plan: 12 3 | label: 1,1.5 c P | arrow: 2.2,1 9.8,1 | force: 9.8,2 2.2,2 | label: 11,1.5 c Q

On résout une équation par équivalences : chaque ligne a les mêmes solutions que la précédente.

## Quand la condition est fausse

« Si $P$, alors $Q$ » ne dit rien quand $P$ est fausse. « S’il pleut, je prends un parapluie » reste vraie même si je le prends aussi par beau temps.

## Examples

| Exemple | Explication |
|---|---|
| $x = 3 ⇒ x^2 = 9$ | vraie, mais sa réciproque est fausse : $x = -3$ |
| $x > 5 ⇒ x > 2$ | vraie : $]5 ; +∞[ ⊂ ]2 ; +∞[$ |
| $2x = 6 ⇔ x = 3$ | on divise, ou on multiplie, par 2 |
| $x^2 = 9$ équivaut à « $x = 3$ ou $x = -3$ » | on écrit les deux solutions |

## Trap

$P ⇒ Q$ vraie ne dit rien de $Q ⇒ P$. Élever au carré donne une implication, pas une équivalence.
