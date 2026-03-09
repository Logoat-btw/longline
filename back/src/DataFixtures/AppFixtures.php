<?php

namespace App\DataFixtures;

use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use App\Entity\Card;
use App\Entity\Hint;
use App\Entity\Difficulty;
use App\Entity\AppUser;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AppFixtures extends Fixture {
    private $passwordHasher;

    public function __construct(UserPasswordHasherInterface $passwordHasher){
        $this->passwordHasher = $passwordHasher;
    }

    public function load(ObjectManager $manager): void{
        // Diff
        $entityDifficultyEasy = new Difficulty();
        $entityDifficultyEasy->setName("Facile");
        $manager->persist($entityDifficultyEasy);

        $entityDifficultyMedium = new Difficulty();
        $entityDifficultyMedium->setName("Moyen");
        $manager->persist($entityDifficultyMedium);

        $entityDifficultyHard = new Difficulty();
        $entityDifficultyHard->setName("Difficile");
        $manager->persist($entityDifficultyHard);

        // indices génériques
        $hintsList = [
            "main"   => "Cet objet peut tenir dans une main.",
            "animal" => "C'est un être vivant.",
            "maison" => "On le trouve souvent dans une maison.",
            "metal"  => "C'est un objet métallique.",
            "gros"   => "Cet objet est volumineux.",
            "petit"  => "Cet objet est plutôt petit.",
        ];

        $entitiesHint = [];
        foreach ($hintsList as $key => $hintText) {
            $entityHint = new Hint();
            $entityHint->setTextHelp($hintText);
            $manager->persist($entityHint);
            $entitiesHint[$key] = $entityHint;
        }

        
        $cardsData = [
            [
                "name" => "Grain de riz",
                "value" => 0.007,
                "image" => "/images/riz.webp",
                "hints" => ["petit", "maison"],
            ],
            [
                "name" => "Pièce de 1 euro",
                "value" => 7.5,
                "image" => "/images/euro.webp",
                "hints" => ["petit", "main", "metal"],
            ],
            [
                "name" => "Smartphone",
                "value" => 180,
                "image" => "/images/smartphone.webp",
                "hints" => ["main", "maison"],
            ],
            [
                "name" => "Chat",
                "value" => 3500,
                "image" => "/images/chat.webp",
                "hints" => ["animal", "maison"],
            ],
            [
                "name" => "Vélo",
                "value" => 15000,
                "image" => "/images/velo.webp",
                "hints" => ["metal", "gros"],
            ],
            [
                "name" => "Voiture",
                "value" => 1100000,
                "image" => "/images/voiture.webp",
                "hints" => ["gros", "metal"],
            ],
            [
                "name" => "Eléphant d'Afrique",
                "value" => 6000000,
                "image" => "/images/elephant.webp",
                "hints" => ["gros", "animal"],
            ],
            [
                "name" => "Maison",
                "value" => 100000000,
                "image" => "/images/maison.webp",
                "hints" => ["gros"],
            ],
            [
                "name" => "Tour Eiffel",
                "value" => 10100000000,
                "image" => "/images/tour_eiffel.webp",
                "hints" => ["gros", "metal"],
            ],
            [
                "name" => "La Terre",
                "value" => 5.972E27,
                "image" => "/images/terre.webp",
                "hints" => ["gros"],
            ],
            [
                "name" => "Fourmi",
                "value" => 0.005,
                "image" => "/images/fourmi.webp",
                "hints" => ["petit", "animal"],
            ],
            [
                "name" => "Trombone",
                "value" => 1,
                "image" => "/images/trombone.webp",
                "hints" => ["petit", "metal", "main"],
            ],
            [
                "name" => "Clef USB",
                "value" => 10,
                "image" => "/images/clef_usb.webp",
                "hints" => ["petit", "main"],
            ],
            [
                "name" => "Pomme",
                "value" => 150,
                "image" => "/images/pomme.webp",
                "hints" => ["main", "maison"],
            ],
            [
                "name" => "Livre de poche",
                "value" => 200,
                "image" => "/images/livre.webp",
                "hints" => ["main", "maison"],
            ],
            [
                "name" => "Chien (petite race)",
                "value" => 3000,
                "image" => "/images/chien.webp",
                "hints" => ["animal", "maison"],
            ],
            [
                "name" => "Ordinateur portable",
                "value" => 2000,
                "image" => "/images/ordinateur_portable.webp",
                "hints" => ["main", "maison"],
            ],
            [
                "name" => "Téléviseur",
                "value" => 15000,
                "image" => "/images/televiseur.webp",
                "hints" => ["gros", "maison"],
            ],
            [
                "name" => "Réfrigérateur",
                "value" => 80000,
                "image" => "/images/refrigerateur.webp",
                "hints" => ["gros", "maison"],
            ],
            [
                "name" => "Voiture (petite)",
                "value" => 1000000,
                "image" => "/images/voiture_petite.webp",
                "hints" => ["gros", "metal"],
            ],
            [
                "name" => "Baleine bleue",
                "value" => 150000000,
                "image" => "/images/baleine_bleue.webp",
                "hints" => ["gros", "animal"],
            ],
            [
                "name" => "Avion",
                "value" => 280000000,
                "image" => "/images/avion.webp",
                "hints" => ["gros", "metal"],
            ],
            [
                "name" => "Immeuble de 7 étages",
                "value" => 2e10,
                "image" => "/images/immeuble.webp",
                "hints" => ["gros"],
            ],
            [
                "name" => "Mont Everest",
                "value" => 1.6e17,
                "image" => "/images/mont_everest.webp",
                "hints" => ["gros"],
            ],
            [
                "name" => "Lune",
                "value" => 7.342e25,
                "image" => "/images/lune.webp",
                "hints" => ["gros"],
            ],
        ];

        foreach ($cardsData as $cardData) {
            $entityCard = new Card();
            $entityCard->setName($cardData["name"]);
            $entityCard->setValue($cardData["value"]);
            $entityCard->setImage($cardData["image"]);

            foreach ($cardData["hints"] as $hintKey) {
                $entityCard->addHint($entitiesHint[$hintKey]);
            }

            $manager->persist($entityCard);
        }

        // // test
		// $entityUser = new AppUser();
		// $entityUser->setNameUser("testuser");
		// $entityUser->setEmail("test@example.com");
		// $hashedPassword = $this->passwordHasher->hashPassword($entityUser, "password");
        // $entityUser->setPassword($hashedPassword);
        // $manager->persist($entityUser);

        //visiteur
        $entityVisitor = new AppUser();
        $entityVisitor->setNameUser("Visiteur");
        $entityVisitor->setEmail("visitor@example.com");
        $hashedPassword = $this->passwordHasher->hashPassword($entityVisitor, "visitor"); // Le mot de passe c'est "visitor"
        $entityVisitor->setPassword($hashedPassword);

        $entityVisitor->setRoles(['ROLE_VISITOR']);
        $manager->persist($entityVisitor);

        


        $manager->flush();
    }
}
