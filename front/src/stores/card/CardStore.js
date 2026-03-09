import {
    makeAutoObservable,
    runInAction
} from "mobx";
import Card from "./Card.js";

const API_URL_CARD = "http://localhost:8000/api/card";
const API_URL_CARDS = "http://localhost:8000/api/cards";

export default class CardStore {
    _cards = []
    _isLoaded = false;
    _allCards = [];
    _gameMode = null;

    authStore;

    constructor(authStore) {
        this.authStore = authStore;
        makeAutoObservable(this);
    }

    async initializeWithMode(gameMode) {
        this._gameMode = gameMode;
        await this.loadCards();
    }

    reset() {
        this._cards = [];
        this._isLoaded = false;
        this._allCards = [];
    }

    async loadCards() {
        try {
            const token = this.authStore ?.token || sessionStorage.getItem("jwt_token");

            const apiUrl = this._gameMode === 3 ? API_URL_CARDS : API_URL_CARD;

            const response = await fetch(apiUrl, {
                headers: {
                    "Authorization": "Bearer " + (token || ""),
                }
            });

            if (!response.ok) throw new Error("Erreur de chargement des cartes");

            const cards = await response.json();

            runInAction(() => {
                let temp_cards = cards.map(card => new Card(card));

                this._allCards = [...temp_cards].sort(() => 0.5 - Math.random());
                this._cards = [...this._allCards];
                this._isLoaded = true;
            });

        } catch (error) {
            throw new Error("Erreur de chargement : " + error);
        }
    }

    get cards() {
        return this._cards
    }

    get allCards() {
        return this._allCards;
    }

    get isLoaded() {
        return this._isLoaded
    }

    get cardsCount() {
        return this._cards.length
    }

    get gameMode() {
        return this._gameMode;
    }

    removeCard(id) {
        this._cards = this.cards.filter((card) => card.id !== id);
    };

    addCard(card) {
        this._cards.push(card);
    }

    getCardById(id) {
        return this._cards.find(card => card.id === id) ||
            this._allCards.find(card => card.id === id);
    }

    shuffleCards() {
        this._cards = [...this._cards].sort(() => 0.5 - Math.random());
    }

    restoreAllCards() {
        this._cards = [...this._allCards];
        this.shuffleCards();
    }

}