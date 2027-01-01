# Contenu

Chaque dossier contient un dossier par chapitre. Les fichiers se corrigent directement sur GitHub.

| Dossier        | Contenu                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------- |
| `questions/`   | Questions courtes : un fichier par compétence, une partie `##` par question                    |
| `proofs/`      | Démonstrations à remettre dans l'ordre : un fichier par démonstration                          |
| `problems/`    | Problèmes guidés : un fichier par problème, une partie `## Question` par question              |
| `formulas/`    | Formules à savoir par cœur : une partie `##` par formule                                       |
| `checks/`      | Bilan de départ : six questions sur ce qu'il faut savoir avant le chapitre                     |
| `automatisms/` | Automatismes : un dossier par thème, un fichier par savoir-faire, une partie `##` par question |
| `sheets/`      | Fiches de cours : un fichier par fiche, dans l'ordre du cours                                  |

## Une question

    ## sd-equ-05

    - level: methodes
    - draw: a = 1 | 2 | 3 ; m = -6..6
    - where: m ≠ 0
    - let: b = -2*a*m ; c = a*m^2
    - question: Résolvez l'équation ${a}x^2 + {b}x + {c} = 0$.
    - expect: set
    - answer: {m}
    - wrong: {-m}
    - wrong: ∅
    - hint: Calculez le discriminant.
    - solution: $Δ = 0$, donc il y a une seule solution :
    - solution: $x_0 = -b/(2a) = {-b}/{2*a} = {m}$

| Champ      | Contenu                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| `##`       | Identifiant. **Ne jamais le changer** : la progression des utilisateurs en dépend                                  |
| `level`    | `bases`, `methodes` ou `defis`                                                                                     |
| `draw`     | Nombres tirés au hasard : `-6..6` pour un intervalle d'entiers, `1 \| 2 \| 5` pour une liste                       |
| `where`    | Conditions à respecter ; sinon, on tire de nouveau                                                                 |
| `let`      | Nombres qui se déduisent des précédents                                                                            |
| `figure`   | Courbe, tableau ou plan à afficher, facultatif                                                                     |
| `question` | Énoncé                                                                                                             |
| `expect`   | Sorte de réponse, voir plus bas                                                                                    |
| `answer`   | Bonne réponse                                                                                                      |
| `wrong`    | Réponse fausse mais plausible, une ligne par réponse, une à trois                                                  |
| `hint`     | Coup de pouce, facultatif                                                                                          |
| `solution` | Une ligne `solution` par étape. Une ligne faite d’une seule suite d’égalités s’affiche avec un signe `=` par ligne |
| `sheet`    | Fiche liée, si ce n'est pas celle de l'en-tête                                                                     |

Les définitions sont séparées par `;`, avec un espace de chaque côté. Une lettre par nombre.

## Sortes de réponses

| `expect`    | Réponse                                                       | Exemple                                        |
| ----------- | ------------------------------------------------------------- | ---------------------------------------------- |
| `number`    | un nombre                                                     | `5/2`                                          |
| `percent`   | un pourcentage, écrit avec son signe ; l'élève peut l'oublier | `-20 %`                                        |
| `set`       | des solutions, dans n'importe quel ordre                      | `-1 ; 3`, ou `∅`                               |
| `interval`  | un intervalle ou une réunion                                  | `]-∞ ; 2] ∪ [3 ; +∞[`                          |
| `expanded`  | une expression développée et réduite                          | `x^2 - 5x + 6`                                 |
| `factored`  | une expression factorisée                                     | `(x - 2)(x - 3)`                               |
| `canonical` | une forme canonique                                           | `(x - 1)^2 + 3`                                |
| `function`  | une fonction de $x$ ou de $h$, sous n'importe quelle forme    | `3x^2 - 1/x^2`                                 |
| `sequence`  | une expression en $n$, ou un terme selon le précédent         | `5 + 3n`, ou `2u_n + 3`                        |
| `line`      | l'équation réduite d'une droite, sans « y = »                 | `3x - 2`                                       |
| `table`     | un tableau de variations                                      | `table: 0 ; 2 ; 5 \| 1 ↘ -3 ↗ 6`             |
| `choice`    | un choix, jamais tapé                                         | un texte, une formule entre `$`, ou une figure |

## Écrire des maths

