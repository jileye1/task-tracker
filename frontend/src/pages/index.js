import React from "react";

// Our components
import TasksPage from "../components/layout/tasksPage";
import Landing from "../components/layout/landing";

// get msal obj to validate login
import { msalObj } from "../auth/provider";

const loggedIn = msalObj.getAccount() !== null;

export default function Home() {
	return <>{loggedIn ? <TasksPage /> : <Landing />}</>;
}
