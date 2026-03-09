<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\Request;
use Doctrine\ORM\EntityManagerInterface;
use App\Entity\AppUser;
use Symfony\Component\Security\Http\Authentication\AuthenticationUtils;
use Symfony\Component\Security\Core\User\UserProviderInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Http\Attribute\CurrentUser;


class UserController extends AbstractController{
    #[Route("/api/users", name: "api_users", methods: ["GET"])]
    public function showUsers(EntityManagerInterface $em): JsonResponse{
        $users = $em->getRepository(AppUser::class)->findAll();
        return $this->json($users);
    }

    #[Route("/api/users/me", name: "api_user_me", methods: ["GET"])]
    public function me(): JsonResponse{
        $user = $this->getUser();
        if (!$user) {
            return $this->json(['error' => 'Non authentifié'], 401);
        }

        $data = [
            "id"    => $user->getId(),
            "name"  => $user->getNameUser(),
            "email" => $user->getEmail(),
            "roles" => $user->getRoles(), 
        ];
        return $this->json($data);
    }

    
    #[Route("/api/users", name: "api_user_create", methods: ["POST"])]
    public function createUser(Request $request, EntityManagerInterface $em): JsonResponse {
        $data = json_decode($request->getContent(), true);

        // mail unique
        $existing = $em->getRepository(AppUser::class)->findOneBy(['email' => $data['email']]);
        if ($existing) {
            return $this->json(['error' => 'Cet email est déjà utilisé.'], 400);
        }

        $user = new AppUser();
        $user->setNameuser($data["name"]);
        $user->setEmail($data["email"]);
        $user->setPassword(password_hash($data["password"], PASSWORD_BCRYPT));
        $em->persist($user);
        $em->flush();

        return $this->json([
            "message" => "Utilisateur créé",
            "id"      => $user->getId(),
        ]);
    }


    #[Route("/api/users/me", name: "api_user_delete", methods: ["DELETE"])]
    public function deleteUser(EntityManagerInterface $em): JsonResponse {
        $user = $this->getUser();
        if (!$user) {
            return $this->json(['error' => 'Non authentifié'], 401);
        }
        $em->remove($user);
        $em->flush();

        return $this->json(["message" => "Utilisateur supprimé"]);
    }

    #[Route("/api/game-sessions/{id}", name: "api_game_session_update", methods: ["PUT"])]
public function updateGameSession(
    Request $request,
    int $id,
    EntityManagerInterface $em
): JsonResponse {
    $session = $em->getRepository(GameSession::class)->find($id);
    if (!$session) {
        return $this->json(['error' => 'Session non trouvée'], 404);
    }

    $data = json_decode($request->getContent(), true);

    if (isset($data['score'])) {
        $session->setScore($data['score']);
    }
    if (isset($data['duration'])) {
        $session->setDuration($data['duration']);
    }
    if (isset($data['played'])) {
        $session->setPlayed(new \DateTimeImmutable($data['played']));
    }
    // Exemple pour mettre à jour la difficulté
    if (isset($data['difficulty_id'])) {
        $difficulty = $em->getRepository(Difficulty::class)->find($data['difficulty_id']);
        if ($difficulty) $session->setDifficulty($difficulty);
    }
    // Exemple pour mettre à jour les cartes associées (si tu as fait le mapping ManyToMany)
    if (isset($data['card_ids']) && is_array($data['card_ids'])) {
        $session->getCards()->clear();
        foreach ($data['card_ids'] as $cardId) {
            $card = $em->getRepository(Card::class)->find($cardId);
            if ($card) $session->addCard($card);
        }
    }

    $em->flush();

    return $this->json(['message' => 'Session mise à jour !']);
}


    #[Route('/api/login_check', name: 'login', methods: ['POST'])]
    public function loginAction(Request $request, AuthenticationUtils $authenticationUtils,
    UserProviderInterface $userProvider, JWTTokenManagerInterface $jwtManager) {
        $data = json_decode($request->getContent(), true);
        $email = $data['email'] ?? null;
        $password = $data['password'] ?? null;

        // Vérifier les informations d'identification de l'utilisateur
        $user = $userProvider->loadUserByIdentifier($email);
        if (!$user || !password_verify($password, $user->getPassword())) {
            return new JsonResponse(['error' => 'Invalid credentials'], 401);
        }

        // Générer le token JWT
        $token = $jwtManager->create($user);
        $response = new JsonResponse(['token' => $token]);
        return $response ;
    }
}
