import React from "react";

import Task from "./task";
import Style from "../style/taskList.module.sass";
import EditTaskDialog from "./editTaskDialog";

import { Icon } from "@iconify/react";
import add from "@iconify/icons-ic/round-add";

export default ({ tasks, title }) => {

	const [editDialogOpen, setEditDialogOpen] = React.useState(false);
	const [chosenTitle, chooseTaskTitle] = React.useState("");
	const [chosenDesc, chooseTaskDesc] = React.useState("");

	const showEditDialog = (chosenTask) => {
		setEditDialogOpen(true);
		chooseTaskTitle(chosenTask.title);
		chooseTaskDesc(chosenTask.description);
	};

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
		<EditTaskDialog open={editDialogOpen} taskTitle={chosenTitle} taskDesc={chosenDesc}></EditTaskDialog>
	</div>
)};
