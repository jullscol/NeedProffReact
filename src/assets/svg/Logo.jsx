import React from "react";
import LogoImg from "../img/logo.svg";

function SvgComponent(props) {
  return <img src={LogoImg} alt="logo" style={{ height: "40px" }} {...props} />;
}

export default SvgComponent;
