import React from "react";
import "./Button.css";

/**
 * Props:
 *  - children
 *  - onClick
 *  - className (optional)
 */
export default function Button({ children, onClick, className = "" }) {
  return (
    <button type="button" className={`btn ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
