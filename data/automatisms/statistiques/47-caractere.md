---
skill: au-typ
method: Un caractère est quantitatif si c’est un nombre que l’on mesure ou que l’on compte. Sinon, il est qualitatif.
---

# Type d’un caractère

## au-typ-01

- draw: w = 1..4
- question: Dans une enquête auprès de lycéens, quel caractère est quantitatif ?
- expect: choice
- answer: {if: w = 1 | La durée du trajet | {if: w = 2 | Le nombre de frères et sœurs | {if: w = 3 | La pointure | L’âge}}}
- wrong: {if: w < 3 | La couleur des yeux | Le sport préféré}
- wrong: {if: w = 2 | Le mois de naissance | La commune de naissance}
- wrong: La langue étudiée
- solution: Lui seul se mesure ou se compte : on peut calculer sa moyenne.

## au-typ-02

- draw: w = 1..4
- question: Dans un refuge pour animaux, quel caractère est qualitatif ?
- expect: choice
- answer: {if: w = 1 | La race | {if: w = 2 | La couleur du pelage | {if: w = 3 | Le nom | Le sexe}}}
- wrong: {if: w < 3 | La masse | La taille}
- wrong: Le nombre de jours passés au refuge
- wrong: La ration quotidienne, en grammes
- solution: Ce n’est pas un nombre : on ne peut pas calculer sa moyenne.

## au-typ-03

- draw: w = 1..3
- question: Pour chaque {if: w = 1 | voiture d’un parking | {if: w = 2 | livre d’une bibliothèque | joueur d’un club}}, on note {if: w = 1 | la marque et le kilométrage | {if: w = 2 | le genre et le nombre de pages | le poste et la taille}}. Que peut-on dire ?
- expect: choice
- answer: Le premier caractère est qualitatif, le second quantitatif
- wrong: Le premier caractère est quantitatif, le second qualitatif
- wrong: Les deux caractères sont qualitatifs
- wrong: Les deux caractères sont quantitatifs
- solution: {if: w = 1 | La marque est un mot, le kilométrage est un nombre. | {if: w = 2 | Le genre est un mot, le nombre de pages est un nombre. | Le poste est un mot, la taille est un nombre.}}
