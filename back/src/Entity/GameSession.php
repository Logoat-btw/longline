<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;

#[ORM\Entity]
#[ORM\Table(name: "GameSessions")]
class GameSession{
#[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: "integer")]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: AppUser::class, inversedBy: "gameSessions")]
    #[ORM\JoinColumn(name: "user_id", referencedColumnName: "id", nullable: false)]
    private AppUser $user;

    #[ORM\ManyToOne(targetEntity: Difficulty::class, inversedBy: "gameSessions")]
    #[ORM\JoinColumn(name: "difficulty_id", referencedColumnName: "id", nullable: false)]
    private Difficulty $difficulty;

    #[ORM\Column(type: "integer", name: "score_G")]
    private int $score;

    #[ORM\Column(type: "integer", name: "duration_G")]
    private int $duration;

    #[ORM\Column(type: "datetime_immutable", name: "played_G")]
    private \DateTimeImmutable $played;

    public function getUser(): AppUser{
        return $this->user;
    }

    public function setUser(AppUser $user): self{
        $this->user = $user;
        return $this;
    }

    public function getCard(): Card{
        return $this->card;
    }

    public function setCard(Card $card): self{
        $this->card = $card;
        return $this;
    }

    public function getDifficulty(): Difficulty{
        return $this->difficulty;
    }

    public function setDifficulty(Difficulty $difficulty): self{
        $this->difficulty = $difficulty;
        return $this;
    }

    public function getScore(): int{
        return $this->score;
    }

    public function setScore(int $score): self{
        $this->score = $score;
        return $this;
    }

    public function getDuration(): int{
        return $this->duration;
    }

    public function setDuration(int $duration): self{
        $this->duration = $duration;
        return $this;
    }

    public function getPlayed(): \DateTimeImmutable{
        return $this->played;
    }

    public function setPlayed(\DateTimeImmutable $played): self{
        $this->played = $played;
        return $this;
    }
}
