import {
    makeAutoObservable,
    runInAction
} from "mobx";
import LeaderboardEntry from "./leaderboard";

const API_URL = "http://localhost:8000/api/leaderboard";

export default class LeaderboardStore {
    _entries = [];
    _isLoaded = false;
    _error = null;

    constructor() {
        makeAutoObservable(this);
    }

    async loadLeaderboard(difficulty = "") {
        this._isLoaded = false;
        this._error = null;
        try {
            let url = API_URL;
            if (difficulty) {
                url += "?difficulty=" + encodeURIComponent(difficulty);
            }
            const response = await fetch(url);
            if (!response.ok) throw new Error("Erreur lors du chargement du leaderboard");
            const data = await response.json();
            runInAction(() => {
                this._entries = data.map(item => new LeaderboardEntry(item));
                this._isLoaded = true;
            });
        } catch (e) {
            runInAction(() => {
                this._error = e.message;
                this._isLoaded = false;
            });
        }
    }

    get entries() {
        return this._entries;
    }

    get isLoaded() {
        return this._isLoaded;
    }

    get error() {
        return this._error;
    }
}