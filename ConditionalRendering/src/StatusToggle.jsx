import React, { useState } from 'react';

// ComponentA → shows text: "Status is TRUE"
function ComponentA() {
  return <p>Status is TRUE</p>;
}

// ComponentB → shows text: "Status is FALSE"
function ComponentB() {
  return <p>Status is FALSE</p>;
}

// StatusToggle component
function StatusToggle() {
  // 1) Initialize status state with default false
  const [status, setStatus] = useState(false);

  // 2) Button click handler: flip the boolean
  const handleToggle = () => {
    setStatus(prev => !prev);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', lineHeight: 1.6 }}>
      {/* 3) The button changes the status */}
      <button onClick={handleToggle}>
        {status ? 'Set FALSE' : 'Set TRUE'}
      </button>

      {/* 4) Conditional rendering using ternary (? :) */}
      {status ? <ComponentA /> : <ComponentB />}
    </div>
  );
}

export default StatusToggle;