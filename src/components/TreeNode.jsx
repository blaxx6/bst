import { motion } from 'framer-motion';

const NODE_RADIUS = 20;

/**
 * TreeNode component - renders a single BST node with animations
 * Using orange theme like VisualGo, with pointer marker support
 */
export default function TreeNode({ node, isHighlighted, isNew, isRoot, hasPointer, delay = 0 }) {
    return (
        <motion.g
            initial={isNew ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
            animate={{
                scale: 1,
                opacity: 1,
            }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
                delay
            }}
        >
            {/* Pointer marker (small triangle pointing to node) */}
            {hasPointer && (
                <motion.polygon
                    points={`${node.x - 8},${node.y + NODE_RADIUS + 18} ${node.x + 8},${node.y + NODE_RADIUS + 18} ${node.x},${node.y + NODE_RADIUS + 5}`}
                    fill="#ff3333"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                />
            )}

            {/* Node circle */}
            <motion.circle
                cx={node.x}
                cy={node.y}
                r={NODE_RADIUS}
                fill={isHighlighted ? '#ffcc00' : '#ff6600'}
                stroke={isHighlighted ? '#ffdd44' : '#cc5500'}
                strokeWidth={2}
                animate={{
                    fill: isHighlighted ? '#ffcc00' : '#ff6600',
                    stroke: isHighlighted ? '#ffdd44' : '#cc5500',
                    scale: isHighlighted ? 1.15 : 1,
                }}
                transition={{ duration: 0.2 }}
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />

            {/* Node value text */}
            <motion.text
                x={node.x}
                y={node.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#ffffff"
                fontSize="13"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
            >
                {node.value}
            </motion.text>

            {/* Root label */}
            {isRoot && (
                <motion.text
                    x={node.x + 28}
                    y={node.y + 5}
                    fill="#ff6600"
                    fontSize="11"
                    fontWeight="500"
                    fontFamily="Inter, system-ui, sans-serif"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    root
                </motion.text>
            )}
        </motion.g>
    );
}
