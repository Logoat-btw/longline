<?php
namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: "Hint")]
class Hint{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: "integer")]
    private ?int $id = null;

    #[ORM\Column(name: "textHelp_H", type: "string", length: 255)]
    private string $textHelp;

    public function getId(): ?int{
        return $this->id;
    }

    public function getTextHelp(): string{
        return $this->textHelp;
    }

    public function setTextHelp(string $textHelp): self{
        $this->textHelp = $textHelp;
        return $this;
    }
}
