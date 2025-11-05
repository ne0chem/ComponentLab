import { useState } from "react";
import "./AnimatedButton.css";

export default function AnimatedButton({ animation, children }) {
  const [key, setKey] = useState(0);

  const handleClick = () => {
    setKey((prev) => prev + 1);
  };

  return (
    <button
      key={key}
      className={`animate__animated ${animation} button__b`}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}
