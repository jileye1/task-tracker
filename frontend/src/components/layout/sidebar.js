import React from "react";
import sideBarStyle from "../style/sidebar.module.sass";



export default () => (
  <div className={sideBarStyle.sidebar}>
    <a href="#">Home</a><br></br>
    <a href="#">Tasks</a><br></br>
    <a href="#">Projects</a><br></br>
    <a href="#">Graphs</a><br></br>
  </div>
);
