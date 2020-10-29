import React from "react";
import { Link } from "@reach/router";

import {
	Box,
	Heading,
	Button,
	Icon,
	Notification,
} from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import graphs from "@iconify/icons-ic/round-insert-chart";

import Style from "./style/graphs.module.sass";

export default () => (
	<Box className={Style.box}>
		<Notification className={Style.notification} color="primary">
			<Heading size={4}>Graphs</Heading>
			<Button
				className={Style.button}
				renderAs={Link}
				to="/graphs"
				color="primary"
				inverted
			>
				<Icon>
					<Iconify icon={graphs} height="100%" width="100%" />
				</Icon>
				<span>View graphs</span>
			</Button>
		</Notification>
	</Box>
);
