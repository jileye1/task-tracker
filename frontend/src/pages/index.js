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
	const [chosenTask, chooseTask] = useState({
		id: 0,
		title: "",
		description: "",
	});

	const showEditDialog = (chosenTask) => {
		setEditDialogOpen(true);
		chooseTask(chosenTask);
	};

	const closeEditDialog = () => {
		setEditDialogOpen(false);
	};

	return (
		<>
			<Head />
			<EditTaskDialog open={editDialogOpen} task={chosenTask} handleClose={closeEditDialog}></EditTaskDialog>
			<Navbar></Navbar>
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
