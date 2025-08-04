import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="counter-container">
      <h1>Counter App</h1>
      <div className="count-display">{count}</div>
      <div className="button-group">
        <button onClick={() => setCount(count - 1)} className="btn">➖ Decrease</button>
        <button onClick={() => setCount(0)} className="btn reset">🔄 Reset</button>
        <button onClick={() => setCount(count + 1)} className="btn">➕ Increase</button>
      </div>
    </main>
  );
}

export default App;
