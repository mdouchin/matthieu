---
skill: au-sfa
sheet: signe
method: Le produit $a(x - x_1)(x - x_2)$ est du signe de $a$ à l’extérieur des racines, et du signe contraire entre elles.
---

# Signe d’une expression factorisée

## au-sfa-01

- draw: p = -6..5 ; q = -5..6 ; k = -3 | -2 | -1 | 1 | 2 | 3 ; s = -1 | 1
- where: p < q ; p ≠ 0 ; q ≠ 0 ; p ≠ -q
- let: z = k*s
- question: Où l’expression ${k}(x + {-p})(x + {-q})$ est-elle strictement {if: s > 0 | positive | négative} ?
- expect: interval
- answer: {if: z > 0 | ]-∞ ; {p}[ ∪ ]{q} ; +∞[ | ]{p} ; {q}[}
- wrong: {if: z > 0 | ]{p} ; {q}[ | ]-∞ ; {p}[ ∪ ]{q} ; +∞[}
- wrong: {if: z > 0 | ]-∞ ; {-q}[ ∪ ]{-p} ; +∞[ | ]{-q} ; {-p}[}
- wrong: ]{q} ; +∞[
- solution: Les racines sont ${p}$ et ${q}$, et le coefficient devant les parenthèses est {if: k > 0 | positif | négatif}.
- solution: L’expression est donc {if: k > 0 | positive | négative} à l’extérieur des racines, et {if: k > 0 | négative | positive} entre elles.

## au-sfa-02

- draw: p = -5..4 ; q = -4..5 ; v = -7..7
- where: p < q ; z ≠ 0
- let: z = (v - p)*(v - q)
- question: Quel est le signe de $(x + {-p})(x + {-q})$ pour $x = {v}$ ?
- expect: choice
- answer: {if: z > 0 | Positif | Négatif}
- wrong: {if: z > 0 | Négatif | Positif}
- wrong: Nul
- solution: Les racines sont ${p}$ et ${q}$. Le nombre ${v}$ est {if: z > 0 | à l’extérieur | entre les deux}.
- solution: Le produit est donc {if: z > 0 | positif | négatif}.

## au-sfa-03

- draw: a = 2..10
- question: Résolvez l’inéquation $x^2 < {a^2}$.
- expect: interval
- answer: ]{-a} ; {a}[
- wrong: ]-∞ ; {a}[
- wrong: ]-∞ ; {-a}[ ∪ ]{a} ; +∞[
- wrong: ]0 ; {a}[
- solution: Elle équivaut à $(x - {a})(x + {a}) < 0$. Les racines sont ${-a}$ et ${a}$.
- solution: Le produit est négatif entre les racines.

## au-sfa-04

- draw: p = -6..5 ; q = -5..6 ; k = -2 | -1 | 1 | 2
- where: p < q ; p ≠ -q ; q - p > 1 ; p ≠ 0 ; q ≠ 0
- question: Quel est le tableau de signes de $f(x) = {k}(x + {-p})(x + {-q})$ ?
- expect: choice
- answer: signs: {p} ; {q} | f(x): {if: k > 0 | + 0 - 0 + | - 0 + 0 -}
- wrong: signs: {p} ; {q} | f(x): {if: k > 0 | - 0 + 0 - | + 0 - 0 +}
- wrong: signs: {-q} ; {-p} | f(x): {if: k > 0 | + 0 - 0 + | - 0 + 0 -}
- wrong: signs: {p} ; {q} | f(x): {if: k > 0 | - 0 - 0 + | + 0 + 0 -}
- solution: Chaque facteur est négatif, puis positif. {if: k > 0 | On multiplie les signes, colonne par colonne. | On multiplie les signes, colonne par colonne, sans oublier le facteur ${k}$, qui est négatif.}
- solution: signs: {p} ; {q} | {if: p > 0 | x - {p} | x + {-p}}: - 0 + . + | {if: q > 0 | x - {q} | x + {-q}}: - . - 0 + | f(x): {if: k > 0 | + 0 - 0 + | - 0 + 0 -}
