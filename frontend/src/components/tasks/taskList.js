import React from "react";

import Task from "./task";
import Style from "../style/taskList.module.sass";

export default ({ tasks, title }) => (
	<div className="column">
		<div className={Style.column}>
			<div className={Style.title}>
				<h4 className="title is-5">{title}</h4>
			</div>

			<div className={Style.list}>
				{tasks
					? tasks.map((task) => <Task key={task.id} task={task}></Task>)
					: null}
			</div>
		</div>
	</div>
);
