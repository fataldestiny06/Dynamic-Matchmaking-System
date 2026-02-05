import { Matchmaker } from './Matchmaker';
import { treeSize } from './BST';

export class Simulator {
    constructor(onUpdate) {
        this.matchmaker = new Matchmaker();
        this.currentTime = 0;
        this.nextId = 1;
        this.isRunning = false;
        this.intervalId = null;
        this.onUpdate = onUpdate; // Callback to update React state
        this.logs = [];
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.intervalId = setInterval(() => this.tick(), 600); // 5 ticks per second
    }

    stop() {
        this.isRunning = false;
        if (this.intervalId) clearInterval(this.intervalId);
    }

    reset() {
        this.stop();
        this.matchmaker = new Matchmaker();
        this.currentTime = 0;
        this.nextId = 1;
        this.logs = [];
        this.emitUpdate();
    }

    tick() {
        this.currentTime++;

        // Randomly generate bots (0 to 2 per tick to keep it manageable visually)
        const count = Math.floor(Math.random() * 3);
        for (let i = 0; i < count; i++) {
            const mmr = 800 + Math.floor(Math.random() * 800);
            const player = this.matchmaker.addPlayer(this.nextId++, mmr, this.currentTime);
            this.log(`[JOIN] P${player.id} (${player.mmr} MMR)`);
        }

        // Run matchmaking
        const match = this.matchmaker.tick(this.currentTime);
        if (match) {
            this.log(`[MATCH] P${match.player1.id} vs P${match.player2.id} (Gap: ${match.gap})`);
        }

        this.emitUpdate();
    }

    log(message) {
        this.logs.unshift({ id: Date.now() + Math.random(), time: this.currentTime, message });
        if (this.logs.length > 50) this.logs.pop();
    }

    emitUpdate() {
        if (this.onUpdate) {
            this.onUpdate({
                currentTime: this.currentTime,
                poolSize: treeSize(this.matchmaker.root),
                totalMatches: this.matchmaker.totalMatches,
                avgWaitTime: this.matchmaker.totalMatches > 0 ? (this.matchmaker.totalWaitTime / this.matchmaker.totalMatches).toFixed(2) : 0,
                avgMmrGap: this.matchmaker.totalMatches > 0 ? (this.matchmaker.totalSkillGap / this.matchmaker.totalMatches).toFixed(0) : 0,
                treeRoot: this.matchmaker.root,
                logs: this.logs
            });
        }
    }
}
