import React from "react";

import Task from "./task";
import Style from "../style/taskList.module.sass";
import EditTaskDialog from "./editTaskDialog";
import {showEditDialog} from "/frontend/src/pages/index";

import { Icon } from "@iconify/react";
import add from "@iconify/icons-ic/round-add";

export default ({ tasks, title }) => {

	return (
	<div className="column">
		<div className={Style.column}>
			<div className={Style.title}>
				<h4 className="title is-5">{title}</h4>
			</div>

			<div className={Style.list}>
				<button className={"button is-light " + Style.button}>
					<span className="icon">
						<Icon icon={add} width="100%" height="100%" />
					</span>
					<span>Add task</span>
				</button>
				{tasks
					? tasks.map((task) => <Task key={task.id} task={task} editFunc={() => showEditDialog(task)}></Task>)
					: null}
			</div>
		</div>
	</div>
)};
