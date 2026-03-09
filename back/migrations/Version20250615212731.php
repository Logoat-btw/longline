<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250615212731 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql(<<<'SQL'
            CREATE TABLE card_hint (card_id INTEGER NOT NULL, hint_id INTEGER NOT NULL, PRIMARY KEY(card_id, hint_id), CONSTRAINT FK_D8F501F14ACC9A20 FOREIGN KEY (card_id) REFERENCES Card (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_D8F501F1519161AB FOREIGN KEY (hint_id) REFERENCES Hint (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_D8F501F14ACC9A20 ON card_hint (card_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_D8F501F1519161AB ON card_hint (hint_id)
        SQL);
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql(<<<'SQL'
            DROP TABLE card_hint
        SQL);
    }
}
