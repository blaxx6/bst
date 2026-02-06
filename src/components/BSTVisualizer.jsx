import { useState, useCallback, useRef, useEffect } from 'react';
import { BST } from '../classes/BST';
import { AVLTree } from '../classes/AVL';
import TreeCanvas from './TreeCanvas';
import ControlPanel from './ControlPanel';
import CodeViewer from './CodeViewer';
import TraversalResult from './TraversalResult';
import PlaybackControls from './PlaybackControls';

/**
 * BSTVisualizer - Main component orchestrating the BST/AVL visualization
 */
export default function BSTVisualizer({ treeType = 'bst' }) {
    const bstRef = useRef(treeType === 'avl' ? new AVLTree() : new BST());
    const [nodes, setNodes] = useState([]);
    const [currentTreeType, setCurrentTreeType] = useState(treeType);
    const [edges, setEdges] = useState([]);
    const [highlightedNodes, setHighlightedNodes] = useState([]);
    const [newNodeId, setNewNodeId] = useState(null);
    const [rootId, setRootId] = useState(null);
    const [currentNodeId, setCurrentNodeId] = useState(null);
    const [message, setMessage] = useState('');
    const [operation, setOperation] = useState(null);
    const [codeStep, setCodeStep] = useState(-1);
    const [traversalPath, setTraversalPath] = useState([]);
    const [traversalType, setTraversalType] = useState(null);
    const [layoutMode, setLayoutMode] = useState('compact');

    // Playback control state
    const [speed, setSpeed] = useState(1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [animationSteps, setAnimationSteps] = useState([]);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const animationRef = useRef(null);
    const isPausedRef = useRef(false);

    const getDelay = useCallback(() => {
        return Math.round(400 / speed);
    }, [speed]);

    const refreshTree = useCallback(() => {
        const bst = bstRef.current;
        setNodes([...bst.getAllNodes()]);
        setEdges([...bst.getAllEdges()]);
        setRootId(bst.root ? bst.root.id : null);
    }, []);

    // Handle tree type change - preserve values and rebuild in new tree type
    useEffect(() => {
        if (treeType !== currentTreeType) {
            // Get current tree values (inorder to preserve them)
            const currentTree = bstRef.current;
            const currentValues = currentTree.getAllNodes().map(n => n.value);

            // Create new tree of the selected type
            bstRef.current = treeType === 'avl' ? new AVLTree() : new BST();
            setCurrentTreeType(treeType);

            // Re-insert all values into the new tree
            if (currentValues.length > 0) {
                currentValues.forEach(val => {
                    bstRef.current.insert(val);
                });

                // Update display
                setNodes([...bstRef.current.getAllNodes()]);
                setEdges([...bstRef.current.getAllEdges()]);
                setRootId(bstRef.current.root ? bstRef.current.root.id : null);
                setMessage(`Converted to ${treeType === 'avl' ? 'AVL Tree' : 'BST'} (${currentValues.length} nodes)`);
            } else {
                setNodes([]);
                setEdges([]);
                setRootId(null);
                setMessage(`Switched to ${treeType === 'avl' ? 'AVL Tree' : 'Binary Search Tree'}`);
            }

            // Reset animation state
            setHighlightedNodes([]);
            setNewNodeId(null);
            setCurrentNodeId(null);
            setOperation(null);
            setCodeStep(-1);
            setTraversalPath([]);
            setTraversalType(null);
            setAnimationSteps([]);
            setProgress(0);

            setTimeout(() => setMessage(''), 2000);
        }
    }, [treeType, currentTreeType]);

    const animateTraversal = useCallback(async (path, stepOffset = 0) => {
        setAnimationSteps(path);
        setIsPlaying(true);
        isPausedRef.current = false;

        for (let i = 0; i < path.length; i++) {
            // Check if paused
            while (isPausedRef.current) {
                await new Promise(resolve => setTimeout(resolve, 100));
            }

            setCurrentStepIndex(i);
            setHighlightedNodes(path.slice(0, i + 1).map(n => n.id));
            setCurrentNodeId(path[i].id);
            setTraversalPath(path.slice(0, i + 1));
            setCodeStep(stepOffset + (i % 3));
            setProgress(((i + 1) / path.length) * 100);

            await new Promise(resolve => {
                animationRef.current = setTimeout(resolve, getDelay());
            });
        }

        setIsPlaying(false);
    }, [getDelay]);

    const handlePlayPause = useCallback(() => {
        isPausedRef.current = !isPausedRef.current;
        setIsPlaying(!isPausedRef.current);
    }, []);

    const handleStepForward = useCallback(() => {
        if (currentStepIndex < animationSteps.length - 1) {
            const nextIndex = currentStepIndex + 1;
            setCurrentStepIndex(nextIndex);
            setHighlightedNodes(animationSteps.slice(0, nextIndex + 1).map(n => n.id));
            setCurrentNodeId(animationSteps[nextIndex].id);
            setTraversalPath(animationSteps.slice(0, nextIndex + 1));
            setProgress(((nextIndex + 1) / animationSteps.length) * 100);
        }
    }, [currentStepIndex, animationSteps]);

    const handleStepBack = useCallback(() => {
        if (currentStepIndex > 0) {
            const prevIndex = currentStepIndex - 1;
            setCurrentStepIndex(prevIndex);
            setHighlightedNodes(animationSteps.slice(0, prevIndex + 1).map(n => n.id));
            setCurrentNodeId(animationSteps[prevIndex].id);
            setTraversalPath(animationSteps.slice(0, prevIndex + 1));
            setProgress(((prevIndex + 1) / animationSteps.length) * 100);
        }
    }, [currentStepIndex, animationSteps]);

    const handleSkipToStart = useCallback(() => {
        if (animationSteps.length > 0) {
            setCurrentStepIndex(0);
            setHighlightedNodes([animationSteps[0].id]);
            setCurrentNodeId(animationSteps[0].id);
            setTraversalPath([animationSteps[0]]);
            setProgress((1 / animationSteps.length) * 100);
        }
    }, [animationSteps]);

    const handleSkipToEnd = useCallback(() => {
        if (animationSteps.length > 0) {
            const lastIndex = animationSteps.length - 1;
            setCurrentStepIndex(lastIndex);
            setHighlightedNodes(animationSteps.map(n => n.id));
            setCurrentNodeId(animationSteps[lastIndex].id);
            setTraversalPath(animationSteps);
            setProgress(100);
            isPausedRef.current = true;
            setIsPlaying(false);
        }
    }, [animationSteps]);

    const handleInsert = useCallback(async (value) => {
        const bst = bstRef.current;
        setOperation('insert');
        setTraversalType('insert');
        setCodeStep(0);
        setTraversalPath([]);
        setProgress(0);
        const { node, path } = bst.insert(value);

        if (node) {
            setMessage(`Inserting ${value} into BST...`);

            if (path.length > 0) {
                await animateTraversal(path, 4);
            }

            setNewNodeId(node.id);
            refreshTree();
            setCurrentNodeId(node.id);

            setTimeout(() => {
                setHighlightedNodes([]);
                setNewNodeId(null);
                setCurrentNodeId(null);
                setMessage(`Successfully inserted ${value}`);
                setCodeStep(-1);
            }, 600);
        } else {
            setMessage(`Value ${value} already exists in tree`);
            setTimeout(() => {
                setMessage('');
                setOperation(null);
                setTraversalPath([]);
            }, 2000);
        }
    }, [refreshTree, animateTraversal]);

    const handleSearch = useCallback(async (value) => {
        const bst = bstRef.current;
        setOperation('search');
        setTraversalType('search');
        setCodeStep(0);
        setTraversalPath([]);
        setProgress(0);
        setMessage(`Searching for ${value}...`);

        const { found, path } = bst.search(value);
        await animateTraversal(path, 1);

        if (found) {
            setMessage(`Found ${value}!`);
            setCodeStep(2);
        } else {
            setMessage(`${value} not found in tree`);
            setCodeStep(8);
        }

        setTimeout(() => {
            setHighlightedNodes([]);
            setCurrentNodeId(null);
            setTimeout(() => {
                setMessage('');
                setCodeStep(-1);
            }, 1000);
        }, 1000);
    }, [animateTraversal]);

    const handleRemove = useCallback(async (value) => {
        const bst = bstRef.current;
        setOperation('remove');
        setTraversalType('remove');
        setCodeStep(0);
        setTraversalPath([]);
        setProgress(0);
        const { found, path } = bst.delete(value);

        if (found) {
            setMessage(`Removing ${value} from tree...`);
            await animateTraversal(path);
            refreshTree();
            setHighlightedNodes([]);
            setCurrentNodeId(null);
            setMessage(`Successfully removed ${value}`);
        } else {
            setMessage(`${value} not found in tree`);
        }

        setTimeout(() => {
            setMessage('');
            setCodeStep(-1);
        }, 2000);
    }, [refreshTree, animateTraversal]);

    const handleClear = useCallback(() => {
        bstRef.current.clear();
        setNodes([]);
        setEdges([]);
        setHighlightedNodes([]);
        setNewNodeId(null);
        setRootId(null);
        setCurrentNodeId(null);
        setOperation(null);
        setCodeStep(-1);
        setTraversalPath([]);
        setTraversalType(null);
        setAnimationSteps([]);
        setProgress(0);
        setMessage('Tree cleared');
        setTimeout(() => setMessage(''), 2000);
    }, []);

    const handleCreateRandom = useCallback(async (count) => {
        const bst = bstRef.current;
        bst.clear();
        setNodes([]);
        setEdges([]);
        setOperation(null);
        setCodeStep(-1);
        setTraversalPath([]);
        setTraversalType(null);
        setAnimationSteps([]);
        setProgress(0);

        bst.createRandom(count);
        refreshTree();
        setMessage(`Created random BST with ${count} nodes`);
        setTimeout(() => setMessage(''), 3000);
    }, [refreshTree]);

    const handleCreateExample = useCallback((exampleType) => {
        const bst = bstRef.current;
        setOperation(null);
        setCodeStep(-1);
        setTraversalPath([]);
        setTraversalType(null);
        setAnimationSteps([]);
        setProgress(0);
        setHighlightedNodes([]);
        setCurrentNodeId(null);

        let values;
        let exampleName;

        switch (exampleType) {
            case 'skewedLeft':
                values = bst.createLeftSkewed();
                exampleName = 'Left-Skewed';
                break;
            case 'skewedRight':
                values = bst.createRightSkewed();
                exampleName = 'Right-Skewed';
                break;
            case 'balanced':
                values = bst.createBalanced();
                exampleName = 'Balanced';
                break;
            case 'perfectlyBalanced':
                values = bst.createPerfectlyBalanced();
                exampleName = 'Perfectly Balanced';
                break;
            case 'miniAVL':
                values = bst.createMiniAVL();
                exampleName = 'Mini AVL';
                break;
            default:
                return;
        }

        refreshTree();
        setMessage(`Created ${exampleName} tree (${values.length} nodes)`);
        setTimeout(() => setMessage(''), 3000);
    }, [refreshTree]);

    const handleTraverse = useCallback(async (type) => {
        const bst = bstRef.current;
        let traversalNodes;

        setOperation(type);
        setTraversalType(type);
        setCodeStep(0);
        setTraversalPath([]);
        setProgress(0);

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
            setTimeout(() => {
                setMessage('');
                setOperation(null);
            }, 2000);
            return;
        }

        setMessage(`Performing ${type} traversal...`);

        await animateTraversal(traversalNodes, type === 'preorder' ? 2 : type === 'inorder' ? 3 : 4);

        setMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} complete`);

        setTimeout(() => {
            setHighlightedNodes([]);
            setCurrentNodeId(null);
            setCodeStep(-1);
        }, 1500);
    }, [animateTraversal]);

    const handleSuccessor = useCallback(async (value) => {
        const bst = bstRef.current;
        setOperation('successor');
        setTraversalType('successor');
        setCodeStep(0);
        setTraversalPath([]);
        setProgress(0);
        setMessage(`Finding successor of ${value}...`);

        const { found, path, node } = bst.successor(value);
        await animateTraversal(path);

        if (found && node) {
            setMessage(`Successor of ${value} is ${node.value}`);
        } else {
            setMessage(`No successor found for ${value}`);
        }

        setTimeout(() => {
            setHighlightedNodes([]);
            setCurrentNodeId(null);
            setCodeStep(-1);
        }, 2000);
    }, [animateTraversal]);

    const handlePredecessor = useCallback(async (value) => {
        const bst = bstRef.current;
        setOperation('predecessor');
        setTraversalType('predecessor');
        setCodeStep(0);
        setTraversalPath([]);
        setProgress(0);
        setMessage(`Finding predecessor of ${value}...`);

        const { found, path, node } = bst.predecessor(value);
        await animateTraversal(path);

        if (found && node) {
            setMessage(`Predecessor of ${value} is ${node.value}`);
        } else {
            setMessage(`No predecessor found for ${value}`);
        }

        setTimeout(() => {
            setHighlightedNodes([]);
            setCurrentNodeId(null);
            setCodeStep(-1);
        }, 2000);
    }, [animateTraversal]);

    const handleSelect = useCallback(async (k) => {
        const bst = bstRef.current;
        setOperation('select');
        setTraversalType('select');
        setCodeStep(0);
        setTraversalPath([]);
        setProgress(0);
        setMessage(`Finding ${k}-th smallest element...`);

        const { found, path, node } = bst.select(k);
        await animateTraversal(path);

        if (found && node) {
            setMessage(`${k}-th smallest element is ${node.value}`);
        } else {
            setMessage(`Cannot find ${k}-th element (tree has ${bst.getAllNodes().length} nodes)`);
        }

        setTimeout(() => {
            setHighlightedNodes([]);
            setCurrentNodeId(null);
            setCodeStep(-1);
        }, 2000);
    }, [animateTraversal]);

    const handleToggleLayout = useCallback(() => {
        const newLayout = layoutMode === 'compact' ? 'spread' : 'compact';
        setLayoutMode(newLayout);

        // Recalculate positions with new layout
        const bst = bstRef.current;
        bst.calculatePositions(newLayout);
        refreshTree();

        setMessage(`Layout: ${newLayout === 'spread' ? 'Spread' : 'Compact'}`);
        setTimeout(() => setMessage(''), 1500);
    }, [layoutMode, refreshTree]);

    return (
        <div className="bst-visualizer">
            <div className="canvas-container">
                <div className="tree-info">
                    {treeType === 'avl' ? 'AVL Tree' : 'BST'} | N={nodes.length}, h={nodes.length > 0 ? Math.ceil(Math.log2(nodes.length + 1)) : 0}
                </div>

                <TreeCanvas
                    nodes={nodes}
                    edges={edges}
                    highlightedNodes={highlightedNodes}
                    newNodeId={newNodeId}
                    rootId={rootId}
                    currentNodeId={currentNodeId}
                />
            </div>

            <ControlPanel
                onInsert={handleInsert}
                onSearch={handleSearch}
                onRemove={handleRemove}
                onClear={handleClear}
                onCreateRandom={handleCreateRandom}
                onCreateExample={handleCreateExample}
                onTraverse={handleTraverse}
                onSuccessor={handleSuccessor}
                onPredecessor={handlePredecessor}
                onSelect={handleSelect}
                onToggleLayout={handleToggleLayout}
                layoutMode={layoutMode}
                message={message}
            />

            <TraversalResult
                traversalPath={traversalPath}
                traversalType={traversalType}
            />

            <CodeViewer
                operation={operation}
                currentStep={codeStep}
                message={message}
            />

            <PlaybackControls
                speed={speed}
                onSpeedChange={setSpeed}
                isPlaying={isPlaying}
                onPlayPause={handlePlayPause}
                onStepBack={handleStepBack}
                onStepForward={handleStepForward}
                onSkipToStart={handleSkipToStart}
                onSkipToEnd={handleSkipToEnd}
                progress={progress}
                canControl={animationSteps.length > 0}
            />
        </div>
    );
}