- Une formule s'écrit entre deux signes `$` : `$x^2 - 3x + 1$`, `$√5$`, `$(-b ± √Δ)/(2a)$`, `$x_1$`.
- Un quotient s'écrit avec `/` : ce qui le suit est entre parenthèses s'il a plusieurs termes.
- Un événement contraire s'écrit `$~A$`, une probabilité conditionnelle `$P_A(B)$` ou `$P_~A(B)$`, une intersection `$P(A ∩ B)$`.
- Un terme d'une suite s'écrit `$u_n$`, `$u_(n+1)$` ou `$u_12$`. Les points de suspension d'une somme s'écrivent avec le signe `⋯` : `$1 + 2 + ⋯ + n$`, car `…` marque un trou.
- Du code Python s'écrit entre deux accents graves.
- Le signe `×` montre un calcul : `$4 × 1$` reste écrit ainsi, alors que `$1x$` devient `x`.
- Le gras s'écrit entre astérisques, sans formule à l'intérieur : `*somme*`.

Entre accolades, on calcule avec les nombres tirés :

| Écriture                     | Résultat                                                        |
| ---------------------------- | --------------------------------------------------------------- |
| `{a*b + 1}`                  | la valeur, exacte : `7` ou `3/4`                                |
| `{root: D}`                  | la racine carrée simplifiée : `2√3`                             |
| `{quad: p ; s ; D ; q}`      | (p + s√D)/q simplifié, où s vaut 1 ou -1                        |
| `{dec: a/4}`                 | la valeur avec une virgule : `0,75`                             |
| `{if: a > 0 \| haut \| bas}` | un texte selon une condition ; peut contenir d'autres accolades |

Fonctions disponibles : `abs`, `gcd(a;b)`, `isSquare` (1 ou 0), `max`, `min`, `round`, `sign`.

## Une figure

    curve: (x - 1)^2 - 4 & 2x | x: -3..5 | y: -5..4 | points: (1 ; -4) (3 ; 0) | numbers

Une ou deux courbes, séparées par `&`, puis la fenêtre, les points marqués, et `numbers` pour écrire toutes les graduations.

Un tableau de variations de $f$ : les valeurs de $x$, puis les images et les flèches. Pas d’image en `-∞` ni en `+∞`.

    table: -∞ ; 2 ; +∞ | ↘ -3 ↗
    table: -∞ ; 1 ; 3 ; +∞ | + - + | ↗ 4 ↘ 0 ↗
    table: 0 ; 2 ; +∞ | - + | ↘ 4 ↗

La partie du milieu, facultative, donne le signe de $f'(x)$ ; elle s'annule entre deux signes. Une image vide sous une borne finie, comme 0 ci-dessus, dessine un trait double : la fonction n'y est pas définie.

Un plan : largeur et hauteur, puis des éléments. Les points se comptent depuis le coin en haut à gauche.

    plan: 10 4 | shape: 0,0 10,0 10,4 0,4 | zone: 0,0 1,0 1,1 0,1 | label: 0,0 nw A | label: 1/2,0 n x

| Élément | Dessin                                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------- |
| `shape` | un polygone vide                                                                                            |
| `zone`  | un polygone coloré                                                                                          |
| `line`  | une ligne brisée                                                                                            |
| `label` | un point, un côté (`n`, `s`, `e`, `w`, `ne`… ou `c`), puis un nom. Une lettre minuscule s’écrit en italique |

Un arbre pondéré : chaque branche a un nom, puis un poids facultatif. `~B` est le contraire de $B$, `?` le nombre cherché, et une étoile met la branche en gras.

    tree: A 0,3 [B* 0,8 ; ~B 0,2] ; ~A 0,7 [B ? ; ~B 0,9]

Un tableau croisé : les lignes sont séparées par `|`, les cases par `;`. `?` est le nombre cherché, une case vide reste vide.

    grid: ; $B$ ; $~B$ ; Total | $A$ ; 12 ; 18 ; 30 | $~A$ ; ? ; ; 70 | Total ; 32 ; 68 ; 100

Un nuage de points : les termes d'une suite, puis la hauteur du repère. `from: 1` si le premier terme est $u_1$.

    cloud: 1 ; 3 ; 4 ; 2 ; 5 | y: 0..6

