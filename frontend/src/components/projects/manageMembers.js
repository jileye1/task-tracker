import React from "react";

import { List, Button, Dropdown, Columns, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import admin from "@iconify/icons-ic/round-security";

import API from "../../api";

import Style from "./style/members.module.sass";

import Avatar from "../people/avatar";

export default class Members extends React.Component {
	render() {
		return (
			<List className={Style.list}>
				{this.props.people &&
					this.props.people.map((person) => (
						<List.Item key={person.id}>
							<Columns>
								<Columns.Column narrow className={Style.person}>
									<Avatar
										className={Style.avatar}
										person={person}
										key={person.id}
										size={48}
									/>
									<div className={Style.details}>
										<p className={Style.name}>
											<span>{person.name}</span>
											{person.admin && (
												<Icon size="small" className={Style.admin}>
													<Iconify icon={admin} width="100%" height="100%" />
												</Icon>
											)}
										</p>
										<p className={Style.email}>{person.email}</p>
									</div>
								</Columns.Column>
								<Columns.Column narrow>
									<p className={Style.role}>
										{person.role &&
											person.role.charAt(0).toUpperCase() +
												person.role.slice(1)}
									</p>
								</Columns.Column>
							</Columns>
						</List.Item>
					))}
			</List>
		);
	}
}
