import React from "react";

import { Notification, Box } from "react-bulma-components";

import Style from "../style/notification.module.sass";

export default ({ show, status, action }) => {
	const actions = {
		create: "created",
		update: "updated",
		delete: "deleted",
		leave: "left",
	};

	const options = {
		success: {
			colour: "success",
			message: `Project ${actions[action]} successfully.`,
		},
		error: {
			colour: "danger",
			message: `The API encountered an error. It may have received bad data.`,
		},
		unauthorised: {
			colour: "warning",
			message: `You are not authorised to ${action} this project. Your settings may contain invalid data.`,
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
		lastAdmin: {
			colour: "warning",
			message: "You must have at least one admin.",
		},
		lastAdminLeave: {
			colour: "warning",
			message:
				"You can't leave the project without an admin. Make someone else an admin then try leaving again.",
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
