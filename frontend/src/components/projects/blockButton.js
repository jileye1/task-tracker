import React from "react";

import { Button, Heading, Icon, Level } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import arrow from "@iconify/icons-ic/round-arrow-forward";

import Style from "../style/blockButton.module.sass";

export default ({ icon, title, children }) => (
	<Button color="light" className={Style.button}>
		<Level className={`is-mobile ${Style.level}`}>
			<Level.Side align="left">
				<Level.Item className={Style.iconLevel}>
					<Icon className={Style.icon}>
						<Iconify icon={icon} width="100%" height="100%" />
					</Icon>
				</Level.Item>
				<Level.Item>
					<Heading size={5}>{title}</Heading>
				</Level.Item>
			</Level.Side>
			<Level.Side align="right">
				<Level.Item>
					<Icon className={Style.icon}>
						<Iconify icon={arrow} width="100%" height="100%" />
					</Icon>
				</Level.Item>
			</Level.Side>
		</Level>
		{children}
	</Button>
);
