import React from "react";

// Our components
import Section from "../components/layout/section";
import Container from "../components/layout/container";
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
				<div className="sidebar">
					<Sidebar></Sidebar>
				</div>
				<div className="body">
					<Section>
						<Container>
							<h2 className="title">Tasks</h2>
							<Board></Board>
						</Container>
					</Section>
				</div>
			</div>
		</>
	);
}
