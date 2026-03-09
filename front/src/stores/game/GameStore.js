import {
    makeAutoObservable
} from "mobx";
import Card from "../card/Card.js";

export default class GameStore {
    _firstCard;
    _placedCards = [];
    _pendingCard = null;
    _pendingPosition = null;
    _result = null;
    _showValidationButtons = false;

    _score = 0;

    _lives = 3;
    _gameOver = false;
    _currentCard = null;

    cardStore;

    constructor(cardStore) {
        this.cardStore = cardStore;
        makeAutoObservable(this);
    }

    reset() {
        this._firstCard = null;
        this._placedCards = [];
        this._pendingCard = null;
        this._pendingPosition = null;
        this._result = null;
        this._showValidationButtons = false;
        this._score = 0;
        this._lives = 3;
        this._gameOver = false;
        this._currentCard = null;
    }

    initializeGame() {
        this.reset();

        const gameMode = this.cardStore.gameMode;

        if (gameMode === 3) {
            this.initSurvivalMode();
        } else {
            if (this.cardStore.cards.length > 0) {
                const firstCard = this.cardStore.cards[0];
                this._placedCards = [new Card(firstCard)];
                this.cardStore.removeCard(firstCard.id);
            }
        }
    }

    get placedCards() {
        return this._placedCards;
    }

    get result() {
        return this._result;
    }

    get pendingCard() {
        return this._pendingCard;
    }

    get pendingPosition() {
        return this._pendingPosition;
    }

    get showValidationButtons() {
        return this._showValidationButtons;
    }

    get lives() {
        return this._lives;
    }

    get score() {
        return this._score;
    }

    get gameOver() {
        return this._gameOver;
    }

    get currentCard() {
        return this._currentCard;
    }

    setResult(value) {
        this._result = value;
    }

    get firstCard() {
        return this._firstCard;
    }

    resetScore() {
        this._score = 0;
    }

    incrementScore() {
        this._score++;
    }

    setScore(value) {
        this._score = value;
    }

    insertCardAt(card, index) {
        this._pendingCard = card;
        this._pendingPosition = index;

        const newCards = [...this._placedCards];
        newCards.splice(index, 0, new Card(card));
        this._placedCards = newCards;

        this.cardStore.removeCard(card.id);

        this._showValidationButtons = true;
    }

    validateCardPlacement() {
        if (!this._pendingCard || this._pendingPosition === null) return;

        const isCorrectPosition = this.checkCardPosition(
            this._pendingCard,
            this._pendingPosition
        );

        if (isCorrectPosition) {
            this.incrementScore();
            this._pendingCard = null;
            this._pendingPosition = null;
            this._showValidationButtons = false;
        } else {
            this.repositionCardCorrectly();
        }
    }

    repositionCardCorrectly() {
        if (!this._pendingCard) return;

        this._placedCards = this._placedCards.filter(
            (card) => card.id !== this._pendingCard.id
        );

        const correctPosition = this.findCorrectPosition(this._pendingCard);

        const newCards = [...this._placedCards];
        newCards.splice(correctPosition, 0, this._pendingCard);
        this._placedCards = newCards;

        this._pendingCard = null;
        this._pendingPosition = null;
        this._showValidationButtons = false;
    }

    findCorrectPosition(card) {
        for (let i = 0; i <= this._placedCards.length; i++) {
            if (i > 0 && this._placedCards[i - 1].value > card.value) {
                continue;
            }

            if (
                i < this._placedCards.length &&
                this._placedCards[i].value < card.value
            ) {
                continue;
            }

            return i;
        }

        return this._placedCards.length;
    }

    cancelCardPlacement() {
        if (!this._pendingCard || this._pendingPosition === null) return;

        this._placedCards = this._placedCards.filter(
            (card) => card.id !== this._pendingCard.id
        );

        this.cardStore.addCard(this._pendingCard);

        this._pendingCard = null;
        this._pendingPosition = null;
        this._showValidationButtons = false;
    }

    checkCardPosition(card, position) {
        const tempCards = this._placedCards.filter((c) => c.id !== card.id);

        if (position > 0) {
            const leftCard = tempCards[position - 1];
            if (leftCard && leftCard.value > card.value) {
                return false;
            }
        }

        if (position < tempCards.length) {
            const rightCard = tempCards[position];
            if (rightCard && rightCard.value < card.value) {
                return false;
            }
        }

        return true;
    }

    get correctOrder() {
        return [...this._placedCards].sort((a, b) => a.value - b.value);
    }

