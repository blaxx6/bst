import { useState } from 'react';
import BSTVisualizer from './components/BSTVisualizer';
import Navbar from './components/Navbar';

function App() {
    const [treeType, setTreeType] = useState('bst');

    return (
        <div className="app">
            <Navbar treeType={treeType} onTreeTypeChange={setTreeType} />
            <BSTVisualizer treeType={treeType} />
        </div>
    );
}

export default App;
