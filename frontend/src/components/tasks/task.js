import React from "react";
import Style from "../style/task.module.sass";

import { Card, Icon, Dropdown, Footer } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import arrow from "@iconify/icons-ic/round-keyboard-arrow-down";
import edit from "@iconify/icons-ic/round-edit";
import archive from "@iconify/icons-ic/round-archive";
import remove from "@iconify/icons-ic/round-delete";
import move from "@iconify/icons-ic/round-swap-horiz";

import getStorage from "../../lib/parseStorage";

import TaskDescription from "../tasks/taskDescription";
import TimeSummary from "./timeSummary";
import Person from "../people/person";

export default ({
	task,
	editTask,
	archiveTask,
	moveTask,
	deleteTask,
	archived = false,
	viewTask,
}) => {
	const assignee = getStorage("people").find(
		(person) => person.id === task.assignee
	);

	return (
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
						onClick={
							archived ? () => deleteTask(task) : () => archiveTask(task)
						}
					>
						<Icon size="small" className={Style.icon}>
							<Iconify
								icon={archived ? remove : archive}
								width="100%"
								height="100%"
							/>
						</Icon>
						<span className={Style.label}>
							{archived ? "Delete" : "Archive"}
						</span>
					</button>
				</Dropdown>
			</Card.Header>
			<Card.Content>
				<p className={Style.description}>{task.description}</p>
				<Person
					size={24}
					person={assignee ? assignee : "unassigned"}
					className={Style.person}
				/>
				<TimeSummary task={task} className={Style.summary} />
			</Card.Content>
			<Card.Footer>
				<Card.Footer.Item renderAs="a" onClick={() => viewTask(task)}>
					More info
				</Card.Footer.Item>
			</Card.Footer>
		</Card>
	);
};
