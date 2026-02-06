import TreeNode from './TreeNode';
import TreeEdge from './TreeEdge';

/**
 * TreeCanvas - SVG canvas for rendering the BST
 */
export default function TreeCanvas({ nodes, edges, highlightedNodes, newNodeId, rootId, currentNodeId }) {
    // Calculate viewBox based on nodes
    const padding = 60;

    let minX = 0, maxX = 600, minY = 0, maxY = 400;

    if (nodes.length > 0) {
        minX = Math.min(...nodes.map(n => n.x)) - padding;
        maxX = Math.max(...nodes.map(n => n.x)) + padding;
        minY = Math.min(...nodes.map(n => n.y)) - padding;
        // Add extra padding at bottom to ensure leaves and shadows are fully visible
        maxY = Math.max(...nodes.map(n => n.y)) + padding + 40;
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
            {edges.map((edge) => {
                const isHighlighted =
                    highlightedNodes.includes(edge.from.id) &&
                    highlightedNodes.includes(edge.to.id);

                // Current edge is the one leading TO the current node
                const isCurrent = edge.to.id === currentNodeId;

                return (
                    <TreeEdge
                        key={edge.id}
                        from={edge.from}
                        to={edge.to}
                        isHighlighted={isHighlighted}
                        isCurrent={isCurrent}
                        isNew={edge.to.id === newNodeId}
                        delay={edge.to.id === newNodeId ? 0.1 : 0}
                    />
                );
            })}

            {/* Render nodes */}
            {nodes.map((node) => (
                <TreeNode
                    key={node.id}
                    node={node}
                    isHighlighted={highlightedNodes.includes(node.id)}
                    isNew={node.id === newNodeId}
                    isRoot={node.id === rootId}
                    hasPointer={node.id === currentNodeId}
                    delay={node.id === newNodeId ? 0.15 : 0}
                />
            ))}
        </svg>
    );
}
