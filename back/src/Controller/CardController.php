<?php


namespace App\Controller;

use App\Entity\Card;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class CardController extends AbstractController{
    #[Route("/api/card", name: "api_card", methods: ["GET"])]
    public function getTenCards(EntityManagerInterface $em): JsonResponse
    {
        $allCards = $em->getRepository(Card::class)->findAll();
        shuffle($allCards); 
        $cards = array_slice($allCards, 0, 10);

        $data = [];
        foreach ($cards as $card) {
            $data[] = [
                "id"    => $card->getId(),
                "name"  => $card->getName(),
                "value" => $card->getValue(),
                "image" => $card->getImage(),
            ];
        }

        return $this->json($data);
    }

    #[Route("/api/cards", name: "api_cards", methods: ["GET"])]
    public function getCards(EntityManagerInterface $em): JsonResponse
    {
        $cards = $em->getRepository(Card::class)->findAll();

        $data = [];
        foreach ($cards as $card) {
            $data[] = [
                "id"    => $card->getId(),
                "name"  => $card->getName(),
                "value" => $card->getValue(),
                "image" => $card->getImage(),
            ];
        }

        return $this->json($data);
    }

    // à voir...
    #[Route("/api/cards/{id}/hints", name: "api_card_hints", methods: ["GET"])]
    public function getHints(int $id, EntityManagerInterface $em): JsonResponse
    {
        $card = $em->getRepository(Card::class)->find($id);
        if (!$card) {
            return $this->json(['error' => 'Carte non trouvée'], 404);
        }

        $hints = [];
        foreach ($card->getHints() as $hint) {
            $hints[] = [
                "id"   => $hint->getId(),
                "text" => $hint->getTextHelp(),
            ];
        }
        return $this->json($hints);
    }
}
