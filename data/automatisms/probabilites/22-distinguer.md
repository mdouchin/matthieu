---
skill: au-dis
sheet: conditionnelle
method: « Parmi les $A$ » annonce $P_A(B)$. « À la fois $A$ et $B$ » annonce $P(A ∩ B)$.
---

# Traduire une phrase en probabilité

## au-dis-01

- draw: t = 12 | 25 | 30 | 35 | 40 | 45 | 60
- question: Dans un lycée, {t} % des filles font du sport. On choisit un élève au hasard. $F$ : « c’est une fille » ; $S$ : « l’élève fait du sport ». Que vaut {t} % ?
- expect: choice
- answer: $P_F(S)$
- wrong: $P_S(F)$
- wrong: $P(F ∩ S)$
- wrong: $P(S)$
- solution: « {t} % des filles » : on se limite aux filles. La condition est $F$.

## au-dis-02

- draw: t = 12 | 25 | 30 | 35 | 40 | 45
- question: Dans un lycée, {t} % des élèves sont des filles qui font du sport. On choisit un élève au hasard. $F$ : « c’est une fille » ; $S$ : « l’élève fait du sport ». Que vaut {t} % ?
- expect: choice
- answer: $P(F ∩ S)$
- wrong: $P_F(S)$
- wrong: $P_S(F)$
- wrong: $P(F)$
- solution: « {t} % des élèves » : on compte parmi tous les élèves. Ils sont à la fois filles et sportifs.

## au-dis-03

- draw: t = 25 | 30 | 35 | 40 | 45 | 55
- question: Parmi les élèves sportifs d’un lycée, {t} % sont des filles. On choisit un élève au hasard. $F$ : « c’est une fille » ; $S$ : « l’élève fait du sport ». Que vaut {t} % ?
- expect: choice
- answer: $P_S(F)$
- wrong: $P_F(S)$
- wrong: $P(F ∩ S)$
- wrong: $P(F)$
- solution: « Parmi les sportifs » : la condition est $S$.

## au-dis-04

- draw: t = 90 | 92 | 95 | 97 | 98 | 99
- question: Un test est positif chez {t} % des personnes malades. On choisit une personne au hasard. $M$ : « elle est malade » ; $T$ : « son test est positif ». Que vaut {t} % ?
- expect: choice
- answer: $P_M(T)$
- wrong: $P_T(M)$
- wrong: $P(M ∩ T)$
- wrong: $P(T)$
- solution: « Chez {t} % des malades » : on se limite aux malades. La condition est $M$.
