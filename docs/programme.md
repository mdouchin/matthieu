# Matthieu et le programme officiel

[‹ Guide de Matthieu](guide.md)

Cette page compare l'application au **programme de spécialité de mathématiques de première générale** (texte de 2026), partie par partie. Les titres en italique sont ceux des leçons.

**En résumé :** les contenus, les capacités, les démonstrations et les algorithmes du programme ont chacun leur place dans l'application. Il manque l'usage du tableur et les éléments d'histoire des mathématiques. La liste est [à la fin](#ce-qui-manque).

Cette comparaison a été faite par l'auteur, avec l'aide de Claude. **Aucun professeur de mathématiques ne l'a relue** : si vous voyez un oubli, [signalez-le](https://github.com/mdouchin/matthieu/issues).

## Comment le programme est découpé

| Partie du programme | Chapitres de l'application |
| --- | --- |
| Vocabulaire ensembliste et logique | Logique et ensembles |
| Algorithmique et programmation | Dans chaque chapitre, et les listes dans Suites numériques |
| Automatismes | L'onglet Automatismes |
| Algèbre | Suites numériques, Second degré |
| Analyse | Dérivation, Variations des fonctions, Fonction exponentielle, Trigonométrie |
| Géométrie | Produit scalaire, Géométrie repérée |
| Probabilités et statistiques | Probabilités conditionnelles, Variables aléatoires |

La logique est placée en dernier, car le programme demande de l'étudier une fois rencontrée dans les autres chapitres. Vous pouvez la travailler à tout moment.

Les leçons qui dépassent le programme s'appellent « Pour aller plus loin ». Elles sont facultatives, et n'entrent ni dans les tests, ni dans les devoirs.

## Suites numériques

| Le programme | Les leçons |
| --- | --- |
| Modes de génération : formule explicite, récurrence, algorithme, motif géométrique | *Calculer les termes d’une suite*, *Traduire une situation* |
| Registre graphique | *Représenter une suite* |
| Suites arithmétiques : définition, terme général, somme | *Suite arithmétique*, *Terme de rang n d’une suite arithmétique*, *Somme de termes d’une suite arithmétique* |
| Suites géométriques : définition, terme général, somme | *Suite géométrique*, *Terme de rang n d’une suite géométrique*, *Somme de termes d’une suite géométrique* |
| Sens de variation | *Sens de variation d’une suite* |
| Approche intuitive de la limite | *Limite d’une suite* |
| Algorithmes : termes, sommes, seuil, factorielle, Syracuse, Fibonacci | *Trouver un seuil*, *Suites et Python* |
| Rappels de seconde : variables, calculs, affichage, boucle `for` | *Python : variables et calculs*, *Python : la boucle for* |
| Listes : les créer, les modifier, les parcourir | *Les listes en Python* |
| Facultatif : somme des n premiers cubes | *Pour aller plus loin : la somme des cubes* |

## Second degré

| Le programme | Les leçons |
| --- | --- |
| Rappels de seconde utiles ici | *Les trois identités remarquables*, *Résoudre avec un produit nul* |
| Choisir une forme adaptée | *Second degré : les trois formes* |
| Courbe, et position de la courbe de f(x − m) | *La parabole* |
| Forme factorisée, racines | *Racines et forme factorisée* |
| Forme canonique, complétion du carré | *La forme canonique* |
| Discriminant, résolution d'une équation | *Résoudre une équation avec le discriminant*, *D’où vient la formule ? La démonstration* |
| Somme et produit des racines | *Somme et produit des racines* |
| Diversifier les stratégies de factorisation | *Factoriser : choisir sa stratégie* |
| Signe, inéquations | *Signe et inéquations* |
| Variations, optimisation | *Variations et optimisation* |
| Facultatif : équation du troisième degré | *Pour aller plus loin : le troisième degré* |
| Facultatif : factorisation de xⁿ − 1 et de xⁿ − aⁿ par x − 1 et x − a | *Pour aller plus loin : factoriser une différence de puissances* |

## Dérivation

| Le programme | Les leçons |
| --- | --- |
| Taux de variation, sécantes | *Le taux de variation* |
| Nombre dérivé ; vitesse, coût marginal ; écriture dy/dx | *Le nombre dérivé* |
| Lire un nombre dérivé, construire une tangente | *Lire un nombre dérivé sur une courbe* |
| Algorithme : coefficients directeurs des sécantes | *Les pentes des sécantes, en Python* |
| Équation de la tangente | *L’équation de la tangente* |
| Fonctions de référence, puissances entières | *Les dérivées à connaître* |
| Somme, produit, inverse, quotient | *Dériver une somme*, *Dériver un produit*, *Dériver un inverse ou un quotient* |
| Approximation affine | *L’approximation affine* |
| Valeur absolue et racine carrée en 0 | *Quand la dérivée n’existe pas* |

