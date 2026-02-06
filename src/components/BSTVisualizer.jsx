import { useState, useCallback, useRef } from 'react';
import { BST } from '../classes/BST';
import TreeCanvas from './TreeCanvas';
import ControlPanel from './ControlPanel';

/**
 * BSTVisualizer - Main component orchestrating the BST visualization
 */
export default function BSTVisualizer() {
    const bstRef = useRef(new BST());
    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);
    const [highlightedNodes, setHighlightedNodes] = useState([]);
    const [newNodeId, setNewNodeId] = useState(null);
    const [rootId, setRootId] = useState(null);
    const [message, setMessage] = useState('');

    const refreshTree = useCallback(() => {
        const bst = bstRef.current;
        setNodes([...bst.getAllNodes()]);
        setEdges([...bst.getAllEdges()]);
        setRootId(bst.root ? bst.root.id : null);
    }, []);

    const animateTraversal = useCallback(async (path) => {
        for (let i = 0; i < path.length; i++) {
            setHighlightedNodes(path.slice(0, i + 1).map(n => n.id));
            await new Promise(resolve => setTimeout(resolve, 400));
        }
    }, []);

    const handleInsert = useCallback(async (value) => {
        const bst = bstRef.current;
        const { node, path } = bst.insert(value);

        if (node) {
            setMessage(`Inserting ${value}...`);

            // Animate the traversal path
            if (path.length > 0) {
                await animateTraversal(path);
            }

            // Show new node with animation
            setNewNodeId(node.id);
            refreshTree();

            // Clear highlights after a delay
            setTimeout(() => {
                setHighlightedNodes([]);
                setNewNodeId(null);
                setMessage(`Inserted ${value}`);
            }, 600);
        } else {
            setMessage(`Value ${value} already exists`);
            setTimeout(() => setMessage(''), 2000);
        }
    }, [refreshTree, animateTraversal]);

    const handleSearch = useCallback(async (value) => {
        const bst = bstRef.current;
        setMessage(`Searching for ${value}...`);

        const { found, path } = bst.search(value);

        // Animate the search path
        await animateTraversal(path);

        if (found) {
            setMessage(`Found ${value}!`);
        } else {
            setMessage(`${value} not found`);
        }

        // Keep highlight for a moment, then clear
        setTimeout(() => {
            setHighlightedNodes([]);
            setTimeout(() => setMessage(''), 1000);
        }, 1000);
    }, [animateTraversal]);

    const handleRemove = useCallback(async (value) => {
        const bst = bstRef.current;
        const { found, path } = bst.delete(value);

        if (found) {
            setMessage(`Removed ${value}`);
            await animateTraversal(path);
            refreshTree();
            setHighlightedNodes([]);
        } else {
            setMessage(`${value} not found`);
        }

        setTimeout(() => setMessage(''), 2000);
    }, [refreshTree, animateTraversal]);

    const handleClear = useCallback(() => {
        bstRef.current.clear();
        setNodes([]);
        setEdges([]);
        setHighlightedNodes([]);
        setNewNodeId(null);
        setRootId(null);
        setMessage('Tree cleared');
        setTimeout(() => setMessage(''), 2000);
    }, []);

    const handleCreateRandom = useCallback(async (count) => {
        const bst = bstRef.current;
        bst.clear();
        setNodes([]);
        setEdges([]);

        const values = bst.createRandom(count);
        refreshTree();
        setMessage(`Created random tree with ${count} nodes`);
        setTimeout(() => setMessage(''), 3000);
    }, [refreshTree]);

    const handleTraverse = useCallback(async (type) => {
        const bst = bstRef.current;
        let traversalNodes;

        switch (type) {
            case 'inorder':
                traversalNodes = bst.inorder();
                break;
            case 'preorder':
                traversalNodes = bst.preorder();
                break;
            case 'postorder':
                traversalNodes = bst.postorder();
                break;
            default:
                return;
        }

        if (traversalNodes.length === 0) {
            setMessage('Tree is empty');
            setTimeout(() => setMessage(''), 2000);
            return;
        }

        setMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} traversal...`);
        await animateTraversal(traversalNodes);

        const values = traversalNodes.map(n => n.value).join(' → ');
        setMessage(`${type.charAt(0).toUpperCase() + type.slice(1)}: ${values}`);

        setTimeout(() => {
            setHighlightedNodes([]);
        }, 1000);
    }, [animateTraversal]);

    return (
        <div className="bst-visualizer">
            <div className="canvas-container">
                <div className="tree-info">
                    N={nodes.length}, h={nodes.length > 0 ? Math.ceil(Math.log2(nodes.length + 1)) : 0}
                </div>

                <TreeCanvas
                    nodes={nodes}
                    edges={edges}
                    highlightedNodes={highlightedNodes}
                    newNodeId={newNodeId}
                    rootId={rootId}
                />
            </div>

            <ControlPanel
                onInsert={handleInsert}
                onSearch={handleSearch}
                onRemove={handleRemove}
                onClear={handleClear}
                onCreateRandom={handleCreateRandom}
                onTraverse={handleTraverse}
                message={message}
            />
        </div>
    );
}
