---
id: lo-prb-6
level: methodes
skill: lo-prb
sheet: lo-raisonnements
draw: t = 0 | 1
---

# L’ile des menteurs

Sur une ile, chaque habitant est soit *sincère*, et il dit toujours vrai, soit *menteur*, et il dit toujours faux. {if: t = 0 | Ali et Bea | Chloé et David} se présentent. {if: t = 0 | Ali | Chloé} dit : « {if: t = 0 | Bea est menteuse | David est menteur} ». {if: t = 0 | Bea | David} dit : « Nous sommes tous les deux sincères, ou tous les deux menteurs ».

## Question

- question: Combien y a-t-il de cas possibles, si l’on ne tient pas compte de ce qu’ils disent ?
- expect: number
- answer: 4
- wrong: 2
- wrong: 3
- wrong: 1
- hint: Chacun est soit sincère, soit menteur : un cas est un couple.
- solution: 2 possibilités pour chacun, donc $2 × 2 = 4$ couples.

## Question

- question: Premier cas : on suppose que {if: t = 0 | Ali | Chloé} est sincère. Que peut-on en déduire pour {if: t = 0 | Bea | David} ?
- expect: choice
- answer: {if: t = 0 | elle est menteuse | il est menteur}
- wrong: {if: t = 0 | elle est sincère | il est sincère}
- wrong: rien
- hint: Que dit {if: t = 0 | Ali | Chloé} ?
- solution: {if: t = 0 | Ali | Chloé} dit vrai, et affirme que {if: t = 0 | Bea est menteuse | David est menteur}. C’est donc le cas.

## Question

- question: Toujours dans ce premier cas, la phrase de {if: t = 0 | Bea | David} est-elle vraie ou fausse ?
- expect: choice
- answer: elle est fausse, comme prévu
- wrong: elle est vraie : il y a une contradiction
- wrong: elle est vraie, comme prévu
- wrong: elle est fausse : il y a une contradiction
- hint: L’un est sincère, l’autre non.
- solution: L’un est sincère et l’autre ment : ils ne sont pas pareils, donc la phrase est fausse.
- solution: C’est normal, puisque {if: t = 0 | Bea ment | David ment}. Il n’y a pas de contradiction : ce cas est possible.

## Question

- question: Second cas : on suppose que {if: t = 0 | Ali | Chloé} ment. Qu’obtient-on ?
- expect: choice
- answer: une contradiction
- wrong: une deuxième solution
- wrong: que les deux mentent
- wrong: on ne peut pas conclure
- hint: {if: t = 0 | Bea | David} est alors sincère : sa phrase est vraie.
- solution: {if: t = 0 | Ali | Chloé} ment, donc {if: t = 0 | Bea | David} est sincère, et sa phrase est vraie : ils sont pareils.
- solution: {if: t = 0 | Ali | Chloé} serait donc sincère aussi. Or on a supposé le contraire : c’est une contradiction.

## Question

- question: Quelle est la conclusion ?
- expect: choice
- answer: {if: t = 0 | Ali est sincère, Bea est menteuse | Chloé est sincère, David est menteur}
- wrong: {if: t = 0 | Ali est menteur, Bea est sincère | Chloé est menteuse, David est sincère}
- wrong: les deux sont sincères
- wrong: les deux mentent
- hint: Un seul des deux cas est possible.
- solution: Les deux cas couvrent toutes les possibilités, et le second est impossible. Il ne reste que le premier.
