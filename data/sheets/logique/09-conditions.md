---
id: lo-conditions
level: methodes
skills: lo-nec
preview: il faut, il suffit
---

# Condition nécessaire, condition suffisante

> Pour voter, il faut avoir 18 ans, mais cela ne suffit pas : il faut aussi être inscrit. « Il faut » et « il suffit » ne disent pas la même chose.

Si $P ⇒ Q$ est vraie, alors $P$ est une condition *suffisante* pour $Q$ : il suffit d’avoir $P$. Et $Q$ est une condition *nécessaire* pour $P$ : il faut avoir $Q$.

plan: 12 4 | label: 1.5,1 c P | arrow: 3,1 8.9,1 | label: 10.5,1 c Q | label: 1.5,3 c suffisante | label: 10.5,3 c nécessaire

Au départ de la flèche, ce qui suffit. À l’arrivée, ce qu’il faut. « Être un carré » suffit pour être un rectangle ; « être un rectangle » est nécessaire pour être un carré.

## Traduire

| Phrase | Implication |
|---|---|
| pour $Q$, *il suffit* que $P$ | $P ⇒ Q$ |
| pour $P$, *il faut* que $Q$ | $P ⇒ Q$ |
| $P$ *seulement si* $Q$ | $P ⇒ Q$ |
| $P$ *si et seulement si* $Q$ | $P ⇔ Q$ |

## Se poser deux questions

Pour classer une condition $C$ par rapport à une propriété $R$ :

- $C$ suffit-elle ? On cherche si $C ⇒ R$ est vraie.
- $C$ est-elle nécessaire ? On cherche si $R ⇒ C$ est vraie.

Un contre-exemple suffit pour répondre « non ».

## Les quatre cas

| $C ⇒ R$ | $R ⇒ C$ | La condition $C$ est |
|---|---|---|
| vraie | fausse | suffisante, mais pas nécessaire |
| fausse | vraie | nécessaire, mais pas suffisante |
| vraie | vraie | nécessaire et suffisante |
| fausse | fausse | ni l’un, ni l’autre |

## Examples

| Exemple | Explication |
|---|---|
| être majeur, pour voter | nécessaire, mais pas suffisant : il faut aussi être inscrit |
| $x = 3$, pour $x^2 = 9$ | suffisante, mais pas nécessaire : $x = -3$ convient aussi |
| $x > 0$, pour $x > 5$ | nécessaire, mais pas suffisante : 1 ne convient pas |
| $2x = 6$, pour $x = 3$ | nécessaire et suffisante |

## Trap

« Il faut » et « il suffit » vont en sens contraires. Avoir son billet est nécessaire pour prendre le train, pas suffisant : il faut aussi être à l’heure.
