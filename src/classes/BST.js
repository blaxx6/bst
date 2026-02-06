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
   * Uses a modified inorder traversal approach
   */
  calculatePositions() {
    const nodeSpacingX = 60;
    const nodeSpacingY = 80;
    let index = 0;

    const calculateWidth = (node) => {
      if (!node) return 0;
      const leftWidth = calculateWidth(node.left);
      const rightWidth = calculateWidth(node.right);
      return leftWidth + 1 + rightWidth;
    };

    const assignPositions = (node, depth, leftBound, rightBound) => {
      if (!node) return;

      const leftWidth = calculateWidth(node.left);
      const totalWidth = rightBound - leftBound;
      const nodePosition = leftBound + leftWidth;

      node.x = nodePosition * nodeSpacingX;
      node.y = depth * nodeSpacingY + 50;

      assignPositions(node.left, depth + 1, leftBound, nodePosition);
      assignPositions(node.right, depth + 1, nodePosition + 1, rightBound);
    };

    const totalNodes = calculateWidth(this.root);
    assignPositions(this.root, 0, 0, totalNodes);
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
}
