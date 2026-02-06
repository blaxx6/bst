import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * TraversalResult - Compact text display of traversal sequence
 */
export default function TraversalResult({ traversalPath, traversalType }) {
    const [isExpanded, setIsExpanded] = useState(true);

    if (!traversalPath || traversalPath.length === 0) {
        return null;
    }

    const typeLabels = {
        inorder: 'Inorder',
        preorder: 'Preorder',
        postorder: 'Postorder',
        insert: 'Insert Path',
        search: 'Search Path',
        remove: 'Remove Path',
    };

    const values = traversalPath.map(n => n.value).join(' → ');

    return (
        <>
            {/* Toggle Button */}
            <motion.button
                className="traversal-toggle"
                onClick={() => setIsExpanded(!isExpanded)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ right: isExpanded ? '310px' : '8px' }}
            >
                <span className="toggle-icon">{isExpanded ? '›' : '‹'}</span>
            </motion.button>

            {/* Compact Result Panel */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        className="traversal-result"
                        initial={{ x: 350, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 350, opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        <span className="traversal-label">{typeLabels[traversalType] || 'Path'}:</span>
                        <span className="traversal-values">{values}</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
