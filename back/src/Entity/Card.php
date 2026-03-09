<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;

#[ORM\Entity]
#[ORM\Table(name: "Card")]
#[ORM\UniqueConstraint(name: "Card_AK", columns: ["name_C"])]
class Card
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: "bigint")]
    private ?int $id = null;

    #[ORM\Column(type: "decimal", precision: 8, scale: 2, name: "value_C")]
    private float $value;

    #[ORM\Column(type: "string", length: 255, name: "image_C")]
    private string $image;

    #[ORM\Column(type: "string", length: 255, name: "name_C")]
    private string $name;

    #[ORM\ManyToMany(targetEntity: Hint::class)]
    #[ORM\JoinTable(name: "card_hint")]
    private Collection $hints;

    public function __construct() {
        $this->hints = new ArrayCollection();
    }

    public function getId(): ?int {
        return $this->id;
    }

    public function getValue(): float {
        return $this->value;
    }

    public function setValue(float $value): self { 
        $this->value = $value;
        return $this;
    }

    public function getImage(): string {
        return $this->image;
    }

    public function setImage(string $image): self {
        $this->image = $image;
        return $this;
    }

    public function getName(): string {
        return $this->name;
    }

    public function setName(string $name): self {
        $this->name = $name;
        return $this;
    }
    
    public function addHint(Hint $hint): self {
        if (!$this->hints->contains($hint)) {
            $this->hints[] = $hint;
        }
        return $this;
    }

    public function getHints(): Collection {
        return $this->hints;
    }
}
