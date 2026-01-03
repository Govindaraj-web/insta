import React from "react";

function Headermo({ onSendClick }) {
  return (
    <div className="headermo d-flex d-md-none">

      <div className="lefth d-flex align-items-center gap-2">
        <img className="logo-text" src="\assets\Instagramtext.png" alt="" />

        <select>
          <option>Following</option>
          <option>Favourites</option>
        </select>
      </div>

      <div className="righth d-flex align-items-center gap-3">
        <i className="bi bi-heart"></i>

        {/* THIS WILL OPEN SIDEBAR */}
        <i className="bi bi-send" onClick={onSendClick}></i>
      </div>

    </div>
  );
}

export default Headermo;
