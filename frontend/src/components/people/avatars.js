import React from "react";

import Style from "../style/avatars.module.sass";

import Avatar from "./avatar";

export default ({ people }) => (
	<div className={Style.list}>
		{people.map((person) => (
			<Avatar className={Style.item} person={person} key={person.id} />
		))}
	</div>
);
