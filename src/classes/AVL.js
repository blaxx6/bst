import { TreeNode } from './BST';

/**
 * AVL Tree Node with height tracking
 */
class AVLNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.height = 1;
        this.x = 0;
        this.y = 0;
        this.id = `avl-node-${value}-${Date.now()}`;
        this.balanceFactor = 0;
    }
}

/**
 * AVL Tree - Self-balancing Binary Search Tree
 */
export class AVLTree {
    constructor() {
        this.root = null;
    }

    getHeight(node) {
        return node ? node.height : 0;
    }

    getBalanceFactor(node) {
        return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
    }

    updateHeight(node) {
        if (node) {
            node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
            node.balanceFactor = this.getBalanceFactor(node);
        }
    }

    // Right rotation
    rotateRight(y) {
        const x = y.left;
        const T2 = x.right;

        x.right = y;
        y.left = T2;

        this.updateHeight(y);
        this.updateHeight(x);

        return x;
    }

    // Left rotation
    rotateLeft(x) {
        const y = x.right;
        const T2 = y.left;

        y.left = x;
        x.right = T2;

        this.updateHeight(x);
        this.updateHeight(y);

        return y;
    }

    /**
     * Insert a value with AVL balancing
     */
    insert(value) {
        const path = [];
        let newNode = null;

        const insertRecursive = (node, val) => {
            if (!node) {
                newNode = new AVLNode(val);
                return newNode;
            }

            path.push(node);

            if (val < node.value) {
                node.left = insertRecursive(node.left, val);
            } else if (val > node.value) {
                node.right = insertRecursive(node.right, val);
            } else {
                // Duplicate
                return node;
            }

            this.updateHeight(node);
            const balance = this.getBalanceFactor(node);

            // Left Left Case
            if (balance > 1 && val < node.left.value) {
                return this.rotateRight(node);
            }

            // Right Right Case
            if (balance < -1 && val > node.right.value) {
                return this.rotateLeft(node);
            }

            // Left Right Case
            if (balance > 1 && val > node.left.value) {
                node.left = this.rotateLeft(node.left);
                return this.rotateRight(node);
            }

            // Right Left Case
            if (balance < -1 && val < node.right.value) {
                node.right = this.rotateRight(node.right);
                return this.rotateLeft(node);
            }

            return node;
        };

        this.root = insertRecursive(this.root, value);
        this.calculatePositions();
        return { node: newNode, path };
    }

    /**
     * Search for a value
     */
    search(value) {
        const path = [];
        let current = this.root;

        while (current) {
            path.push(current);
            if (value === current.value) {
                return { found: true, path, node: current };
            } else if (value < current.value) {
                current = current.left;
            } else {
                current = current.right;
            }
        }

        return { found: false, path, node: null };
    }

    findMin(node) {
        while (node.left) {
            node = node.left;
        }
        return node;
    }

    /**
     * Delete a value with AVL balancing
     */
    delete(value) {
        const path = [];
        let found = false;

        const deleteRecursive = (node, val) => {
            if (!node) return null;

            path.push(node);

            if (val < node.value) {
                node.left = deleteRecursive(node.left, val);
            } else if (val > node.value) {
                node.right = deleteRecursive(node.right, val);
            } else {
                found = true;
                if (!node.left) return node.right;
                if (!node.right) return node.left;

                const minNode = this.findMin(node.right);
                node.value = minNode.value;
                node.right = deleteRecursive(node.right, minNode.value);
            }

            this.updateHeight(node);
            const balance = this.getBalanceFactor(node);

            // Rebalance
            if (balance > 1 && this.getBalanceFactor(node.left) >= 0) {
                return this.rotateRight(node);
            }
            if (balance > 1 && this.getBalanceFactor(node.left) < 0) {
                node.left = this.rotateLeft(node.left);
                return this.rotateRight(node);
            }
            if (balance < -1 && this.getBalanceFactor(node.right) <= 0) {
                return this.rotateLeft(node);
            }
            if (balance < -1 && this.getBalanceFactor(node.right) > 0) {
                node.right = this.rotateRight(node.right);
                return this.rotateLeft(node);
            }

            return node;
        };

        this.root = deleteRecursive(this.root, value);
        this.calculatePositions();
        return { found, path };
    }

