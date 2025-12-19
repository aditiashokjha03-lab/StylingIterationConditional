import React, { useState } from 'react';
import './app.css'; // Import the CSS file

function ColorToggle() {
  const [isRed, setIsRed] = useState(true);

  const handleToggle = () => {
    setIsRed(prev => !prev);
  };

  return (
    <div>
      {/* Conditional className */}
      <div className={isRed ? 'red-box' : 'blue-box'}>
        The current color is {isRed ? 'RED' : 'BLUE'}
      </div>

      <button onClick={handleToggle} className="toggle-btn">
        Toggle Color
      </button>
    </div>
  );
}

export default ColorToggle;