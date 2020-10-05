import React from "react";

import { Notification, Box } from "react-bulma-components";

import Style from "../style/notification.module.sass";

export default ({ show, status, action }) => {
	const actions = {
		add: "added",
		edit: "edited",
		delete: "deleted",
		move: "moved",
	};

	const options = {
		success: {
			colour: "success",
			message: `Task ${actions[action]} successfully.`,
		},
		error: {
			colour: "danger",
			message: `The API encountered an error. It may have received bad data.`,
		},
		unauthorised: {
			colour: "warning",
			message: `You are not authorised to ${action} tasks in this project. Your settings may contain invalid data.`,
		},
		unexpected: {
			colour: undefined,
			message: `The API returned an unknown status: please contact the developers.`,
		},
		blocked: {
			colour: "danger",
			message:
				"Your request was sent, but your Azure Functions development instance isn't running.",
		},
	};

	return (
		<Box className={`${Style.notification} ${show ? "" : Style.hidden}`}>
			<Notification className={Style.content} color={options[status]["colour"]}>
				{options[status]["message"]}
			</Notification>
		</Box>
	);
};
