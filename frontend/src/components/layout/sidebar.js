import React from "react";
import sideBarStyle from "../style/sidebar.module.sass";



export default () => (
  <div className={sideBarStyle.sidebar}>
    <br></br>
    <br></br>
    <a href="/">Home</a><br></br>
    <a href="/">Tasks</a><br></br>
    <a href="/projects">Projects</a><br></br>
    <a href="/taskGraphs">Graphs</a>
  </div>
);
