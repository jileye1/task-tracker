import React from "react";
import sideBarStyle from "../style/sidebar.module.sass";



export default () => (
  <div className={sideBarStyle.sidebar}>
    <a href="/">Home</a><br></br>
    <a href="/">Tasks</a><br></br>
    <a href="/projects">Projects</a><br></br>
    <a href="/taskGraphs">Graphs</a><br></br>
  </div>
);
