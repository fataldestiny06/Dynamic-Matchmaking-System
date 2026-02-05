export class Node {
    constructor(player) {
        this.player = player;
        this.left = null;
        this.right = null;
    }
}

export function insert(root, player) {
    if (!root) {
        return new Node(player);
    }

    if (player.mmr < root.player.mmr) {
        root.left = insert(root.left, player);
    } else {
        root.right = insert(root.right, player);
    }

    return root;
}

export function findPredecessor(root, mmr) {
    let res = null;
    while (root) {
        if (mmr > root.player.mmr) {
            res = root;
            root = root.right;
        } else {
            root = root.left;
        }
    }
    return res;
}

export function findSuccessor(root, mmr) {
    let res = null;
    while (root) {
        if (mmr < root.player.mmr) {
            res = root;
            root = root.left;
        } else {
            root = root.right;
        }
    }
    return res;
}

function minValueNode(node) {
    let current = node;
    while (current && current.left) {
        current = current.left;
    }
    return current;
}

export function deleteNode(root, mmr) {
    if (!root) return root;

    if (mmr < root.player.mmr) {
        root.left = deleteNode(root.left, mmr);
    } else if (mmr > root.player.mmr) {
        root.right = deleteNode(root.right, mmr);
    } else {
        // Node with only one child or no child
        if (!root.left) {
            return root.right;
        } else if (!root.right) {
            return root.left;
        }

        // Node with two children: Get inorder successor (smallest in the right subtree)
        let temp = minValueNode(root.right);
        root.player = temp.player; // Copy content
        root.right = deleteNode(root.right, temp.player.mmr);
    }
    return root;
}

export function treeSize(root) {
    if (!root) return 0;
    return 1 + treeSize(root.left) + treeSize(root.right);
}
