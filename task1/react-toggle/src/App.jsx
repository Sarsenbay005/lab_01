import { useState } from 'react';
import "./index.css";

export default function App() {
  const [isHighlighted, setIsHighlighted] = useState(false);

  const handleToggle = () => {
    setIsHighlighted((prev) => !prev);
  };

  return (
    <div className="container">
      <h2>React Version (Declarative)</h2>
      <button onClick={handleToggle}>Toggle Highlight</button>
      <p className={isHighlighted ? "highlight" : ""}>This paragraph will be highlighted.</p>
    </div>
  );
}