# Contenu

Chaque dossier contient un dossier par chapitre. Les fichiers se corrigent directement sur GitHub.

| Dossier        | Contenu                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------- |
| `questions/`   | Questions courtes : un fichier par compétence, une partie `##` par question                    |
| `proofs/`      | Démonstrations à remettre dans l'ordre : un fichier par démonstration                          |
| `problems/`    | Problèmes guidés : un fichier par problème, une partie `## Question` par question              |
| `formulas/`    | Formules à savoir par cœur : une partie `##` par formule                                       |
| `checks/`      | « Suis-je prêt ? » : six questions sur ce qu'il faut savoir avant le chapitre                  |
| `automatisms/` | Automatismes : un dossier par thème, un fichier par savoir-faire, une partie `##` par question |
| `sheets/`      | Fiches de cours : un fichier par fiche, dans l'ordre du cours                                  |
| `basics.md`    | Aide-mémoire « À savoir avant de commencer » : une partie `##` par volet                       |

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

| Champ      | Contenu                                                                                                                                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `##`       | Identifiant. **Ne jamais le changer** : la progression des utilisateurs en dépend                                                                                                  |
| `level`    | `bases`, `methodes` ou `defis`                                                                                                                                                     |
| `draw`     | Nombres tirés au hasard : `-6..6` pour un intervalle d'entiers, `1 \| 2 \| 5` pour une liste                                                                                       |
| `where`    | Conditions à respecter ; sinon, on tire de nouveau                                                                                                                                 |
| `let`      | Nombres qui se déduisent des précédents                                                                                                                                            |
| `figure`   | Courbe, tableau ou plan à afficher, facultatif                                                                                                                                     |
| `question` | Énoncé                                                                                                                                                                             |
| `expect`   | Sorte de réponse, voir plus bas                                                                                                                                                    |
| `answer`   | Bonne réponse                                                                                                                                                                      |
| `wrong`    | Réponse fausse mais plausible, une ligne par réponse, une à trois                                                                                                                  |
| `hint`     | Coup de pouce, facultatif                                                                                                                                                          |
| `solution` | Une ligne `solution` par étape. Une ligne faite d’une seule suite d’égalités s’affiche avec un signe `=` par ligne                                                                 |
| `extra`    | `oui` pour un approfondissement, qui n'entre ni dans un test ni dans un devoir. Aussi dans l'en-tête d'un problème ou d'une fiche ; celui d'une fiche vaut pour tous ses exercices |
| `sheet`    | Fiche liée, si ce n'est pas celle de l'en-tête                                                                                                                                     |

Les définitions sont séparées par `;`, avec un espace de chaque côté. Une lettre par nombre.

## Sortes de réponses

| `expect`    | Réponse                                                                                           | Exemple                                        |
| ----------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `number`    | un nombre                                                                                         | `5/2`                                          |
| `percent`   | un pourcentage, écrit avec son signe ; l'élève peut l'oublier                                     | `-20 %`                                        |
| `set`       | des solutions, dans n'importe quel ordre                                                          | `-1 ; 3`, ou `∅`                               |
| `elements`  | les éléments d'un ensemble, dans n'importe quel ordre                                             | `2 ; 5 ; 8`, ou `∅`                            |
| `interval`  | un intervalle ou une réunion                                                                      | `]-∞ ; 2] ∪ [3 ; +∞[`                          |
| `expanded`  | une expression développée et réduite                                                              | `x^2 - 5x + 6`                                 |
| `factored`  | une expression factorisée                                                                         | `(x - 2)(x - 3)`                               |
| `canonical` | une forme canonique                                                                               | `(x - 1)^2 + 3`                                |
| `function`  | une fonction de $x$ ou de $h$, sous n'importe quelle forme                                        | `3x^2 - 1/x^2`                                 |
| `expo`      | une expression avec une exponentielle, réunie, développée ou factorisée comme la réponse attendue | `e^(3x + 2)`, ou `(x - 3)e^x`                  |
| `trigo`     | une expression simplifiée en $cos(x)$ et $sin(x)$                                                 | `-cos(x)`, ou `3cos^2(x) + 1`                  |
| `sequence`  | une expression en $n$, ou un terme selon le précédent                                             | `5 + 3n`, ou `2u_n + 3`                        |
| `line`      | l'équation réduite d'une droite, sans « y = »                                                     | `3x - 2`                                       |
| `equation`  | une équation en x et y : une droite, à un facteur près, réduite ; ou un cercle                    | `2x - 3y + 5 = 0`                              |
| `point`     | les coordonnées d'un point, dans l'ordre                                                          | `(3 ; -2)`                                     |
| `table`     | un tableau de variations                                                                          | `table: 0 ; 2 ; 5 \| 1 ↘ -3 ↗ 6`             |
| `choice`    | un choix, jamais tapé                                                                             | un texte, une formule entre `$`, ou une figure |

