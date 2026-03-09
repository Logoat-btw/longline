<?php

namespace App\Controller;

use App\Entity\Card;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;


// à voir si on garde le controller
#[Route("/api/admin/cards")]
class AdminController extends AbstractController
{
    #[Route("", name: "admin_cards_list", methods: ["GET"])]
    public function listCards(EntityManagerInterface $em): JsonResponse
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

    #[Route("", name: "admin_card_create", methods: ["POST"])]
    public function create(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $card = new Card();
        $card->setName($data["name"]);
        $card->setValue($data["value"]);
        $card->setImage($data["image"]);
        $em->persist($card);
        $em->flush();

        return $this->json(["message" => "Carte créée", "id" => $card->getId()]);
    }

    #[Route("/{id}", name: "admin_card_update", methods: ["PUT"])]
    public function update(int $id, Request $request, EntityManagerInterface $em): JsonResponse
    {
        $card = $em->getRepository(Card::class)->find($id);
        if (!$card) {
            return $this->json(["error" => "Carte non trouvée"], 404);
        }

        $data = json_decode($request->getContent(), true);

        if (isset($data["name"]))  $card->setName($data["name"]);
        if (isset($data["value"])) $card->setValue($data["value"]);
        if (isset($data["image"])) $card->setImage($data["image"]);
        $em->flush();

        return $this->json(["message" => "Carte modifiée"]);
    }

    #[Route("/{id}", name: "admin_card_delete", methods: ["DELETE"])]
    public function delete(int $id, EntityManagerInterface $em): JsonResponse
    {
        $card = $em->getRepository(Card::class)->find($id);
        if (!$card) {
            return $this->json(["error" => "Carte non trouvée"], 404);
        }

        $em->remove($card);
        $em->flush();

        return $this->json(["message" => "Carte supprimée"]);
    }
}
