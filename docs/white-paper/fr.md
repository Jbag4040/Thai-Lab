[English](README.md) | [中文](zh.md) | [हिन्दी](hi.md) | [Español](es.md) | [العربية](ar.md) | **Français**

# Un moteur, plusieurs langues : la conception du modèle Thai Lab

26 décembre 2026 · Jonathan Philip Mayo

*Traduction automatique de l’anglais, pas encore relue par un locuteur natif. En cas de doute, la version anglaise fait foi.*

## Résumé

Ce modèle permet d’ajouter une langue sans réécrire le programme. Celui-ci se compose de deux parties : un moteur, qui enseigne, et un module de langue, qui contient tout ce qui est propre à une langue.

Le modèle existe déjà sous la forme de [Thai Lab](https://jmayo-dev.com/Thai-Lab/), une application web gratuite avec deux cours complets : le thaï pour les anglophones et l’anglais américain pour les thaïophones. Chaque cours compte plus de 920 leçons, environ 1 550 mots, 156 conversations, plus de 5 400 enregistrements et des examens blancs du niveau A1 au niveau B2.

Trois points comptent pour toute personne qui voudrait l’utiliser, le financer ou le développer :

- **La méthode d’enseignement est transposable.** Ses choix principaux reposent sur 17 sources publiées, et aucun ne dépend du thaï.
- **Le moteur ne nomme aucune langue.** Un test automatique le prouve en construisant un petit cours d’espagnol à partir d’un seul module.
- **Il manque une partie des preuves.** Le logiciel est bien testé. En revanche, on n’a jamais mesuré ce que les gens apprennent avec lui, et aucun locuteur natif n’a encore relu le thaï.

## Le problème

L’essentiel du travail d’un programme de langue n’est pas propre à une langue, et pourtant on le refait souvent pour chacune. Le calendrier de révision, les types de questions, l’écoute, l’expression orale, l’usage hors ligne et l’enregistrement des progrès posent les mêmes problèmes en espagnol qu’en thaï.

Ce qui diffère est facile à sous-estimer. Le thaï a cinq tons et sa propre écriture. L’anglais a un accent tonique et une orthographe peu fiable. Un programme qui cache ces différences dans son code ne pourra jamais enseigner que la langue pour laquelle il a été écrit.

Le modèle répond par une règle : tout ce qui ne vaut que pour une langue va dans le module de cette langue. Les améliorations du moteur profitent alors à tous les cours, et ceux qui écrivent un cours travaillent sur la langue plutôt que sur le logiciel.

## Comment il enseigne

Un seul bouton lance la journée : l’application fait revenir les mots sur le point d’être oubliés, enseigne une courte leçon, puis alterne écoute, expression orale, conversation et lecture. Chaque partie suit un résultat de recherche.

| Résultat | Ce que fait le moteur |
|---|---|
| La pratique espacée a un effet moyen à fort sur l’apprentissage des langues [1] | Mots, lettres et phrases entières reviennent selon un calendrier |
| Le bon moment pour réviser se prédit d’après la façon dont on oublie [2] | Un modèle de mémoire ouvert fait revenir chaque élément quand la probabilité de s’en souvenir est d’environ 90 % |
| Les mots rencontrés plus souvent sont mieux appris [3] | Des phrases supplémentaires et une histoire en 26 épisodes reprennent les mots qui ne paraîtraient qu’une fois |
| Un cours doit équilibrer compréhension, production, étude et aisance [4] | La séance du jour alterne entre les quatre |
| Inviter l’apprenant à corriger son erreur vaut mieux que donner la réponse [5] | La première erreur donne droit à un indice et à un deuxième essai |
| Répéter un exposé en moins de temps développe l’aisance [6, 7] | On raconte chaque épisode en 60, 45, puis 30 secondes |
| Parler avec un ordinateur aide surtout quand il y a un but à atteindre [8] | Des missions orales avec trois choses à accomplir |
| Entendre plusieurs voix entraîne l’oreille, pour les tons comme pour les voyelles [9, 10] | Un entraînement aux sons avec quatre voix |
| Écrire à la main accélère l’apprentissage d’une nouvelle écriture [15, 16, 17] | On trace les lettres, puis on les écrit de mémoire, à l’écran ou sur papier |
| Demander une seule leçon par jour aide davantage de personnes à continuer [14] | Une séance suffit à maintenir la série |

Deux fonctions reposent sur des résultats contradictoires ; l’application les propose donc sans les noter. Voir la courbe de sa voix à côté d’un modèle a aidé dans une étude [11], mais pas dans une autre [12]. Parler en même temps qu’un enregistrement semble aider le rythme, mais l’effet sur les sons isolés reste incertain [13].

Le contenu suit une autre règle, qui est un choix de conception et non un résultat de recherche : enseigner ce que les gens disent. Le cours contient « What does your brother do? » (Qu’est-ce que ton frère fait dans la vie ?). Une vérification automatique rejette « What does your sibling do for work? », que personne ne dirait.

## Comment il est construit

Le moteur demande à un module des mots, des phrases et des règles, et construit le cours à partir de là. Un quart du code du programme est le moteur. Environ deux tiers sont du contenu linguistique, et le reste des images et des outils faits pour la Thaïlande.

![Une nouvelle langue ajoute un module ; le moteur ne change pas](images/fr-design.png)

Ce qu’un module ne contient pas, l’application ne le montre pas. Une langue sans tons n’a pas d’entraînement aux tons, et un cours sans examens n’a pas de page d’examens.

La technique est volontairement simple : HTML, CSS et JavaScript, sans framework ni paquet ajouté. Le programme fonctionne dans tout navigateur moderne, peut être hébergé gratuitement, s’installe sur téléphone et ordinateur sans boutique d’applications et fonctionne hors ligne une fois le cours enregistré. Deux parties ont besoin d’un serveur : la connexion pour synchroniser les progrès, et le tuteur IA, facultatif.

## Créer une nouvelle langue

Un cours est utilisable bien avant d’être complet. Quatre parties sont nécessaires au départ ; les autres peuvent suivre, et l’application laisse simplement de côté ce que le module n’a pas encore.

| Partie du module | Ce qu’elle contient | Quand |
|---|---|---|
| Fichier de langue | Lettres, comparaison des réponses, ordre des leçons | Au départ |
| Mots et thèmes | Mots avec sens et lecture, phrases, deux conversations par thème | Au départ |
| Objectifs | Ce que chaque section permet de faire (« Je peux… ») | Au départ |
| Textes de l’interface | Tous les boutons et messages dans la langue de l’apprenant | Au départ |
| Enregistrements | Un par mot et par phrase ; en attendant, la voix de l’appareil parle | Plus tard |
| Grammaire, notes, histoires, lecture | Courtes leçons, notes d’usage, textes plus longs | Plus tard |
| Exercices d’écriture et de sons | Le tracé de chaque lettre, les sons à travailler | Plus tard |
| Examens et préparation | Sur le modèle de l’examen reconnu de la langue | En dernier |

Les étapes, dans l’ordre :

1.  Copier le module de la langue la plus proche : l’anglais pour l’alphabet latin, le thaï pour une langue qui a sa propre écriture ou des tons.
2.  Écrire trois thèmes : salutations, personnes et nourriture.
3.  Lancer le vérificateur, qui énumère en mots simples ce qui manque.
4.  Faire corriger ces trois thèmes par un locuteur natif avant d’en écrire d’autres. Une erreur trouvée ici ne se répète pas dans des dizaines de thèmes suivants.
5.  Écrire le reste du premier niveau, en commençant par les mots les plus courants, et le publier.
6.  Ajouter enregistrements, grammaire, lecture et autres niveaux. Les examens viennent en dernier.

Un premier niveau compte environ 18 thèmes et 500 mots, et mérite d’être publié seul. Un cours de la taille de ceux de Thai Lab compte 79 thèmes, environ 1 550 mots, 2 200 phrases et 156 conversations.

Un module terminé peut être publié de deux façons. Dans le programme existant, il partage un moteur et une adresse. En tant que programme à part, il a son nom et son apparence, mais il faut y recopier les améliorations du moteur. La première façon fonctionne aujourd’hui avec deux cours ; personne n’a encore essayé la seconde.

## Comment la qualité est assurée

Chaque modification doit réussir 24 fichiers de tests automatiques avant d’arriver sur le site. Ils protègent un cours comme aucune relecture ne le peut.

| Les tests bloquent une publication quand | Pourquoi c’est important |
|---|---|
| Un mot est utilisé avant qu’une leçon l’enseigne | On ne demande jamais à un débutant ce qu’il n’a pas vu |
| Un mot ou une phrase perd le nom sous lequel les progrès sont enregistrés | Reformuler un cours n’efface les progrès de personne |
| Un texte n’a pas d’enregistrement, ou l’inverse | Rien n’est muet, et rien ne dit autre chose que le texte |
| Une phrase anglaise que personne ne dirait est prononcée (chaque nouvelle langue a sa propre liste) | Le cours reste naturel en grandissant |
| Un examen demande un type de tâche que les leçons n’ont pas travaillé | Les examens portent sur ce qui a été enseigné |
| Le moteur nomme une langue | Le modèle reste un modèle |
| Dans un vrai navigateur, une page est vide, trop large, ou son texte est trop pâle pour être lu | On peut réellement utiliser ce qui a été construit |

Le dernier test a été ajouté après un essai complet du programme, le 26 décembre 2026. Le parcours automatique avait répondu juste à toutes les questions de toutes les leçons, et pourtant les examens affichaient du texte sombre sur fond sombre. Les boutons fonctionnaient ; les tests qui ne faisaient qu’appuyer sur les boutons n’ont donc rien vu. Les nouvelles langues bénéficient désormais de cette protection dès le départ.

## Ce qui a été mesuré

Le contenu des cours a été comparé à leurs propres examens, et des leçons ont été écrites pour ce qui manquait. Cela a ajouté 15 thèmes et 31 leçons de grammaire.

![Graphique : les leçons enseignent au moins 98,5 % des mots de chaque examen](images/fr-exam-words.png)

Autres résultats de décembre 2026 :

- **Les leçons fonctionnent.** Un script a terminé 3 706 leçons dans un vrai navigateur, dans les deux cours, exercices compris. Les 38 134 bonnes réponses ont toutes été acceptées.
- **Les enregistrements se comprennent dans le bruit.** Avec un bruit aussi fort que la voix, un logiciel de reconnaissance vocale a compris 80 à 92 % du texte, selon la voix. Avant l’amélioration des enregistrements, c’était 63 à 73 %.
- **Les tons du thaï sont nets.** Un test de hauteur a reconnu comme prévu 511 des 519 tons enregistrés.
- **Les examens gardent la forme des vrais.** Ils ont les mêmes parties, le même nombre de questions, les mêmes durées et les mêmes seuils de réussite que [LanguageCert A1](https://languagecert.org/en/language-exams/english/languagecert-international-esol/a1-preliminary-2275) et que [A2 Key](https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/), [B1 Preliminary](https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/) et [B2 First](https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/) de Cambridge, avec des textes originaux. Ce sont des examens blancs : ils ne sont pas reconnus officiellement et n’ont aucun lien avec ces organismes.

## Limites

Le logiciel est en avance sur les preuves. Il faut peser ces points avant de s’y fier.

- **L’apprentissage n’a pas été mesuré.** Les études citées donnent une direction. La plupart portent sur des apprenants de l’anglais ou des tons du mandarin, souvent en classe, et aucune n’a testé ce programme.
- **Aucun locuteur natif n’a relu le thaï.** Il a été vérifié à l’aide de dictionnaires, de règles d’orthographe et de données de prononciation. Cela révèle les erreurs, pas les phrases maladroites.
- **Les voix sont produites par ordinateur.** Les quatre voix thaïes sont une seule voix modifiée de quatre façons ; elles offrent donc moins de variété que les vraies personnes des études.
- **Le cours est plus petit que ses noms de niveau ne le disent.** Il enseigne environ 1 550 mots ; un apprenant B2 en connaît d’habitude plusieurs milliers. Réussir ici un examen blanc est un signe, pas une preuve.
- **Les vrais appareils sont la partie la moins testée.** Les tests automatiques n’ont tourné que dans Chrome, ni dans Safari ni sur de vrais téléphones.
- **Certaines parties ne connaissent encore que le thaï et l’anglais :** le lecteur d’examens, les consignes du tuteur IA, les images de fond et les outils vocaux. Chacune demande du travail pour une troisième langue.

## La suite

Quatre étapes feraient d’un modèle qui fonctionne un modèle éprouvé, dans cet ordre :

1.  **Faire relire le cours de thaï par un locuteur natif,** d’abord les phrases, puis les voix. L’application a une page prévue pour cela, qui enregistre les résultats dans un tableur.
2.  **Créer une petite troisième langue :** trois thèmes, relus par un locuteur natif. On saura ainsi combien de temps demande vraiment un thème, ce que personne ne sait encore.
3.  **Mesurer l’apprentissage.** L’application propose déjà le même bilan au départ, après 30 jours et après 90 jours. Un groupe de volontaires qui feraient les trois donnerait les premiers vrais chiffres.
4.  **Enregistrer des voix humaines** pour les mots les plus courants. Deux ou trois personnes, femmes et hommes, valent mieux qu’une seule avec plus de mots.

## Références

1.  Kim & Webb (2022). The effects of spaced practice on second language learning. *Language Learning, 72*(1). [Lien](https://ir.lib.uwo.ca/etd/8600/)
2.  Ye, Su & Cao (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *ACM SIGKDD*. [Lien](https://doi.org/10.1145/3534678.3539081)
3.  Uchihara, Webb & Yanagisawa (2019). The effects of repetition on incidental vocabulary learning. *Language Learning, 69*(3). [Lien](https://doi.org/10.1111/lang.12343)
4.  Nation (2007). The four strands. *Innovation in Language Learning and Teaching, 1*(1). [Lien](https://doi.org/10.2167/illt039.0)
5.  Lyster & Saito (2010). Oral feedback in classroom SLA. *Studies in Second Language Acquisition, 32*(2). [Lien](https://doi.org/10.1017/S0272263109990520)
6.  Nation (1989). Improving speaking fluency. *System, 17*(3).
7.  de Jong & Perfetti (2011). Fluency training in the ESL classroom. *Language Learning, 61*(2). [Lien](https://doi.org/10.1111/j.1467-9922.2010.00620.x)
8.  Hou & Min (2025). Dialogue-based computer-assisted language learning systems for second language speaking development. *ReCALL*. [Lien](https://doi.org/10.1017/S0958344025100268)
9.  Uchihara, Karas & Thomson (2025). High variability phonetic training (HVPT). *Studies in Second Language Acquisition*. [Lien](https://doi.org/10.1017/S0272263125100879)
10. Zhang, Cheng & Zhang (2021). The role of talker variability in nonnative phonetic learning. *Journal of Speech, Language, and Hearing Research, 64*(12). [Lien](https://doi.org/10.1044/2021_JSLHR-21-00181)
11. Chen (2024). Computer-aided feedback on the pronunciation of Mandarin Chinese tones. *Computer Assisted Language Learning, 37*(3). [Lien](https://doi.org/10.1080/09588221.2022.2037652)
12. Cheng (2017). Can visual feedback improve English speakers’ Mandarin tone production? Boston University. [Lien](https://open.bu.edu/items/abd739eb-7dd7-420d-bb61-48d7e7e8e003)
13. Whitworth (2024). Shadowing for pronunciation: A systematic review. Mémoire de master, University of Oxford. [Lien](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2)
14. Yu (2020). Improving the streak. Rapport de Duolingo sur sa propre application, sans relecture par des pairs. [Lien](https://blog.duolingo.com/improving-the-streak)
15. Berninger et al. (1997). Treatment of handwriting problems in beginning writers. *Journal of Educational Psychology, 89*(4). [Lien](https://doi.org/10.1037/0022-0663.89.4.652)
16. Wiley & Rapp (2021). The effects of handwriting experience on literacy learning. *Psychological Science, 32*(7). [Lien](https://doi.org/10.1177/0956797621993111)
17. Li & James (2016). Handwriting generates variable visual output to facilitate symbol learning. *Journal of Experimental Psychology: General, 145*(3). [Lien](https://doi.org/10.1037/xge0000134)
