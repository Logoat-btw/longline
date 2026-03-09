export default class LeaderboardEntry {
    constructor({
        user,
        duration,
        difficulty,
        date
    }) {
        this.user = user;
        this.duration = duration;
        this.difficulty = difficulty;
        this.date = date;
    }
}