<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;

#[ORM\Entity]
#[ORM\Table(name: "Difficulty")]
#[ORM\UniqueConstraint(name: "Difficulty_AK", columns: ["name_D"])]
class Difficulty{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: "integer")]
    private ?int $id = null;

    #[ORM\Column(name: "name_D", type: "string", length: 255)]
    private string $name;
        
    #[ORM\OneToMany(mappedBy: "difficulty", targetEntity: GameSession::class)]
    private Collection $gameSessions;

    public function __construct() {
        $this->gameSessions = new ArrayCollection();
    }

    public function getId(): ?int{
        return $this->id;
    }

    public function getName(): string{
        return $this->name;
    }

    public function setName(string $name): self{
        $this->name = $name;
        return $this;
    }
}
