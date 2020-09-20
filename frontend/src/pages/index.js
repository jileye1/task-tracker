import React from "react";

// Our components
import Navbar from "../components/layout/navbar";
import Head from "../components/meta/head";
import Sidebar from "../components/layout/sidebar";

// task list
import Board from "../components/tasks/board";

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
		</>
	);
}
