import React from "react";

import Task from "./task";
import Style from "../style/taskList.module.sass";

import { Columns, Button, Icon, Heading } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import add from "@iconify/icons-ic/round-add";

export default ({ tasks, title, editTaskFunc, addTaskFunc }) => {
	return (
		<Columns.Column>
			<div className={Style.column}>
				{title && (
					<Heading size={5} renderAs="h2" className={Style.title}>
						{title}
					</Heading>
				)}

				<div className={Style.list}>
					<Button color="light" className={Style.button} onClick={() => addTaskFunc()}>
						<Icon>
							<Iconify icon={add} width="100%" height="100%" />
						</Icon>
						<span>Add task</span>
					</Button>
					{tasks
						? tasks.map((task) => (
								<Task
									key={task.id}
									task={task}
									editTaskCallback={editTaskFunc}
								></Task>
						  ))
						: null}
				</div>
			</div>
		</Columns.Column>
	);
};
