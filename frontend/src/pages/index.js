import React from "react";

// Our components
import TasksPage from "../components/layout/tasksPage";
import Landing from "../components/layout/landing";

// get msal obj to validate login
import { msalObj } from "../auth/provider";

// get details for validation
const accountDetails = msalObj.getAccount();

// check that we have a usable id token
const loggedIn =
	accountDetails !== null && accountDetails.idToken instanceof Object;

export default function Home() {
	return <>{loggedIn ? <TasksPage /> : <Landing />}</>;
}
