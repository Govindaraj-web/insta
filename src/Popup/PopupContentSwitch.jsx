import React from "react";
import Posts from "../Posts";
import Techno from "../AllContent/Techno";
import CameraPose from "../AllContent/CameraPose";
import Dressing from "../AllContent/Dressing";
import Eyee from "../AllContent/Eyee";
import God from "../AllContent/God";
import Dance from "../AllContent/Dance";


function PopupContentSwitch({ activeOption }) {
  switch (activeOption) {
    case "tech": return <Techno />;
    case "camerapose": return <CameraPose />;
    case "dress": return <Dressing />;
    case "eye": return <Eyee />;
    case "god": return <God />;
    case "dance": return <Dance />;

  
    default:
      return <Posts />;
  }
}

export default PopupContentSwitch;
