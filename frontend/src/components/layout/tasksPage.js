import React from "react";

import { Section, Heading, Columns, Button } from "react-bulma-components";

// task list
import Board from "../tasks/board";

// archive
import Archive from "../tasks/archive";

// import layout
import Page from "./page";

// import custom style
import Style from "../style/taskPage.module.sass";

// Dialog for editing task
import EditTaskDialog from "../tasks/editTaskDialog";

export default () => {
	const [editDialogOpen, showEditDialog] = React.useState(false);
	const [chosenTask, chooseTask] = React.useState(
		{id: 0,
		 title: "",
	   description: ""});

	const popUpEditDialog = (task) => {
		showEditDialog(true);
		chooseTask(task);
	};

	return (
		<Page className={Style.page}>
		<EditTaskDialog open={editDialogOpen} task={chosenTask} handleClose={() => showEditDialog(false)}></EditTaskDialog>
			<Section className="body">
				<Columns>
					<Columns.Column>
						<Heading>Tasks</Heading>
					</Columns.Column>
					<Columns.Column narrow>
						<Archive />
					</Columns.Column>
				</Columns>

				<Board editTaskDialogFunc={popUpEditDialog}></Board>
			</Section>
		</Page>
	);
};
