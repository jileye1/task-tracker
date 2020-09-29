import React from "react";

import { Navbar, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import account from "@iconify/icons-ic/round-account-circle";

import config from "../../config";

import Style from "../style/navbar.module.sass";
import Logo from "../../images/logoWhite.svg";

export default () => (
	<Navbar color="primary" fixed="top">
		<Navbar.Brand>
			<Navbar.Item className={Style.logo}>
				<img src={Logo} alt={`${config.title} logo`}></img>
			</Navbar.Item>
			<Navbar.Burger />
		</Navbar.Brand>
		<Navbar.Menu>
			<Navbar.Container position="end">
				<Navbar.Item dropdown hoverable>
					<Navbar.Link>
						<Icon>
							<Iconify icon={account} width="100%" height="100%" />
						</Icon>
					</Navbar.Link>
					<Navbar.Dropdown right>
						<Navbar.Item>Profile</Navbar.Item>
						<Navbar.Item>Settings</Navbar.Item>
						<Navbar.Item>Log out</Navbar.Item>
					</Navbar.Dropdown>
				</Navbar.Item>
			</Navbar.Container>
		</Navbar.Menu>
	</Navbar>
);
