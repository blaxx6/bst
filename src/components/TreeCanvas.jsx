import TreeNode from './TreeNode';
import TreeEdge from './TreeEdge';

/**
 * TreeCanvas - SVG canvas for rendering the BST
 */
export default function TreeCanvas({ nodes, edges, highlightedNodes, newNodeId, rootId }) {
    // Calculate viewBox based on nodes
    const padding = 60;

    let minX = 0, maxX = 600, minY = 0, maxY = 400;

    if (nodes.length > 0) {
        minX = Math.min(...nodes.map(n => n.x)) - padding;
        maxX = Math.max(...nodes.map(n => n.x)) + padding;
        minY = Math.min(...nodes.map(n => n.y)) - padding;
        maxY = Math.max(...nodes.map(n => n.y)) + padding;
    }

    const width = Math.max(maxX - minX, 600);
    const height = Math.max(maxY - minY, 400);

    return (
        <svg
            width="100%"
            height="100%"
            viewBox={`${minX} ${minY} ${width} ${height}`}
            preserveAspectRatio="xMidYMid meet"
            style={{ minHeight: '100%' }}
        >
            {/* Render edges first (behind nodes) */}
            {edges.map((edge) => (
                <TreeEdge
                    key={edge.id}
                    from={edge.from}
                    to={edge.to}
                    isHighlighted={
                        highlightedNodes.includes(edge.from.id) &&
                        highlightedNodes.includes(edge.to.id)
                    }
                    isNew={edge.to.id === newNodeId}
                    delay={edge.to.id === newNodeId ? 0.1 : 0}
                />
            ))}

            {/* Render nodes */}
            {nodes.map((node) => (
                <TreeNode
                    key={node.id}
                    node={node}
                    isHighlighted={highlightedNodes.includes(node.id)}
                    isNew={node.id === newNodeId}
                    isRoot={node.id === rootId}
                    delay={node.id === newNodeId ? 0.15 : 0}
                />
            ))}
        </svg>
    );
}
