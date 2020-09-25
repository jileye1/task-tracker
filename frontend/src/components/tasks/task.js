import React from "react";

import Style from "../style/task.module.sass";
import ClickButton from "../layout/clickButton";

export default ({ task, editFunc }) => (
	<div className={`card ${Style.task}`}>
		<div className="card-header">
			<p className="card-header-title">{task.title}</p>
		</div>

		<div className="card-content">{task.description}</div>

		<footer class="card-footer">
			<a href="#" className="card-footer-item">
				To Do
			</a>
			<a href="#" className="card-footer-item">
				In Progress
			</a>
			<a href="#" className="card-footer-item">
				Done
			</a>
			<ClickButton text="Edit" icon="" onClick={() => editFunc(task.title, task.description)}></ClickButton>
		</footer>
	</div>
);
