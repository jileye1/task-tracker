import React from "react";

import { Button, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import add from "@iconify/icons-ic/round-add";

import Style from "./style/button.module.sass";

export default ({ trigger }) => (
	<Button
		className={Style.newProject}
		size="medium"
		color="light"
		onClick={trigger}
	>
		<Icon>
			<Iconify icon={add} className={Style.newIcon} />
		</Icon>
		<span>Create project</span>
	</Button>
);