    checkUserOrder() {
        const correct = this.correctOrder;
        let goodCount = 0;

        for (let i = 0; i < correct.length; i++) {
            if (correct[i].id === this._placedCards[i].id) {
                goodCount++;
            }
        }

        return goodCount;
    }

    initSurvivalMode() {
        this._lives = 3;
        this.resetScore();
        this._gameOver = false;
        this._placedCards = [];
        this._showValidationButtons = false;
        this._pendingCard = null;
        this._pendingPosition = null;

        if (this.cardStore.allCards.length > 0) {
            const firstCard = this.cardStore.allCards[0];
            this._placedCards = [new Card(firstCard)];

            this.cardStore.removeCard(firstCard.id);
        }

        this.drawNextCard();
    }

    drawNextCard() {
        if (this.cardStore.cards.length > 0 && !this._gameOver) {
            this._currentCard = this.cardStore.cards[0];
            this.cardStore.removeCard(this._currentCard.id);
        } else if (this.cardStore.cards.length === 0) {
            this._gameOver = true;
        }
    }

    insertCardAtSurvival(card, index) {
        this._pendingCard = card;
        this._pendingPosition = index;

        const newCards = [...this._placedCards];
        newCards.splice(index, 0, new Card(card));
        this._placedCards = newCards;

        this._showValidationButtons = true;
    }

    validateCardPlacementSurvival() {
        if (!this._pendingCard || this._pendingPosition === null) return;

        const isCorrectPosition = this.checkCardPositionSurvival(
            this._pendingCard,
            this._pendingPosition
        );

        if (isCorrectPosition) {
            this.incrementScore();

            this._pendingCard = null;
            this._pendingPosition = null;
            this._showValidationButtons = false;
            this._currentCard = null;

            this.drawNextCard();
        } else {
            this._lives--;

            if (this._lives <= 0) {
                this._gameOver = true;
                this._showValidationButtons = false;
            } else {
                this.repositionCardCorrectlySurvival();
            }
        }
    }

    repositionCardCorrectlySurvival() {
        if (!this._pendingCard) return;

        this._placedCards = this._placedCards.filter(
            (card) => card.id !== this._pendingCard.id
        );

        const correctPosition = this.findCorrectPosition(this._pendingCard);

        const newCards = [...this._placedCards];
        newCards.splice(correctPosition, 0, this._pendingCard);
        this._placedCards = newCards;

        this._pendingCard = null;
        this._pendingPosition = null;
        this._showValidationButtons = false;
        this._currentCard = null;

        this.drawNextCard();
    }

    cancelCardPlacementSurvival() {
        if (!this._pendingCard || this._pendingPosition === null) return;

        this._placedCards = this._placedCards.filter(
            (card) => card.id !== this._pendingCard.id
        );

        this._pendingCard = null;
        this._pendingPosition = null;
        this._showValidationButtons = false;
    }

    checkCardPositionSurvival(card, position) {
        const tempCards = this._placedCards.filter((c) => c.id !== card.id);

        if (position > 0) {
            const leftCard = tempCards[position - 1];
            if (leftCard && leftCard.value > card.value) {
                return false;
            }
        }

        if (position < tempCards.length) {
            const rightCard = tempCards[position];
            if (rightCard && rightCard.value < card.value) {
                return false;
            }
        }

        return true;
    }

    restartSurvivalMode() {
        this.cardStore.restoreAllCards();
        this.initSurvivalMode();
    }

    validateCardPlacementEasy() {
        if (!this._pendingCard || this._pendingPosition === null) return;

        const isCorrectPosition = this.checkCardPosition(
            this._pendingCard,
            this._pendingPosition
        );

        if (isCorrectPosition) {
            this.incrementScore();
            this._pendingCard = null;
            this._pendingPosition = null;
            this._showValidationButtons = false;
        } else {
            this._placedCards = this._placedCards.filter(
                (card) => card.id !== this._pendingCard.id
            );

            this.cardStore.addCard(this._pendingCard);

            this._pendingCard = null;
            this._pendingPosition = null;
            this._showValidationButtons = false;
        }
    }

    validateHardMode() {
        const goodCount = this.checkUserOrder();
        this.setScore(goodCount);
        this.setResult(goodCount);
        return goodCount;
    }

    resetGame() {
        this.resetScore();
        this._result = null;
        this._pendingCard = null;
        this._pendingPosition = null;
        this._showValidationButtons = false;
    }
    insertCardDirectly(card, index) {
        const newCards = [...this._placedCards];
        newCards.splice(index, 0, new Card(card));
        this._placedCards = newCards;

        this.cardStore.removeCard(card.id);
    }
}