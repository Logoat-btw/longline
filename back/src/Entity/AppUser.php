<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;

use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Security\Core\User\PasswordAuthenticatedUserInterface;

#[ORM\Entity]
#[ORM\Table(name: "AppUser")]
#[ORM\UniqueConstraint(name: "AppUser_AK", columns: ["nameuser_U", "email_U"])]
class AppUser implements UserInterface,PasswordAuthenticatedUserInterface{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: "integer")]
    private ?int $id = null;

    #[ORM\Column(name: "password_U", type: "string", length: 255)]
    private string $password;

    #[ORM\Column(name: "nameuser_U", type: "string", length: 255)]
    private string $nameuser;

    #[ORM\Column(name: "email_U", type: "string", length: 255)]
    private string $email;
    
    #[ORM\OneToMany(mappedBy: "user", targetEntity: GameSession::class)]
    private Collection $gameSessions;

    #[ORM\Column(type: 'json')]
    private array $roles = [];

    public function __construct() {
        $this->gameSessions = new ArrayCollection();
    }
    

    public function getId(): ?int{
        return $this->id;
    }

    public function getPassword(): string{
        return $this->password;
    }

    public function setPassword(string $password): self{
        $this->password = $password;
        return $this;
    }

    public function getNameUser(): string{
        return $this->nameuser;
    }

    public function setNameUser(string $nameuser): self{
        $this->nameuser = $nameuser;
        return $this;
    }

    public function getEmail(): string{
        return $this->email;
    }

    public function setEmail(string $email): self{
        $this->email = $email;
        return $this;
    }

    public function eraseCredentials(){
    }

    public function getUserIdentifier(): string{

        return $this->email;
    }

    public function getRoles(): array{
    $roles = $this->roles;
    $roles[] = 'ROLE_USER';

    return array_unique($roles);
}
    public function setRoles(array $roles): self{
    $this->roles = $roles;
    return $this;
}

}


