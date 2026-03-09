🃏 Longline
Estimez, placez et survivez dans ce jeu de cartes interactif et captivant !

📖 À propos du projet
Longline est un jeu de réflexion et de connaissances générales basé sur le placement relatif de cartes. Le concept est simple mais addictif : les joueurs doivent évaluer la valeur cachée de différentes entités (animaux, monuments, objets du quotidien, etc.) et placer leurs cartes dans le bon ordre.

Que ce soit pour tester sa culture générale lors d'une session décontractée ou pour repousser ses limites, le projet offre une expérience fluide, visuelle et interactive grâce à des mécaniques modernes de glisser-déposer.

✨ Fonctionnalités clés
🎮 Quatre modes de jeu dynamiques : Adaptez le défi à votre niveau avec les modes Facile, Normal, Difficile, ou testez votre endurance ultime avec le mode Survie.

🖱️ Glisser-Déposer (Drag & Drop) intelligent : Une interface de jeu hautement interactive qui détecte automatiquement votre support (mobile/tactile ou bureau/souris) pour offrir des contrôles parfaitement adaptés.

💡 Système d'indices intégré : Bloqué sur une carte difficile ? Utilisez des indices liés aux cartes pour vous aider à déduire la bonne réponse.

🔒 Expérience sécurisée : Un système d'authentification robuste protège les sessions des joueurs et l'accès aux données.

🛠️ Technologies et outils
Le projet repose sur une stack moderne, séparant clairement la logique client et serveur :

Frontend REACT (Client) 

(Gestion d'état réactive)

React DnD (Moteur de drag & drop)

Backend Symfony (API & Serveur)

Lexik JWT (Authentification par token)

🏗️ Architecture & Comment ça marche sous le capot
L'application est conçue autour d'une architecture API RESTful dépareillée (headless) :

Le Cerveau Backend (Symfony) : Le serveur agit comme l'arbitre du jeu. Il stocke le catalogue de cartes en base de données via l'ORM Doctrine (chaque carte possédant un nom, une image, une valeur numérique exacte et une collection d'indices). L'API expose ces données au client tout en protégeant les routes sensibles avec des tokens JWT.

Le Moteur Frontend (React & MobX) : Lorsqu'un joueur lance une partie, le composant principal initialise le contexte du jeu selon la difficulté sélectionnée. L'état complexe de la partie (score, cartes en main, cartes posées sur le plateau) est géré de manière ultra-performante par MobX à travers différents stores (useCardStore, useGameStore).

L'Interactivité (React DnD) : Le placement des cartes utilise l'API HTML5 ou l'API Touch (selon le périphérique détecté) pour fluidifier les animations et valider instantanément la position logique d'une carte par rapport aux autres éléments du plateau.
