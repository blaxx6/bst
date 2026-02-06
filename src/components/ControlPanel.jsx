import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ControlPanel - Collapsible bottom-left panel with BST operations
 * Submenus appear adjacent to their menu items
 */
export default function ControlPanel({
    onInsert,
    onSearch,
    onRemove,
    onClear,
    onCreateRandom,
    onCreateExample,
    onTraverse,
    onSuccessor,
    onPredecessor,
    onSelect,
    onToggleLayout,
    layoutMode,
    message
}) {
    const [inputValue, setInputValue] = useState('');
    const [nodeCount, setNodeCount] = useState(12);
    const [kValue, setKValue] = useState(1);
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

    const handleSuccessor = () => {
        const val = parseInt(inputValue);
        if (!isNaN(val)) {
            onSuccessor(val);
        }
    };

    const handlePredecessor = () => {
        const val = parseInt(inputValue);
        if (!isNaN(val)) {
            onPredecessor(val);
        }
    };

    const handleSelect = () => {
        const k = parseInt(kValue);
        if (!isNaN(k) && k >= 1) {
            onSelect(k);
        }
    };

    const handleKeyDown = (e, action) => {
        if (e.key === 'Enter') {
            action();
        }
    };

    const menuItems = [
        { id: 'toggleLayout', label: 'Toggle BST Layout', isAction: true },
        { id: 'create', label: 'Create' },
        { id: 'search', label: 'Search(v)' },
        { id: 'insert', label: 'Insert(v)' },
        { id: 'remove', label: 'Remove(v)' },
        { id: 'successor', label: 'Successor(v)' },
        { id: 'predecessor', label: 'Predecessor(v)' },
        { id: 'select', label: 'Select(k)' },
        { id: 'traverse', label: 'Traverse(root)' },
    ];

    const renderSubmenu = (menuId) => {
        switch (menuId) {
            case 'create':
                return (
                    <div className="submenu-content submenu-column">
                        <div className="submenu-row">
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
                        <div className="submenu-row examples-row">
                            <span className="submenu-label">Examples:</span>
                            <button className="submenu-btn example" onClick={() => onCreateExample('balanced')}>Balanced</button>
                            <button className="submenu-btn example" onClick={() => onCreateExample('perfectlyBalanced')}>Perfectly Balanced</button>
                            <button className="submenu-btn example" onClick={() => onCreateExample('miniAVL')}>Mini AVL</button>
                        </div>
                        <div className="submenu-row examples-row">
                            <span className="submenu-label">Skewed:</span>
                            <button className="submenu-btn example" onClick={() => onCreateExample('skewedLeft')}>Left</button>
                            <button className="submenu-btn example" onClick={() => onCreateExample('skewedRight')}>Right</button>
                        </div>
                    </div>
                );
            case 'insert':
                return (
                    <div className="submenu-content">
                        <span className="submenu-label">v =</span>
                        <input
                            type="number"
                            className="submenu-input wide"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, handleInsert)}
                            placeholder="value"
                            autoFocus
                        />
                        <button className="submenu-btn go" onClick={handleInsert}>Go</button>
                    </div>
                );
            case 'search':
                return (
                    <div className="submenu-content">
                        <span className="submenu-label">v =</span>
                        <input
                            type="number"
                            className="submenu-input wide"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, handleSearch)}
                            placeholder="value"
                            autoFocus
                        />
                        <button className="submenu-btn go" onClick={handleSearch}>Go</button>
                    </div>
                );
            case 'remove':
                return (
                    <div className="submenu-content">
                        <span className="submenu-label">v =</span>
                        <input
                            type="number"
                            className="submenu-input wide"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, handleRemove)}
                            placeholder="value"
                            autoFocus
                        />
                        <button className="submenu-btn go" onClick={handleRemove}>Go</button>
                    </div>
                );
            case 'successor':
                return (
                    <div className="submenu-content">
                        <span className="submenu-label">v =</span>
                        <input
                            type="number"
                            className="submenu-input wide"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, handleSuccessor)}
                            placeholder="value"
                            autoFocus
                        />
                        <button className="submenu-btn go" onClick={handleSuccessor}>Go</button>
                    </div>
                );
            case 'predecessor':
                return (
                    <div className="submenu-content">
                        <span className="submenu-label">v =</span>
                        <input
                            type="number"
                            className="submenu-input wide"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, handlePredecessor)}
                            placeholder="value"
                            autoFocus
                        />
                        <button className="submenu-btn go" onClick={handlePredecessor}>Go</button>
                    </div>
                );
            case 'select':
                return (
                    <div className="submenu-content">
                        <span className="submenu-label">k =</span>
                        <input
                            type="number"
                            className="submenu-input wide"
                            value={kValue}
                            onChange={(e) => setKValue(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, handleSelect)}
                            placeholder="rank"
                            min="1"
                            autoFocus
                        />
                        <button className="submenu-btn go" onClick={handleSelect}>Go</button>
                    </div>
                );
            case 'traverse':
                return (
                    <div className="submenu-content">
                        <button className="submenu-btn" onClick={() => onTraverse('inorder')}>Inorder</button>
                        <button className="submenu-btn" onClick={() => onTraverse('preorder')}>Preorder</button>
                        <button className="submenu-btn" onClick={() => onTraverse('postorder')}>Postorder</button>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <>
            {/* Collapse/Expand Button */}
            <motion.button
                className="panel-toggle"
                onClick={() => setIsExpanded(!isExpanded)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ left: isExpanded ? '155px' : '8px' }}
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
                        {/* Menu Items with Inline Submenus */}
                        <div className="menu-list">
                            {menuItems.map((item) => (
                                <div key={item.id} className="menu-item-wrapper">
                                    <div className="menu-row">
                                        <button
                                            className={`menu-item ${activeMenu === item.id ? 'active' : ''}`}
                                            onClick={() => {
                                                if (item.isAction) {
                                                    if (item.id === 'toggleLayout') {
                                                        onToggleLayout();
                                                    }
                                                } else {
                                                    setActiveMenu(activeMenu === item.id ? null : item.id);
                                                }
                                            }}
                                        >
                                            {item.label}
                                        </button>

                                        {/* Submenu appears next to menu item */}
                                        <AnimatePresence>
                                            {activeMenu === item.id && !item.isAction && (
                                                <motion.div
                                                    className="submenu"
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -10 }}
                                                    transition={{ duration: 0.15 }}
                                                >
                                                    {renderSubmenu(item.id)}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            ))}
                        </div>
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