Des diagrammes de statistiques, et une droite graduée. Pour les barres, `step` est la valeur d'une graduation, et `y: 0..7` donne un petit dessin à comparer avec d'autres. L'histogramme a ses bornes, puis ses effectifs. La boite a son minimum, ses trois quartiles et son maximum ; deux boites se séparent par `&`.

    bars: Lun. 10 ; Mar. 25 | step: 5
    histo: 0 ; 10 ; 20 ; 30 | 4 ; 7 ; 2
    pie: Bus 40 ; Vélo 10 ; À pied 50
    box: 2 ; 5 ; 8 ; 11 ; 16 | x: 0..20
    axis: -2..2 | parts: 4 | point: 3/4
    signs: 2 ; 5 | x - 2: - 0 + . + | f(x): + 0 - 0 +
    venn: 30 ; 10 ; 40 ; 20

Dans `pie`, une valeur suivie de `?` reste à trouver. `histo` accepte `| blank` à la fin pour cacher l'échelle. Dans `signs`, un point laisse vide la case sous une borne. `venn` donne les effectifs de $A$ seul, des deux, de $B$ seul, et d'aucun. Une courbe accepte `| on: -2..3` pour être tracée sur cet intervalle seulement.

Un programme en Python : les lignes sont séparées par `|`, avec `→` par niveau de retrait. Pas d'accolades, ni de `|` dans le code.

    code: u = 1 | for k in range(5): | → u = 2*u + 3 | print(u)

Dans un problème, l'énoncé de la question nomme l'idée à utiliser (un théorème, un contraire, une comparaison) : un devoir blanc n'a pas de coup de pouce. On construit une fonction avant de l'étudier, et une question ne demande qu'une chose.

Une solution peut contenir une figure : une ligne `solution` qui ne contient qu’elle. Un problème a une `figure` dans son en-tête, visible pendant toutes ses questions.

## Une formule à savoir

    ## fo-de-16

    - sheet: quotient-derivee
    - name: La dérivée d’un quotient
    - left: (u/v)'
    - answer: (u'v - uv')/v^2
    - gap: (u'v - …)/v^2
    - fill: uv'
    - wrong: (u'v + uv')/v^2
    - note: L’ordre compte : $u'v$ d’abord.

| Champ                        | Contenu                                                                                                                                      |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `sheet`                      | Leçon de la formule                                                                                                                          |
| `left`                       | Membre de gauche, jamais demandé                                                                                                             |
| `answer`                     | Formule à écrire. Toute écriture égale est acceptée                                                                                          |
| `gap`, `fill`                | Formule où `…` marque le trou, et ce qu'il faut y mettre : une formule, ou un signe `+`, `−`, `×`. Plusieurs couples possibles, dans l'ordre |
| `wrong`                      | Pièges, pour la forme « reconnaître »                                                                                                        |
| `mistake`, `why`, `other`    | Formule fausse d'un élève, son erreur, et d'autres explications, fausses. Facultatif                                                         |
| `situation`, `right`, `trap` | Phrase avec d'autres lettres, la bonne formule et des pièges. Facultatif                                                                     |
| `sign`                       | Signe entre les deux membres, `=` par défaut                                                                                                 |

Une propriété en mots a un champ `question` à la place de `name`, `left`, `gap` et `fill` : on choisit seulement la réponse.

## Une question d'automatisme

Comme une question courte, sans `level` ni `hint`. Elle se fait de tête : des nombres simples, trois réponses fausses qui viennent d'erreurs courantes. L'en-tête du fichier donne `skill`, `method` (la méthode rapide, rappelée après une erreur) et `sheet` si une leçon l'explique. Le titre est le nom du savoir-faire.

## Une question de bilan

Comme une question courte, sans `level`, avec `about`, la notion vérifiée, et `sheet` si une leçon de l'application l'explique.

## Une démonstration

En-tête avec `id`, `level`, `skill` et `sheet`, puis `## Statement`, `## Steps` (liste numérotée, dans l'ordre), `## Extra` (étape en trop) et `## Comment`. Si plusieurs ordres sont logiques, les écrire tous dans `## Order`, un par ligne : `- 1 3 2 4 5`.

## Une fiche

En-tête avec `id`, `level`, `skills` et `preview` (formule ou figure du menu). Le premier paragraphe est l'idée principale. Viennent ensuite des tableaux, des règles (`- `), des figures et des parties `##`. `## Examples` (un tableau, où l'application met chaque égalité sur sa ligne) et `## Trap` (le piège) sont obligatoires.
