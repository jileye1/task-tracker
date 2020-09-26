import React from "react";

// Our components
import Navbar from "../components/layout/navbar";
import Head from "../components/meta/head";
import Sidebar from "../components/layout/sidebar";
import EditTaskDialog from "../components/tasks/editTaskDialog";

// task list
import Board from "../components/tasks/board";

const [editDialogOpen, setEditDialogOpen] = React.useState(false);
const [chosenTitle, chooseTaskTitle] = React.useState("");
const [chosenDesc, chooseTaskDesc] = React.useState("");

export const showEditDialog = (chosenTask) => {
	setEditDialogOpen(true);
	chooseTaskTitle(chosenTask.title);
	chooseTaskDesc(chosenTask.description);
};

export default function Home() {
	return (
		<>
			<Head />
			<Navbar></Navbar>
			<div className="flex">
				<Sidebar></Sidebar>
				<div className="body section">
					<h2 className="title">Tasks</h2>
					<Board></Board>
				</div>
			</div>
			<EditTaskDialog open={editDialogOpen} taskTitle={chosenTitle} taskDesc={chosenDesc}></EditTaskDialog>
		</>
	);
}