## Écrire des maths

- Une formule s'écrit entre deux signes `$` : `$x^2 - 3x + 1$`, `$√5$`, `$(-b ± √Δ)/(2a)$`, `$x_1$`.
- Un quotient s'écrit avec `/` : ce qui le suit est entre parenthèses s'il a plusieurs termes.
- Un événement contraire s'écrit `$~A$`, une probabilité conditionnelle `$P_A(B)$` ou `$P_~A(B)$`, une intersection `$P(A ∩ B)$`.
- Un terme d'une suite s'écrit `$u_n$`, `$u_(n+1)$` ou `$u_12$`. Les points de suspension d'une somme s'écrivent avec le signe `⋯` : `$1 + 2 + ⋯ + n$`, car `…` marque un trou.
- Un cosinus s'écrit `$cos(π/3)$`, toujours avec des parenthèses, et son carré `$cos^2(x)$`.
- Un vecteur s'écrit `$vec(AB)$` ou `$vec(u)$`, sa norme `$norm(vec(u))$`, un angle `$angle(BAC)$` et le point d'un produit scalaire `•` : `$vec(u) • vec(v)$`. L'élève ne les tape pas : on lui demande un nombre, ou un choix.
- Une probabilité s'écrit `$P(X ≤ 2)$`, l'événement entre accolades `$event(X ≤ 2)$`, une espérance `$E(X)$`, une variance `$V(X)$` et un écart type `$σ(X)$`.
- Un angle en degrés s'écrit `$60°$`, et se calcule : `cos(60°)` vaut 0,5.
- Une exponentielle s'écrit `$e^(2x)$`, avec des parenthèses autour de l'exposant, ou `$exp(x)$`.
- Un ensemble s'écrit `$\{1 ; 3\}$`, avec une barre devant chaque accolade. Les signes `∈`, `∉`, `⊂`, `⊄` et `∅` s'écrivent tels quels, « privé de » s'écrit `∖`, et un cardinal `$Card(A)$`.
- Une dérivée en physique s'écrit `$(dy)/(dx)$`.
- Du code Python s'écrit entre deux accents graves. Un algorithme en français utilise la flèche `←`.
- Le signe `×` montre un calcul : `$4 × 1$` reste écrit ainsi, alors que `$1x$` devient `x`.
- Le gras s'écrit entre astérisques, sans formule à l'intérieur : `*somme*`.

Entre accolades, on calcule avec les nombres tirés :

| Écriture                     | Résultat                                                        |
| ---------------------------- | --------------------------------------------------------------- |
| `{a*b + 1}`                  | la valeur, exacte : `7` ou `3/4`                                |
| `{root: D}`                  | la racine carrée simplifiée : `2√3`                             |
| `{quad: p ; s ; D ; q}`      | (p + s√D)/q simplifié, où s vaut 1 ou -1                        |
| `{pi: 2*a/3}`                | un multiple de π : `2π/3` si $a = 1$                            |
| `{cos: a/6}`, `{sin: a/6}`   | la valeur exacte du cosinus ou du sinus de $aπ/6$ : `√3/2`      |
| `{dec: a/4}`                 | la valeur avec une virgule : `0,75`                             |
| `{if: a > 0 \| haut \| bas}` | un texte selon une condition ; peut contenir d'autres accolades |

Fonctions disponibles : `abs`, `cos`, `sin`, `exp`, `gcd(a;b)`, `isSquare` (1 ou 0), `max`, `min`, `round`, `sign`.

## Une figure

    curve: (x - 1)^2 - 4 & 2x | x: -3..5 | y: -5..4 | points: (1 ; -4) (3 ; 0) | numbers

