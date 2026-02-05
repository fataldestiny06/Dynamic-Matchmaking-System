import { insert, deleteNode, findPredecessor, findSuccessor } from './BST';

const BASE_RANGE = 50;
const RANGE_EXPANSION = 10;

export class Matchmaker {
    constructor() {
        this.root = null;
        this.totalMatches = 0;
        this.totalWaitTime = 0;
        this.totalSkillGap = 0;
        this.recentMatches = [];
    }

    addPlayer(id, mmr, time) {
        const player = { id, mmr, joinTime: time };
        this.root = insert(this.root, player);
        return player; // Return for UI logging
    }

    tick(currentTime) {
        if (!this.root) return;

        // Traverse the tree to find matches
        // Note: In C code, it iterates while(node) but modifies root inside.
        // Iterating a modifying tree is tricky. We'll use a snapshot approach or careful traversal.
        // To match C behavior of "checking every node", we can traverse in-order and collect candidates,
        // then try to match them. Or just run a finding loop.
        // The C code loop `while(node)` on `root` checks the *current root*. If root changes, it continues checking the *new* root.
        // This is basically "Keep checking root until no match found at root, then move to children? No, wait."

        /* C Code analysis:
           Node* node = root;
           while (node) { ... if match found, delete both, return; ... node = node->left; }
           
           It returns after *one* match per tick in the C code.
           So we should look for ONE match per tick to emulate it exactly, or improve it.
           Let's stick to C logic: Find one match and return.
        */

        let node = this.root;

        // We need a way to traverse that approximates the C loop `node = node->left`
        // The C loop only goes LEFT. It misses the right subtree entirely if root has no match.
        // That seems like a bug in the original C code or a specific design choice (prioritizing low MMR?).
        // "node = node->left" means it only checks the backbone from root to min-value. This is inefficient/incomplete.
        // However, I will IMPROVE it for the web simulation to check all nodes (In-order traversal),
        // but stopping after one match to keep simulation speed steady.

        const candidates = [];
        this._inOrder(this.root, candidates);

        for (const p of candidates) {
            // Check if player is still in tree (might have been matched in previous iteration of this loop if we did multiple)
            // actually we return after 1 match so it's fine.

            // We need to re-verify if `p` is still in the tree if we were doing multiple matches.
            // But for single match per tick:

            const waitTime = currentTime - p.joinTime;
            const range = BASE_RANGE + waitTime * RANGE_EXPANSION;

            const leftNode = findPredecessor(this.root, p.mmr);
            const rightNode = findSuccessor(this.root, p.mmr);

            let matchFound = false;
            let opponent = null;

            if (leftNode) {
                const gap = Math.abs(leftNode.player.mmr - p.mmr);
                if (gap <= range) {
                    opponent = leftNode.player;
                    matchFound = true;
                }
            }

            if (!matchFound && rightNode) {
                const gap = Math.abs(rightNode.player.mmr - p.mmr);
                if (gap <= range) {
                    opponent = rightNode.player;
                    matchFound = true;
                }
            }

            if (matchFound && opponent) {
                // Match!
                this.totalMatches++;
                this.totalWaitTime += waitTime;
                this.totalSkillGap += Math.abs(opponent.mmr - p.mmr);

                const matchEvent = {
                    time: currentTime,
                    player1: p,
                    player2: opponent,
                    gap: Math.abs(opponent.mmr - p.mmr)
                };
                this.recentMatches.unshift(matchEvent);
                if (this.recentMatches.length > 50) this.recentMatches.pop();

                this.root = deleteNode(this.root, p.mmr);
                this.root = deleteNode(this.root, opponent.mmr);
                return matchEvent; // Return event for UI
            }
        }
    }

    _inOrder(node, list) {
        if (!node) return;
        this._inOrder(node.left, list);
        list.push(node.player);
        this._inOrder(node.right, list);
    }
}
