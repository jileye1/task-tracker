import React from "react";
import Style from "../style/task.module.sass";

import { Card, Icon, Dropdown } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import arrow from "@iconify/icons-ic/round-keyboard-arrow-down";
import edit from "@iconify/icons-ic/round-edit";
import archive from "@iconify/icons-ic/round-archive";
import move from "@iconify/icons-ic/round-swap-horiz";

export default ({ task, editTask, archiveTask, moveTask }) => (
	<Card className={Style.task}>
		<Card.Header>
			<Card.Header.Title>{task.title}</Card.Header.Title>
			<Dropdown
				className={Style.dropdown}
				right
				label={<Iconify icon={arrow} />}
			>
				<div
					className={`dropdown-item ${Style.action}`}
					value="edit"
					onClick={() => editTask(task)}
				>
					<Icon size="small" className={Style.icon}>
						<Iconify icon={edit} width="100%" height="100%" />
					</Icon>
					<span className={Style.label}>Edit</span>
				</div>
				<dropdown
					className={`dropdown-item ${Style.action}`}
					value="move"
					onClick={() => moveTask(task)}
				>
					<Icon size="small" className={Style.icon}>
						<Iconify icon={move} width="100%" height="100%" />
					</Icon>
					<span className={Style.label}>Move</span>
				</dropdown>
				<div
					className={`dropdown-item ${Style.action}`}
					value="archive"
					onClick={() => archiveTask(task)}
				>
					<Icon size="small" className={Style.icon}>
						<Iconify icon={archive} width="100%" height="100%" />
					</Icon>
					<span className={Style.label}>Archive</span>
				</div>
			</Dropdown>
		</Card.Header>
		<Card.Content>{task.description}</Card.Content>
	</Card>
);
