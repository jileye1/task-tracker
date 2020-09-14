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
			<Section>
				<Sidebar></Sidebar>
				<Container>
					<h2 className="title">Tasks</h2>
					<Board></Board>
				</Container>
			</Section>
		</>
	);
}
