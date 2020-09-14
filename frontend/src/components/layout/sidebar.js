import React from "react";
import sideBarStyle from "../style/sidebar.module.sass";



export default () => (
  <div className={sideBarStyle.sidebar}>
    <a className="navbar-item" href="#">Home</a>
    <a className="navbar-item" href="#">Tasks</a>
    <a className="navbar-item" href="#">Projects</a>
    <a className="navbar-item" href="#">Graphs</a>
  </div>
);
