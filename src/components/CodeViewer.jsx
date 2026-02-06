import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * CodeViewer - Bottom-right panel showing pseudocode for current operation
 */
export default function CodeViewer({ operation, currentStep, message }) {
    const [isExpanded, setIsExpanded] = useState(true);

    // Pseudocode for different operations
    const pseudocodes = {
        insert: {
            title: 'Insert Operation',
            lines: [
                'if root is null',
                '  root = new Node(v)',
                '  return',
                'current = root',
                'while true',
                '  if v < current.value',
                '    if current.left is null',
                '      current.left = new Node(v)',
                '      return',
                '    current = current.left',
                '  else if v > current.value',
                '    if current.right is null',
                '      current.right = new Node(v)',
                '      return',
                '    current = current.right',
            ]
        },
        search: {
            title: 'Search Operation',
            lines: [
                'current = root',
                'while current is not null',
                '  if v == current.value',
                '    return found',
                '  else if v < current.value',
                '    current = current.left',
                '  else',
                '    current = current.right',
                'return not found',
            ]
        },
        remove: {
            title: 'Remove Operation',
            lines: [
                'find node with value v',
                'if node not found',
                '  return',
                'if node has no children',
                '  remove node',
                'else if node has one child',
                '  replace node with child',
                'else',
                '  find successor (min of right)',
                '  replace value with successor',
                '  remove successor node',
            ]
        },
        inorder: {
            title: 'Inorder Traversal',
            lines: [
                'if this is null',
                '  return',
                'Inorder(left)',
                'visit this',
                'Inorder(right)',
            ]
        },
        preorder: {
            title: 'Preorder Traversal',
            lines: [
                'if this is null',
                '  return',
                'visit this',
                'Preorder(left)',
                'Preorder(right)',
            ]
        },
        postorder: {
            title: 'Postorder Traversal',
            lines: [
                'if this is null',
                '  return',
                'Postorder(left)',
                'Postorder(right)',
                'visit this',
            ]
        },
    };

    const currentCode = operation ? pseudocodes[operation] : null;

    return (
        <>
            {/* Toggle Button */}
            <motion.button
                className="code-toggle"
                onClick={() => setIsExpanded(!isExpanded)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ right: isExpanded ? '310px' : '8px' }}
            >
                <span className="toggle-icon">{isExpanded ? '›' : '‹'}</span>
            </motion.button>

            {/* Code Panel */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        className="code-viewer"
                        initial={{ x: 350, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 350, opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        {/* Title */}
                        <div className="code-title">
                            {currentCode ? currentCode.title : 'BST Operations'}
                        </div>

                        {/* Status Message */}
                        {message && (
                            <div className="code-message">
                                {message}
                            </div>
                        )}

                        {/* Code Lines */}
                        <div className="code-lines">
                            {currentCode ? (
                                currentCode.lines.map((line, index) => (
                                    <div
                                        key={index}
                                        className={`code-line ${currentStep === index ? 'active' : ''}`}
                                    >
                                        {line}
                                    </div>
                                ))
                            ) : (
                                <div className="code-placeholder">
                                    Select an operation to see pseudocode
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
