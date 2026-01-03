import React, { useState } from "react";
import { profile } from "../data/data";
import PopupOptionList from "../Popup/PopupOptionList";

function Footermo({ popupOption, onPopupSelect }) {
  const user = profile[0];
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      {showPopup && (
        <div className="workout-popup">
          <button className="popup-close" onClick={() => setShowPopup(false)}>
            ✕
          </button>

          <PopupOptionList
            activeOption={popupOption}
            onSelect={(opt) => {
              onPopupSelect(opt);
              setShowPopup(false);
            }}
          />
        </div>
      )}

      <div className="footermo d-flex d-md-none">
        <div><i className="bi bi-house-door"></i></div>

        <div onClick={() => setShowPopup(true)}>
          <i className="bi bi-search"></i>
        </div>

        <div><i className="bi bi-plus-square"></i></div>
        <div><i className="bi bi-play-btn"></i></div>

        <img className="prof dp rounded-circle" src={user.profile_pic} />
      </div>
    </>
  );
}

export default Footermo;
