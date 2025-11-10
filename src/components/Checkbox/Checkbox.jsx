import React from "react";
import "./Checkbox.css";

/**
 * Accessible Checkbox using native input.
 * Props:
 *  - checked: boolean
 *  - onChange: function(newValue)
 *  - label?: string
 *  - id?: string
 */
export default function Checkbox({ checked, onChange, label, id }) {
  const handleChange = (e) => {
    if (onChange) onChange(e.target.checked);
  };

  return (
    <label className="checkbox-label" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="checkbox-input"
      />
      <span className="checkbox-custom" />
      {label && <span className="checkbox-text">{label}</span>}
    </label>
  );
}
