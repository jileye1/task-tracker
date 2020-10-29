import React from "react";

import { Dropdown, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import del from "@iconify/icons-ic/round-delete";
import more from "@iconify/icons-ic/round-more-horiz";

import Style from "./style/timelogActions.module.sass";

export default () => (
	<Dropdown className={Style.dropdown} right label={<Iconify icon={more} />}>
		<button
			className={`dropdown-item ${Style.action}`}
			value="del"
			onClick={() => console.log()}
		>
			<Icon className={Style.icon}>
				<Iconify icon={del} width="100%" height="100%" />
			</Icon>
			<span className={Style.label}>Delete</span>
		</button>
	</Dropdown>
);
