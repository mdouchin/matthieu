---
skill: au-saf
method: On cherche où $ax + b$ s’annule. Si $a > 0$, l’expression est négative puis positive. Si $a < 0$, c’est l’inverse.
---

# Signe d’une expression du premier degré

## au-saf-01

- draw: a = -5..5 ; m = -6..6
- where: a ≠ 0 ; m ≠ 0
- let: b = -a*m
- question: Sur quel intervalle l’expression ${a}x + {b}$ est-elle strictement positive ?
- expect: interval
- answer: {if: a > 0 | ]{m} ; +∞[ | ]-∞ ; {m}[}
- wrong: {if: a > 0 | ]-∞ ; {m}[ | ]{m} ; +∞[}
- wrong: {if: a > 0 | ]{-m} ; +∞[ | ]-∞ ; {-m}[}
- wrong: {if: a > 0 | ]-∞ ; {-m}[ | ]{-m} ; +∞[}
- solution: Elle s’annule quand $x = {m}$.
- solution: Le coefficient de $x$ est {if: a > 0 | positif : l’expression est négative, puis positive | négatif : l’expression est positive, puis négative}.

## au-saf-02

- draw: a = -5..5 ; m = -6..6
- where: a ≠ 0 ; m ≠ 0
- let: b = -a*m
- question: Résolvez l’inéquation ${a}x + {b} ≤ 0$.
- expect: interval
- answer: {if: a < 0 | [{m} ; +∞[ | ]-∞ ; {m}]}
- wrong: {if: a < 0 | ]-∞ ; {m}] | [{m} ; +∞[}
- wrong: {if: a < 0 | [{-m} ; +∞[ | ]-∞ ; {-m}]}
- wrong: {if: a < 0 | ]-∞ ; {-m}] | [{-m} ; +∞[}
- solution: L’expression s’annule quand $x = {m}$.
- solution: Le coefficient de $x$ est {if: a > 0 | positif : elle est négative avant ${m}$ | négatif : elle est négative après ${m}$}.

## au-saf-03

- draw: a = -4..4 ; m = -5..5 ; j = -1 | 1
- where: a ≠ 0
- let: b = -a*m ; z = a*j
- question: Quel est le signe de ${a}x + {b}$ pour $x {if: j > 0 | > | <} {m}$ ?
- expect: choice
- answer: {if: z > 0 | Strictement positif | Strictement négatif}
- wrong: {if: z > 0 | Strictement négatif | Strictement positif}
- wrong: Nul
- wrong: Il change de signe
- solution: L’expression s’annule en ${m}$, et le coefficient de $x$ est {if: a > 0 | positif | négatif}.
- solution: Elle est donc {if: z > 0 | positive | négative} {if: j > 0 | après | avant} ${m}$.
