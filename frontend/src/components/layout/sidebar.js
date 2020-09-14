import React from "react";
import sideBarStyle from "../style/sidebar.module.sass";



export default () => (
  <div className={sideBarStyle.sidebar}>
    <a href="#">Home</a>
    <a href="#">Tasks</a>
    <a href="#">Projects</a>
    <a href="#">Graphs</a>
  </div>
);
