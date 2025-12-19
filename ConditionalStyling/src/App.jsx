import React from 'react';
import ColorToggle from './ColorToggle';   // Import your component
import './app.css';                        // Import global styles

function App() {
  return (
    <div className="App">
      <h1>Conditional Styling Demo</h1>
      <ColorToggle />
    </div>
  );
}

export default App;