Une ou deux courbes, séparées par `&`, puis la fenêtre, les points marqués, et `numbers` pour écrire toutes les graduations.

Pour $cos$ et $sin$, `unit: π/2` gradue l'axe horizontal en multiples de $π/2$ : les bornes de `x` se comptent alors en carreaux.

    curve: 2cos(x) + 1 | x: -2..4 | y: -2..4 | unit: π/2 | numbers

Un tableau de variations de $f$ : les valeurs de $x$, puis les images et les flèches. Pas d’image en `-∞` ni en `+∞`.

    table: -∞ ; 2 ; +∞ | ↘ -3 ↗
    table: -∞ ; 1 ; 3 ; +∞ | + - + | ↗ 4 ↘ 0 ↗
    table: 0 ; 2 ; +∞ | - + | ↘ 4 ↗

La partie du milieu, facultative, donne le signe de $f'(x)$ ; elle s'annule entre deux signes. Une image vide sous une borne finie, comme 0 ci-dessus, dessine un trait double : la fonction n'y est pas définie.

Pour aider à lire, une courbe accepte aussi :

| Option    | Dessin                                                                          |
| --------- | ------------------------------------------------------------------------------- |
| `dashed`  | des droites en pointillés, séparées par `&` : sécantes, tangentes               |
| `axis`    | un axe vertical en pointillés                                                   |
| `names`   | le nom de chaque point, après son côté : `names: nw x₁ ; s sommet`              |
| `path`    | une ligne brisée, avec des points comme dans `points`                           |
| `stretch` | un étirement horizontal : `stretch: 3` donne des carreaux trois fois plus longs |

Un plan : largeur et hauteur, puis des éléments. Les points se comptent depuis le coin en haut à gauche.

    plan: 10 4 | shape: 0,0 10,0 10,4 0,4 | zone: 0,0 1,0 1,1 0,1 | label: 0,0 nw A | label: 1/2,0 n x

| Élément | Dessin                                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------- |
| `shape` | un polygone vide                                                                                            |
| `zone`  | un polygone coloré                                                                                          |
| `gap`   | un polygone en pointillés : ce qui manque                                                                   |
| `line`  | une ligne brisée                                                                                            |
| `label` | un point, un côté (`n`, `s`, `e`, `w`, `ne`… ou `c`), puis un nom. Une lettre minuscule s’écrit en italique |

Pour la géométrie, un plan accepte aussi des flèches, des angles et des points :

| Élément | Dessin                                                                              |
| ------- | ----------------------------------------------------------------------------------- |
| `arrow` | un vecteur, de son origine à sa pointe ; `force` le dessine dans la seconde couleur |
| `dash`  | une ligne brisée en pointillés                                                      |
| `right` | un angle droit : le sommet, puis un point sur chaque côté                           |
| `angle` | un arc entre deux côtés, et un nom facultatif : `angle: 0,5 7,5 3,1 θ`              |
| `round` | un cercle : `round: 5,3 2` a pour centre (5 ; 3) et pour rayon 2                    |
| `point` | un point marqué, avec son nom : `point: 5,3 s I`                                    |

Un nom qui commence par `vec` porte une flèche : `label: 3/2,1 n vec u`.

Les mêmes éléments se dessinent dans un repère orthonormé, avec les bornes des deux axes. L'axe vertical monte.

    frame: -1..5 -1..4 | arrow: 0,0 4,1 | label: 4,1 e vec u

Le cercle trigonométrique : des points, avec leur nom puis leur angle. Sans nom, l'angle est écrit à côté du point.

    circle: M 2π/3 ; -π/4 | parts: 12 | turn: 2π/3
    circle: π/3 ; -π/3 | x: 1/2 | zone: -π/3 ; π/3

| Option    | Dessin                                                        |
| --------- | ------------------------------------------------------------- |
| `parts`   | des graduations qui partagent le cercle en parts égales       |
| `polygon` | le polygone régulier qui a ce nombre de côtés                 |
| `turn`    | une flèche au centre, qui montre de combien on tourne         |
| `zone`    | un arc en couleur, d'un angle à un autre, dans le sens direct |
| `x`, `y`  | la droite des points de même cosinus, ou de même sinus        |
| `drop`    | le cosinus et le sinus de chaque point, sur les axes          |

