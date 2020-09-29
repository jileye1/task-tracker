import React from "react";
import Style from "../style/task.module.sass";
import ClickButton from "../layout/clickButton";

import { Card, Button, Icon, Dropdown } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import arrow from "@iconify/icons-ic/round-keyboard-arrow-down";
import edit from "@iconify/icons-ic/round-edit";
import archive from "@iconify/icons-ic/round-archive";
import move from "@iconify/icons-ic/round-swap-horiz";

export default ({ task }) => (
	<Card className={Style.task}>
		<Card.Header>
			<Card.Header.Title>{task.title}</Card.Header.Title>
			<div className="dropdown is-right">
				<div className="dropdown-trigger">
					<Button className={Style.button} color="white">
						<Icon>
							<Iconify icon={arrow} width="100%" height="100%" />
						</Icon>
					</Button>
				</div>
				<div className="dropdown-menu" id="dropdown-menu" role="menu">
					<div className="dropdown-content">
						<Dropdown.Item className={Style.action} value="edit">
							<Icon size="small" className={Style.icon}>
								<Iconify icon={edit} width="100%" height="100%" />
							</Icon>
							<span className={Style.label}>Edit</span>
						</Dropdown.Item>
						<Dropdown.Item className={Style.action} value="move">
							<Icon size="small" className={Style.icon}>
								<Iconify icon={move} width="100%" height="100%" />
							</Icon>
							<span className={Style.label}>Move</span>
						</Dropdown.Item>
						<Dropdown.Item className={Style.action} value="archive">
							<Icon size="small" className={Style.icon}>
								<Iconify icon={archive} width="100%" height="100%" />
							</Icon>
							<span className={Style.label}>Archive</span>
						</Dropdown.Item>
					</div>
				</div>
			</div>
		</Card.Header>
		<Card.Content>{task.description}</Card.Content>
	</Card>
);