## Variations des fonctions

| Le programme | Les leçons |
| --- | --- |
| Signe de la dérivée, sens de variation, fonctions constantes | *Signe de la dérivée et sens de variation*, *Étudier une fonction* |
| Extremums | *Minimum et maximum* |
| Lecture graphique | *Lire les variations sur une courbe*, *Passer de la courbe de f à celle de f′* |
| Fonctions paires, impaires | *Fonctions paires, fonctions impaires* |
| Établir une inégalité, comparer deux courbes | *Établir une inégalité avec les variations*, *Comparer deux courbes* |
| Optimisation | *Résoudre un problème d’optimisation* |
| Algorithme : méthode de Newton | *La méthode de Newton* |

## Fonction exponentielle

| Le programme | Les leçons |
| --- | --- |
| Définition : f′ = f et f(0) = 1 | *La fonction égale à sa dérivée* |
| Propriétés algébriques, nombre e | *Le nombre e et les règles de calcul*, *Développer, factoriser* |
| Signe, sens de variation | *Signe et sens de variation*, *Équations et inéquations* |
| Dérivée de e^(at) ; études de fonctions | *Dériver avec des exponentielles*, *Étudier une fonction avec une exponentielle* |
| Courbes de e^(kt) et de e^(−kt) | *Les courbes de croissance et de décroissance* |
| Modéliser une croissance ; lien avec les suites géométriques | *Croissance et décroissance exponentielles* |
| Algorithmes : méthode d'Euler, approcher e | *Approcher l’exponentielle : Euler et Python* |
| Facultatif : unicité, exponentielle d'une somme, signe | *Pour aller plus loin : démontrer les propriétés* |

## Trigonométrie

| Le programme | Les leçons |
| --- | --- |
| Radian, longueur d'arc | *Le radian* |
| Cercle trigonométrique, enroulement de la droite | *Le cercle trigonométrique*, *Plusieurs réels pour un même point* |
| Cosinus, sinus, triangle rectangle, valeurs remarquables | *Cosinus et sinus d’un réel*, *Les valeurs remarquables*, *Du cosinus au sinus* |
| Angles associés | *Angles associés* |
| Algorithme : méthode d'Archimède | *Approcher π : la méthode d’Archimède* |
| Au-delà du programme de 2026 | *Pour aller plus loin : les fonctions cosinus et sinus*, *Pour aller plus loin : période et parité*, *Pour aller plus loin : équations sur le cercle* |

## Produit scalaire

| Le programme | Les leçons |
| --- | --- |
| Avec le cosinus, avec la projection orthogonale | *Le produit scalaire, avec un angle*, *Le produit scalaire, avec un projeté* |
| Base orthonormée, coordonnées | *Le produit scalaire, avec les coordonnées* |
| Bilinéarité, symétrie, orthogonalité | *Les règles de calcul*, *Vecteurs orthogonaux* |
| Développements de ‖u + v‖² et ‖u − v‖² | *Le produit scalaire, avec des longueurs* |
| Formule d'Al-Kashi, calcul d'un angle | *La formule d’Al-Kashi*, *Calculer un angle* |
| Choisir une méthode adaptée | *Choisir la bonne méthode* |
| Transformation de MA · MB | *Ensembles de points : le cercle de diamètre [AB]* |
| Facultatif : hauteurs, médianes, loi des sinus | *Pour aller plus loin : hauteurs, médianes, sinus* |

## Géométrie repérée

| Le programme | Les leçons |
| --- | --- |
| Équation cartésienne, vecteur normal | *L’équation cartésienne d’une droite*, *Le vecteur normal à une droite*, *Trouver l’équation d’une droite* |
| Outils pour les problèmes | *Droites parallèles, droites perpendiculaires*, *Le point d’intersection de deux droites* |
| Projeté orthogonal d'un point sur une droite | *Le projeté orthogonal d’un point sur une droite* |
| Équation d'un cercle, centre et rayon | *L’équation d’un cercle*, *Reconnaitre un cercle*, *Cercle de diamètre [AB], tangente à un cercle* |
| Utiliser un repère pour étudier une configuration | *Choisir un repère pour étudier une figure* |
| Facultatif : points équidistants, intersections avec un cercle ou une parabole | *Pour aller plus loin : la parabole et son foyer* |

## Probabilités conditionnelles