La droite des réels que l'on enroule autour du cercle : la longueur déjà enroulée, puis un réel à suivre et son nom.

    wind: 1,5 | point: 2 M

Un arbre pondéré : chaque branche a un nom, puis un poids facultatif. `~B` est le contraire de $B$, `?` le nombre cherché, et une étoile met la branche en gras.

    tree: A 0,3 [B* 0,8 ; ~B 0,2] ; ~A 0,7 [B ? ; ~B 0,9]

Un tableau croisé : les lignes sont séparées par `|`, les cases par `;`. `?` est le nombre cherché, une case vide reste vide.

    grid: ; $B$ ; $~B$ ; Total | $A$ ; 12 ; 18 ; 30 | $~A$ ; ? ; ; 70 | Total ; 32 ; 68 ; 100

La loi d'une variable aléatoire : chaque valeur, puis sa probabilité. `mean` montre l'espérance, `spread` l'écart type, `x: 0..8` fixe l'axe pour comparer deux lois, et `small` donne un petit dessin pour un `group`.

    law: 0 1/4 ; 1 1/2 ; 2 1/4 | mean | spread | x: 0..4

Un nuage de points : les termes d'une suite, puis la hauteur du repère. `from: 1` si le premier terme est $u_1$. `level: 4` trace un seuil, et colore les termes qui le dépassent.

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

Des arcs de même centre, pour les angles en radians. Chaque élément a ses valeurs, puis un nom facultatif.

    arcs: round 1 | side 1 1 | angle 1 1 rad | ray 1 0 rayon 1 | arc 1 0 1 arc 1

| Élément            | Dessin                                                      |
| ------------------ | ----------------------------------------------------------- |
| `round` rayon      | un cercle entier                                            |
| `side` rayon angle | un rayon fin                                                |
| `ray` rayon angle  | un rayon en couleur, avec son nom dessous                   |
| `arc` rayon de à   | un arc ; deux arcs qui se suivent n'ont pas la même couleur |
| `angle` angle      | le secteur qui montre l'angle                               |
| `mark` abscisse    | une graduation sur la demi-droite de départ                 |

Une chaîne : les termes, puis ce que l'on fait à chaque flèche. Deux ensembles $A$ et $B$ sans effectifs, avec une partie coloriée : `not`, `inter`, `union`, `minus` ($A$ sans $B$), `either` (un seul des deux), `neither` (aucun des deux), `notboth` (tout, sauf la partie commune), ou `given` quand seul $A$ compte.

    chain: 1 ; 5 ; 13 ; 29 | × 2 + 3
    sets: inter

Des points lancés au hasard dans un carré de côté 1, pour estimer une aire : `circle` pour un quart de disque, `parabola` pour l'aire sous $x^2$. Les points sont toujours les mêmes, et la fiche donne leur nombre.

    darts: circle 200

De petites figures côte à côte, chacune avec sa légende :

    group: curve: x^2 | x: -2..2 | y: -2..3 => $Δ = 0$ // curve: x^2 + 1 | x: -2..2 | y: -2..3 => $Δ < 0$

Un programme en Python : les lignes sont séparées par `|`, avec `→` par niveau de retrait. Pas d'accolades, ni de `|` dans le code.

    code: u = 1 | for k in range(5): | → u = 2*u + 3 | print(u)

Dans un problème, l'énoncé de la question nomme l'idée à utiliser (un théorème, un contraire, une comparaison) : un devoir n'a pas de coup de pouce. On construit une fonction avant de l'étudier, et une question ne demande qu'une chose.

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

En-tête avec `id`, `level`, `skills` et `preview` (formule ou figure du menu). D'abord la raison d'être de la leçon, en lignes `> ` (75 mots au plus), affichée au-dessus de l'idée principale. Le premier paragraphe est ensuite l'idée principale. Viennent ensuite des tableaux, des règles (`- `), des figures et des parties `##`. Une figure suit l'idée principale, sauf si la fiche n'est qu'une technique de calcul (liste dans `tests/unit/figures.test.js`). `## Examples` (un tableau, où l'application met chaque égalité sur sa ligne) et `## Trap` (le piège) sont obligatoires.
