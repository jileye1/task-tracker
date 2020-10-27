import React from "react";
import Style from "../style/task.module.sass";

import { Card, Icon, Dropdown, Footer } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import arrow from "@iconify/icons-ic/round-keyboard-arrow-down";
import edit from "@iconify/icons-ic/round-edit";
import archive from "@iconify/icons-ic/round-archive";
import remove from "@iconify/icons-ic/round-delete";
import move from "@iconify/icons-ic/round-swap-horiz";

import TaskDescription from "../tasks/taskDescription";


export default({
	task,
	editTask,
	archiveTask,
	moveTask,
	deleteTask,
	archived = false,
},
) => (
	<Card className={Style.task}>
		<Card.Header>
			<Card.Header.Title>{task.title}</Card.Header.Title>
			<Dropdown
				className={Style.dropdown}
				right
				label={<Iconify icon={arrow} />}
			>
				<button
					className={`dropdown-item ${Style.action}`}
					value="edit"
					onClick={() => editTask(task)}
				>
					<Icon size="small" className={Style.icon}>
						<Iconify icon={edit} width="100%" height="100%" />
					</Icon>
					<span className={Style.label}>Edit</span>
				</button>
				<button
					className={`dropdown-item ${Style.action}`}
					value="move"
					onClick={() => moveTask(task)}
				>
					<Icon size="small" className={Style.icon}>
						<Iconify icon={move} width="100%" height="100%" />
					</Icon>
					<span className={Style.label}>Move</span>
				</button>
				<button
					className={`dropdown-item ${Style.action}`}
					value={archived ? "delete" : "archive"}
					onClick={archived ? () => deleteTask(task) : () => archiveTask(task)}
				>
					<Icon size="small" className={Style.icon}>
						<Iconify
							icon={archived ? remove : archive}
							width="100%"
							height="100%"
						/>
					</Icon>
					<span className={Style.label}>{archived ? "Delete" : "Archive"}</span>
				</button>
			</Dropdown>
		</Card.Header>
		<Card.Content>
			{task.description} <br></br>
			<p>Estimated Time: {task.estimate} hour(s)</p>
			<p>Task Assignee: {task.assignee}</p>
		</Card.Content>
		<Card.Footer>
			<TaskDescription>
			</TaskDescription>
		</Card.Footer>
	</Card>
);
