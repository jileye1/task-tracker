import React from "react";
import { Link } from "@reach/router";

import { Box, Heading, Button } from "react-bulma-components";

import Style from "./style/project.module.sass";

export default ({ project }) => (
	<Box className={Style.box}>
		<Heading size={4}>{project.title}</Heading>
	</Box>
);
