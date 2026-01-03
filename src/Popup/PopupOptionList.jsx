import React from "react";


function PopupOptionList({ activeOption, onSelect }) {
  const options = ["camerapose","dress","dance","tech","eye","god"];

  return (
    <nav className="popup-option-nav">
      <ul className="popup-option-list">
        {options.map((o) => (
          <li key={o} className="popup-option-item">
            <button
              className={`popup-option-btn ${
                activeOption === o ? "popup-option-active" : ""
              }`}
              onClick={() => onSelect(o)}
              type="button"
            >
              {o.charAt(0).toUpperCase() + o.slice(1)}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default PopupOptionList;
