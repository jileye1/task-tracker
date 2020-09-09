import React from "react";

// Our components
import Section from "../components/layout/section";
import Container from "../components/layout/container";
import Navbar from "../components/layout/navbar";

// task list
import Board from "../components/tasks/board";

export default function Home() {
	return (
		<div>
			<Navbar></Navbar>
			<Section>
				<Container>
					<h2 className="title">Tasks</h2>
					<Board></Board>
				</Container>
			</Section>
		</div>
	);
}
