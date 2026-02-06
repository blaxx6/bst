import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ControlPanel - Collapsible bottom-left panel with BST operations
 */
export default function ControlPanel({
    onInsert,
    onSearch,
    onRemove,
    onClear,
    onCreateRandom,
    onTraverse,
    message
}) {
    const [inputValue, setInputValue] = useState('');
    const [nodeCount, setNodeCount] = useState(12);
    const [isExpanded, setIsExpanded] = useState(true);
    const [activeMenu, setActiveMenu] = useState(null);

    const handleInsert = () => {
        const val = parseInt(inputValue);
        if (!isNaN(val) && val >= 0 && val <= 999) {
            onInsert(val);
            setInputValue('');
        }
    };

    const handleSearch = () => {
        const val = parseInt(inputValue);
        if (!isNaN(val)) {
            onSearch(val);
        }
    };

    const handleRemove = () => {
        const val = parseInt(inputValue);
        if (!isNaN(val)) {
            onRemove(val);
            setInputValue('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            if (activeMenu === 'insert') handleInsert();
            else if (activeMenu === 'search') handleSearch();
            else if (activeMenu === 'remove') handleRemove();
        }
    };

    const menuItems = [
        { id: 'create', label: 'Create', hasSubmenu: true },
        { id: 'search', label: 'Search(v)', hasSubmenu: true },
        { id: 'insert', label: 'Insert(v)', hasSubmenu: true },
        { id: 'remove', label: 'Remove(v)', hasSubmenu: true },
        { id: 'traverse', label: 'Traverse(root)', hasSubmenu: true },
    ];

    return (
        <>
            {/* Collapse/Expand Button */}
            <motion.button
                className="panel-toggle"
                onClick={() => setIsExpanded(!isExpanded)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ left: isExpanded ? '140px' : '8px' }}
            >
                <span className="toggle-icon">{isExpanded ? '‹' : '›'}</span>
            </motion.button>

            {/* Main Panel */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        className="control-panel"
                        initial={{ x: -200, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -200, opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        {/* Menu Items */}
                        <div className="menu-list">
                            {menuItems.map((item) => (
                                <div key={item.id} className="menu-item-wrapper">
                                    <button
                                        className={`menu-item ${activeMenu === item.id ? 'active' : ''}`}
                                        onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)}
                                    >
                                        {item.label}
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Submenu Content */}
                        <AnimatePresence mode="wait">
                            {activeMenu && (
                                <motion.div
                                    className="submenu"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    {/* Create Submenu */}
                                    {activeMenu === 'create' && (
                                        <div className="submenu-content">
                                            <button className="submenu-btn" onClick={onClear}>Empty</button>
                                            <span className="submenu-label">N =</span>
                                            <input
                                                type="number"
                                                className="submenu-input"
                                                value={nodeCount}
                                                onChange={(e) => setNodeCount(parseInt(e.target.value) || 5)}
                                                min="1"
                                                max="30"
                                            />
                                            <button className="submenu-btn" onClick={() => onCreateRandom(nodeCount)}>Random</button>
                                        </div>
                                    )}

                                    {/* Insert Submenu */}
                                    {activeMenu === 'insert' && (
                                        <div className="submenu-content">
                                            <span className="submenu-label">v =</span>
                                            <input
                                                type="number"
                                                className="submenu-input wide"
                                                value={inputValue}
                                                onChange={(e) => setInputValue(e.target.value)}
                                                onKeyDown={handleKeyDown}
                                                placeholder="value"
                                                autoFocus
                                            />
                                            <button className="submenu-btn go" onClick={handleInsert}>Go</button>
                                        </div>
                                    )}

                                    {/* Search Submenu */}
                                    {activeMenu === 'search' && (
                                        <div className="submenu-content">
                                            <span className="submenu-label">v =</span>
                                            <input
                                                type="number"
                                                className="submenu-input wide"
                                                value={inputValue}
                                                onChange={(e) => setInputValue(e.target.value)}
                                                onKeyDown={handleKeyDown}
                                                placeholder="value"
                                                autoFocus
                                            />
                                            <button className="submenu-btn go" onClick={handleSearch}>Go</button>
                                        </div>
                                    )}

                                    {/* Remove Submenu */}
                                    {activeMenu === 'remove' && (
                                        <div className="submenu-content">
                                            <span className="submenu-label">v =</span>
                                            <input
                                                type="number"
                                                className="submenu-input wide"
                                                value={inputValue}
                                                onChange={(e) => setInputValue(e.target.value)}
                                                onKeyDown={handleKeyDown}
                                                placeholder="value"
                                                autoFocus
                                            />
                                            <button className="submenu-btn go" onClick={handleRemove}>Go</button>
                                        </div>
                                    )}

                                    {/* Traverse Submenu */}
                                    {activeMenu === 'traverse' && (
                                        <div className="submenu-content">
                                            <button className="submenu-btn" onClick={() => onTraverse('inorder')}>Inorder</button>
                                            <button className="submenu-btn" onClick={() => onTraverse('preorder')}>Preorder</button>
                                            <button className="submenu-btn" onClick={() => onTraverse('postorder')}>Postorder</button>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Message Display */}
            <AnimatePresence>
                {message && (
                    <motion.div
                        className="message-toast"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                    >
                        {message}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
