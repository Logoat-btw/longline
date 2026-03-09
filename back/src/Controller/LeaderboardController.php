<?php

namespace App\Controller;

use App\Entity\GameSession;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;

class LeaderboardController extends AbstractController{
    #[Route("/api/leaderboard", name: "api_leaderboard", methods: ["GET"])]
    public function leaderboard(Request $request, EntityManagerInterface $em): JsonResponse{
        $difficulty = $request->query->get("difficulty");

        
        $qb = $em->createQueryBuilder()
            ->select('gs')
            ->from(GameSession::class, 'gs')
            ->orderBy('gs.duration', 'ASC')
            ->setMaxResults(10);

        if ($difficulty) {
            $qb->join('gs.difficulty', 'd')
               ->andWhere('d.name = :difficulty')
               ->setParameter('difficulty', $difficulty);
        }

        $sessions = $qb->getQuery()->getResult();

        $data = [];
        foreach ($sessions as $session) {
            $data[] = [
                "user"       => $session->getUser()->getNameuser(),
                "duration"   => $session->getDuration(),
                "difficulty" => $session->getDifficulty()->getName(),
                "date"       => $session->getPlayed()->format("Y-m-d H:i"),
            ];
        }

        return $this->json($data);
    }
}
