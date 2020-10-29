import React from "react";
import { Link } from "@reach/router";

import { Box, Heading, Button, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import settings from "@iconify/icons-ic/round-settings";
import change from "@iconify/icons-ic/baseline-swap-horiz";

import Style from "./style/project.module.sass";

export default ({ project }) => (
	<Box className={Style.box}>
		<span>
			<b>Project</b>
		</span>
		<Heading>{project.title}</Heading>
		<Button.Group>
			<Button renderAs={Link} to="/projects">
				<Icon>
					<Iconify icon={change} width="100%" height="100%" />
				</Icon>
				<span>Switch project</span>
			</Button>
			<Button renderAs={Link} to="/settings">
				<Icon>
					<Iconify icon={settings} width="100%" height="100%" />
				</Icon>
				<span>Manage project</span>
			</Button>
		</Button.Group>
	</Box>
);
