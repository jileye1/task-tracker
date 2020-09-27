import React, {useState} from "react";

// Our components
import Navbar from "../components/layout/navbar";
import Head from "../components/meta/head";
import Sidebar from "../components/layout/sidebar";
import EditTaskDialog from "../components/tasks/editTaskDialog";

// task list
import Board from "../components/tasks/board";

export default function Home() {
	const [editDialogOpen, setEditDialogOpen] = useState(false);
	const [chosenTitle, chooseTaskTitle] = useState("");
	const [chosenDesc, chooseTaskDesc] = useState("");

	const showEditDialog = (chosenTask) => {
		setEditDialogOpen(true);
		chooseTaskTitle(chosenTask.title);
		chooseTaskDesc(chosenTask.description);
	};

	return (
		<>
			<Head />
			<Navbar></Navbar>
			<EditTaskDialog open={editDialogOpen} taskTitle={chosenTitle} taskDesc={chosenDesc}></EditTaskDialog>
			<div className="flex">
				<Sidebar></Sidebar>
				<div className="body section">
					<h2 className="title">Tasks</h2>
					<Board editTaskDialogFunc={showEditDialog}></Board>
				</div>
			</div>
		</>
	);
};