| Le programme | Les leçons |
| --- | --- |
| Rappels de seconde | *Événements : contraire, « et », « ou »* |
| Probabilité conditionnelle, tableaux, arbres | *Probabilité conditionnelle*, *Lire un tableau croisé*, *Construire un arbre pondéré*, *Probabilité d’une intersection*, *Remonter l’arbre* |
| Partition de l'univers, probabilités totales | *Formule des probabilités totales* |
| Indépendance | *Événements indépendants* |
| Deux épreuves indépendantes | *Deux épreuves indépendantes* |
| Répétition de 4 épreuves de Bernoulli au plus | *Répéter une épreuve de Bernoulli* |
| Algorithme : méthode de Monte-Carlo | *Estimer une aire au hasard : Monte-Carlo* |

## Variables aléatoires

| Le programme | Les leçons |
| --- | --- |
| Variable aléatoire, notations | *Qu’est-ce qu’une variable aléatoire ?* |
| Loi | *La loi d’une variable aléatoire*, *Déterminer une loi* |
| Espérance, linéarité | *L’espérance*, *La linéarité de l’espérance* |
| Variance, écart type, König-Huygens | *Variance et écart type*, *La formule de König-Huygens* |
| Jeu équitable, problèmes | *Jeu équitable, et décisions* |
| Algorithmes : espérance, variance, fréquence des lettres | *Espérance et variance en Python* |
| Expérimentations : échantillons simulés | *La moyenne d’un échantillon* |
| Facultatif : étude de E((X − x)²) | *Pour aller plus loin : le nombre le plus proche de X* |

## Logique et ensembles

| Le programme | Les leçons |
| --- | --- |
| Élément, appartenance, ensemble vide, cardinal | *Ensembles et éléments* |
| Sous-ensemble, inclusion, ensembles de nombres | *Sous-ensembles et inclusion* |
| Réunion, intersection, complémentaire | *Réunion, intersection, complémentaire* |
| Couple, produit cartésien | *Couples et produit cartésien* |
| Connecteurs « et », « ou » | *« Et », « ou », négation* |
| Quantificateurs, contre-exemple, négation | *« Pour tout », « il existe »* |
| Implication, réciproque, équivalence, contraposée | *Implication et réciproque*, *La contraposée* |
| Condition nécessaire, condition suffisante | *Condition nécessaire, condition suffisante* |
| Disjonction de cas, absurde, contraposée | *Trois façons de raisonner* |
| Statut des égalités et des lettres | *Égalités et lettres : qui fait quoi ?* |
| Listes en compréhension, conditions | *Ensembles et conditions en Python* |

## Les démonstrations du programme

Dans l'application, une démonstration se remet dans l'ordre : on choisit les étapes, et l'on écarte celle qui est en trop.

| Chapitre | Démonstrations citées par le programme |
| --- | --- |
| Suites | Terme général d'une suite arithmétique, d'une suite géométrique ; 1 + 2 + … + n ; 1 + q + … + qⁿ |
| Second degré | Résolution de l'équation du second degré |
| Dérivation | Équation de la tangente ; racine carrée non dérivable en 0 ; dérivées du carré, de l'inverse, d'un produit |
| Trigonométrie | Cosinus et sinus de π/4 et de π/3 |
| Produit scalaire | Formule d'Al-Kashi ; ensemble des points M tels que MA · MB = 0 |

Elles y sont toutes, et d'autres s'y ajoutent.

## Les automatismes

La liste de première est traitée en entier : évolutions, calcul numérique et algébrique, fonctions et droites, statistiques, probabilités. Le programme y ajoute les automatismes de seconde : l'application en reprend l'essentiel, dont une partie est rangée sous « En complément ». Un aide-mémoire, *À savoir avant de commencer*, rassemble les formules du collège et de la seconde.

## L'épreuve anticipée

L'épreuve blanche suit la note de service du 11 septembre 2026 (Bulletin officiel spécial n° 4 du 17 septembre 2026) : 2 heures, sans calculatrice, 6 points d'automatismes et 14 points d'exercices, dont 2 pour la maîtrise de la langue.

Le texte ne fixe pas tout. Deux choix sont ceux de l'application : 12 automatismes, et les 2 points de langue pris sur les exercices. Les sujets sont composés par l'application : ce ne sont pas des annales.

## Ce qui manque

- **Le tableur.** Le programme cite « Python ou un tableur » : seul Python est utilisé.
- **Écrire un programme.** On apprend les bases, on lit des programmes et on les complète, mais l'application n'en exécute pas. C'est un choix : un autre outil convient mieux.
- **Rédiger.** L'application corrige des réponses et des calculs, pas une rédaction complète. Elle ne remplace pas une copie corrigée par un professeur.
- **L'histoire des mathématiques.** Le programme en propose des pistes, sans les imposer : elles ne sont pas traitées.