    calculatePositions(layout = 'compact') {
        const nodeSpacingX = layout === 'spread' ? 80 : 60;
        const nodeSpacingY = layout === 'spread' ? 100 : 80;

        if (layout === 'spread') {
            const getHeight = (node) => {
                if (!node) return 0;
                return 1 + Math.max(getHeight(node.left), getHeight(node.right));
            };

            const height = getHeight(this.root);
            const maxWidth = Math.pow(2, height) * nodeSpacingX;

            const assignPositions = (node, depth, left, right) => {
                if (!node) return;

                const mid = (left + right) / 2;
                node.x = mid;
                node.y = depth * nodeSpacingY + 50;

                assignPositions(node.left, depth + 1, left, mid);
                assignPositions(node.right, depth + 1, mid, right);
            };

            assignPositions(this.root, 0, 0, maxWidth);
        } else {
            const calculateWidth = (node) => {
                if (!node) return 0;
                return calculateWidth(node.left) + 1 + calculateWidth(node.right);
            };

            const assignPositions = (node, depth, leftBound, rightBound) => {
                if (!node) return;

                const leftWidth = calculateWidth(node.left);
                const nodePosition = leftBound + leftWidth;

                node.x = nodePosition * nodeSpacingX;
                node.y = depth * nodeSpacingY + 50;

                assignPositions(node.left, depth + 1, leftBound, nodePosition);
                assignPositions(node.right, depth + 1, nodePosition + 1, rightBound);
            };

            const totalNodes = calculateWidth(this.root);
            assignPositions(this.root, 0, 0, totalNodes);
        }
    }

    getAllNodes() {
        const nodes = [];
        const traverse = (node) => {
            if (!node) return;
            nodes.push(node);
            traverse(node.left);
            traverse(node.right);
        };
        traverse(this.root);
        return nodes;
    }

    getAllEdges() {
        const edges = [];
        const traverse = (node) => {
            if (!node) return;
            if (node.left) {
                edges.push({ from: node, to: node.left, id: `edge-${node.id}-${node.left.id}` });
                traverse(node.left);
            }
            if (node.right) {
                edges.push({ from: node, to: node.right, id: `edge-${node.id}-${node.right.id}` });
                traverse(node.right);
            }
        };
        traverse(this.root);
        return edges;
    }

    inorder() {
        const result = [];
        const traverse = (node) => {
            if (!node) return;
            traverse(node.left);
            result.push(node);
            traverse(node.right);
        };
        traverse(this.root);
        return result;
    }

    preorder() {
        const result = [];
        const traverse = (node) => {
            if (!node) return;
            result.push(node);
            traverse(node.left);
            traverse(node.right);
        };
        traverse(this.root);
        return result;
    }

    postorder() {
        const result = [];
        const traverse = (node) => {
            if (!node) return;
            traverse(node.left);
            traverse(node.right);
            result.push(node);
        };
        traverse(this.root);
        return result;
    }

    clear() {
        this.root = null;
    }

    createRandom(n) {
        this.clear();
        const values = new Set();
        while (values.size < n) {
            values.add(Math.floor(Math.random() * 99) + 1);
        }
        const insertOrder = [];
        values.forEach(v => {
            this.insert(v);
            insertOrder.push(v);
        });
        return insertOrder;
    }

    createRightSkewed() {
        this.clear();
        const values = [10, 20, 30, 40, 50, 60, 70];
        values.forEach(v => this.insert(v));
        return values;
    }

    createLeftSkewed() {
        this.clear();
        const values = [70, 60, 50, 40, 30, 20, 10];
        values.forEach(v => this.insert(v));
        return values;
    }

    createUnbalanced() {
        return this.createRightSkewed();
    }

    createBalanced() {
        this.clear();
        const values = [50, 25, 75, 12, 37, 62, 87];
        values.forEach(v => this.insert(v));
        return values;
    }

    createPerfectlyBalanced() {
        this.clear();
        const values = [50, 25, 75, 12, 37, 62, 87, 6, 18, 31, 43, 56, 68, 81, 93];
        values.forEach(v => this.insert(v));
        return values;
    }

    createMiniAVL() {
        this.clear();
        const values = [15, 6, 23, 4, 7, 50, 71];
        values.forEach(v => this.insert(v));
        return values;
    }

    successor(value) {
        const path = [];
        let successor = null;
        let current = this.root;

        while (current) {
            path.push(current);
            if (value < current.value) {
                successor = current;
                current = current.left;
            } else if (value > current.value) {
                current = current.right;
            } else {
                if (current.right) {
                    let succ = current.right;
                    path.push(succ);
                    while (succ.left) {
                        succ = succ.left;
                        path.push(succ);
                    }
                    successor = succ;
                }
                break;
            }
        }
        return { found: successor !== null, path, node: successor };
    }

    predecessor(value) {
        const path = [];
        let predecessor = null;
        let current = this.root;

        while (current) {
            path.push(current);
            if (value > current.value) {
                predecessor = current;
                current = current.right;
            } else if (value < current.value) {
                current = current.left;
            } else {
                if (current.left) {
                    let pred = current.left;
                    path.push(pred);
                    while (pred.right) {
                        pred = pred.right;
                        path.push(pred);
                    }
                    predecessor = pred;
                }
                break;
            }
        }
        return { found: predecessor !== null, path, node: predecessor };
    }

    select(k) {
        const inorderNodes = this.inorder();
        const path = [];

        if (k < 1 || k > inorderNodes.length) {
            return { found: false, path: inorderNodes.slice(0, Math.min(k, inorderNodes.length)), node: null, k };
        }

        for (let i = 0; i < k; i++) {
            path.push(inorderNodes[i]);
        }

        return { found: true, path, node: inorderNodes[k - 1], k };
    }
}
