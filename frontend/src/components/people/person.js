import React from "react";

import Avatar from "./avatar";
import Style from "./style/person.module.sass";

export default ({ size = 32, className, person }) => (
	<div className={`${className} ${Style.person}`}>
		<Avatar size={size} person={person} className={Style.avatar} />
		<div className={Style.details}>
			<p className={Style.name}>
				{person === "unassigned" ? "Unassigned" : person.name}
			</p>
		</div>
	</div>
);
