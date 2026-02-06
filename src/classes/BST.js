/**
 * TreeNode class for BST
 */
export class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.x = 0;
        this.y = 0;
        this.id = `node-${value}-${Date.now()}`;
    }
}

/**
 * Binary Search Tree with position calculation
 */
export class BST {
    constructor() {
        this.root = null;
    }

    /**
     * Insert a value into the BST
     * Returns the path taken during insertion for animation
     */
    insert(value) {
        const path = [];
        const newNode = new TreeNode(value);

        if (!this.root) {
            this.root = newNode;
            this.calculatePositions();
            return { node: newNode, path: [] };
        }

        let current = this.root;
        while (true) {
            path.push(current);

            if (value < current.value) {
                if (!current.left) {
                    current.left = newNode;
                    break;
                }
                current = current.left;
            } else if (value > current.value) {
                if (!current.right) {
                    current.right = newNode;
                    break;
                }
                current = current.right;
            } else {
                // Duplicate value - don't insert
                return { node: null, path };
            }
        }

        this.calculatePositions();
        return { node: newNode, path };
    }

    /**
     * Search for a value in the BST
     * Returns the path taken and whether value was found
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

    /**
     * Find minimum value node in a subtree
     */
    findMin(node) {
        while (node.left) {
            node = node.left;
        }
        return node;
    }

    /**
     * Delete a value from the BST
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
                // Node with one child or no child
                if (!node.left) return node.right;
                if (!node.right) return node.left;

                // Node with two children
                const minNode = this.findMin(node.right);
                node.value = minNode.value;
                node.right = deleteRecursive(node.right, minNode.value);
            }
            return node;
        };

        this.root = deleteRecursive(this.root, value);
        this.calculatePositions();
        return { found, path };
    }

    /**
     * Calculate x, y positions for all nodes for SVG rendering
     * @param {string} layout - 'compact' or 'spread'
     */
    calculatePositions(layout = 'compact') {
        const nodeSpacingX = layout === 'spread' ? 80 : 60;
        const nodeSpacingY = layout === 'spread' ? 100 : 80;

        if (layout === 'spread') {
            // Spread layout - uses level-based positioning with more space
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

                const quarter = (right - left) / 4;
                assignPositions(node.left, depth + 1, left, mid);
                assignPositions(node.right, depth + 1, mid, right);
            };

            assignPositions(this.root, 0, 0, maxWidth);
        } else {
            // Compact layout - uses subtree width calculation
            const calculateWidth = (node) => {
                if (!node) return 0;
                const leftWidth = calculateWidth(node.left);
                const rightWidth = calculateWidth(node.right);
                return leftWidth + 1 + rightWidth;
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

    /**
     * Get all nodes as flat array for rendering
     */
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

    /**
     * Get all edges for rendering
     */
    getAllEdges() {
        const edges = [];

        const traverse = (node) => {
            if (!node) return;

            if (node.left) {
                edges.push({
                    from: node,
                    to: node.left,
                    id: `edge-${node.id}-${node.left.id}`
                });
                traverse(node.left);
            }

            if (node.right) {
                edges.push({
                    from: node,
                    to: node.right,
                    id: `edge-${node.id}-${node.right.id}`
                });
                traverse(node.right);
            }
        };

        traverse(this.root);
        return edges;
    }

    /**
     * Inorder traversal
     */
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

    /**
     * Preorder traversal
     */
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

    /**
     * Postorder traversal
     */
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

    /**
     * Clear the tree
     */
    clear() {
        this.root = null;
    }

    /**
     * Create a random BST with n nodes
     */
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

    /**
     * Create a right-skewed tree
     */
    createRightSkewed() {
        this.clear();
        const values = [10, 20, 30, 40, 50, 60, 70];
        values.forEach(v => this.insert(v));
        return values;
    }

    /**
     * Create a left-skewed tree
     */
    createLeftSkewed() {
        this.clear();
        const values = [70, 60, 50, 40, 30, 20, 10];
        values.forEach(v => this.insert(v));
        return values;
    }

    /**
     * Create an unbalanced (skewed) tree - alias for right skewed
     */
    createUnbalanced() {
        return this.createRightSkewed();
    }

    /**
     * Create a balanced BST
     */
    createBalanced() {
        this.clear();
        // Insert in order that creates a balanced tree
        const values = [50, 25, 75, 12, 37, 62, 87];
        values.forEach(v => this.insert(v));
        return values;
    }

    /**
     * Create a perfectly balanced BST
     */
    createPerfectlyBalanced() {
        this.clear();
        // Insert in order that creates a perfect binary tree
        const values = [50, 25, 75, 12, 37, 62, 87, 6, 18, 31, 43, 56, 68, 81, 93];
        values.forEach(v => this.insert(v));
        return values;
    }

    /**
     * Create a mini AVL tree example
     */
    createMiniAVL() {
        this.clear();
        // Small AVL-style balanced tree
        const values = [15, 6, 23, 4, 7, 50, 71];
        values.forEach(v => this.insert(v));
        return values;
    }

    /**
     * Find successor (next larger value) of a given value
     * Returns path taken and the successor node
     */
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
                // Found the node, successor is min of right subtree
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

    /**
     * Find predecessor (next smaller value) of a given value
     * Returns path taken and the predecessor node
     */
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
                // Found the node, predecessor is max of left subtree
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

    /**
     * Select the k-th smallest element (1-indexed)
     * Returns path taken and the k-th node
     */
    select(k) {
        const inorderNodes = this.inorder();
        const path = [];

        if (k < 1 || k > inorderNodes.length) {
            return { found: false, path: inorderNodes.slice(0, Math.min(k, inorderNodes.length)), node: null, k };
        }

        // Build path to show traversal to k-th element
        for (let i = 0; i < k; i++) {
            path.push(inorderNodes[i]);
        }

        return { found: true, path, node: inorderNodes[k - 1], k };
    }

    /**
     * Get rank of a value (how many elements are smaller)
     */
    rank(value) {
        const inorderNodes = this.inorder();
        const path = [];
        let rank = 0;

        for (const node of inorderNodes) {
            path.push(node);
            if (node.value < value) {
                rank++;
            } else if (node.value === value) {
                break;
            }
        }

        return { rank: rank + 1, path };
    }
}
