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
        this.loop();
    }

    stop() {
        this.isRunning = false;
        if (this.timeoutId) clearTimeout(this.timeoutId);
    }

    reset() {
        this.stop();
        this.matchmaker = new Matchmaker();
        this.currentTime = 0;
        this.nextId = 1;
        this.logs = [];
        this.emitUpdate();
    }

    async loop() {
        if (!this.isRunning) return;

        this.currentTime++;

        // Phase 1: Players Join
        // Randomly generate bots (0 to 2 per tick)
        const count = Math.floor(Math.random() * 3);
        let playersAdded = false;

        for (let i = 0; i < count; i++) {
            const mmr = 800 + Math.floor(Math.random() * 800);
            const player = this.matchmaker.addPlayer(this.nextId++, mmr, this.currentTime);
            this.log(`[JOIN] P${player.id} (${player.mmr} MMR)`);
            playersAdded = true;
        }

        if (playersAdded) {
            this.emitUpdate();
            // Wait to show "Entering" animation
            await new Promise(r => this.timeoutId = setTimeout(r, 600));
            if (!this.isRunning) return;
        }

        // Phase 2: Matchmaking
        const match = this.matchmaker.tick(this.currentTime);
        if (match) {
            this.log(`[MATCH] P${match.player1.id} vs P${match.player2.id} (Gap: ${match.gap})`);
            this.emitUpdate();
            // Wait to show "Match" animation
            await new Promise(r => this.timeoutId = setTimeout(r, 600));
        }

        // Validate state before next tick/waiting
        if (!this.isRunning) return;

        // If nothing happened, still wait a bit to avoid infinite tight loop speed
        if (!playersAdded && !match) {
            await new Promise(r => this.timeoutId = setTimeout(r, 100));
        }

        this.loop();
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
