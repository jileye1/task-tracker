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

export default ({ msal }) => {
	const [addDialogOpen, showAddDialog] = React.useState(false);
	const [editDialogOpen, showEditDialog] = React.useState(false);
	const [chosenTask, chooseTask] = React.useState({
		id: 0,
		title: "",
		description: "",
	});

	const popUpEditDialog = (task) => {
		showEditDialog(true);
		chooseTask(task);
	};

	return (
		<Page className={Style.page}>
			<EditTaskDialog
				open={addDialogOpen}
				task={{ id: 0, title: "", description: "" }}
				handleClose={() => showAddDialog(false)}
				isEditting={false}
			></EditTaskDialog>
			<EditTaskDialog
				open={editDialogOpen}
				task={chosenTask}
				handleClose={() => showEditDialog(false)}
				isEditting={true}
			></EditTaskDialog>
			<Section className="body">
				<Columns>
					<Columns.Column>
						<Heading>Tasks</Heading>
					</Columns.Column>
					<Columns.Column narrow>
						<Archive />
					</Columns.Column>
				</Columns>
				<Board
					editTaskDialogFunc={popUpEditDialog}
					addTaskDialogFunc={() => showAddDialog(true)}
					msal={msal}
				></Board>
			</Section>
		</Page>
	);
};
