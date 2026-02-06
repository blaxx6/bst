import { motion } from 'framer-motion';

/**
 * Navbar - Simple top navigation bar with tree type tabs only
 */
export default function Navbar({ treeType, onTreeTypeChange }) {
    return (
        <nav className="navbar">
            <div className="navbar-tabs">
                <motion.button
                    className={`nav-tab ${treeType === 'bst' ? 'active' : ''}`}
                    onClick={() => onTreeTypeChange('bst')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    BINARY SEARCH TREE
                </motion.button>

                <motion.button
                    className={`nav-tab ${treeType === 'avl' ? 'active' : ''}`}
                    onClick={() => onTreeTypeChange('avl')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    AVL TREE
                </motion.button>
            </div>
        </nav>
    );
}
