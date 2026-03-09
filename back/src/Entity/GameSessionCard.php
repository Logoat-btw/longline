<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: "GameSessionCard")]
class GameSessionCard{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: "integer")]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: GameSession::class, inversedBy: "gameSessionCards")]
    #[ORM\JoinColumn(name: "session_id", referencedColumnName: "id", nullable: false)]
    private ?GameSession $gameSession = null;

    #[ORM\ManyToOne(targetEntity: Card::class, inversedBy: "gameSessionCards")]
    #[ORM\JoinColumn(name: "card_id", referencedColumnName: "id", nullable: false)]
    private ?Card $card = null;

    #[ORM\Column(type: "integer", nullable: true)]
    private ?int $position = null; 

    #[ORM\Column(type: "boolean", nullable: true)]
    private ?bool $correct = null; 

    public function getId(): ?int{
        return $this->id;
    }

    public function getGameSession(): ?GameSession{
        return $this->gameSession;
    }

    public function setGameSession(?GameSession $gameSession): self{
        $this->gameSession = $gameSession;
        return $this;
    }

    public function getCard(): ?Card{
        return $this->card;
    }

    public function setCard(?Card $card): self{
        $this->card = $card;
        return $this;
    }

    public function getPosition(): ?int{
        return $this->position;
    }

    public function setPosition(?int $position): self{
        $this->position = $position;
        return $this;
    }

    public function isCorrect(): ?bool{
        return $this->correct;
    }

    public function setCorrect(?bool $correct): self{
        $this->correct = $correct;
        return $this;
    }
}