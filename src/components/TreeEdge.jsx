import { motion } from 'framer-motion';

/**
 * TreeEdge component - renders an edge between two nodes
 * Orange theme matching VisualGo
 */
export default function TreeEdge({ from, to, isHighlighted, isNew, delay = 0 }) {
    // Calculate line endpoints (from center of parent to center of child)
    const x1 = from.x;
    const y1 = from.y;
    const x2 = to.x;
    const y2 = to.y;

    return (
        <motion.line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={isHighlighted ? '#ffcc00' : '#ff6600'}
            strokeWidth={isHighlighted ? 3 : 2}
            initial={isNew ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
            animate={{
                pathLength: 1,
                opacity: 1,
                stroke: isHighlighted ? '#ffcc00' : '#ff6600',
                strokeWidth: isHighlighted ? 3 : 2,
            }}
            transition={{
                duration: 0.3,
                delay,
                stroke: { duration: 0.2 },
                strokeWidth: { duration: 0.2 },
            }}
        />
    );
}
