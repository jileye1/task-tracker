import React from "react";

import { List, Button, Dropdown, Columns, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import admin from "@iconify/icons-ic/round-security";

import API from "../../api";

import Style from "./style/members.module.sass";

import Avatar from "../people/avatar";

export default class Members extends React.Component {
	state = {
		people: [],
	};

	componentDidMount() {
		// get user from localStorage
		const peopleStore = JSON.parse(localStorage.getItem("people"));

		// get current user
		const currentUser = JSON.parse(localStorage.getItem("user.info"));

		this.props.people.forEach((person, index) => {
			if (person.id === currentUser.Id) {
				this._addPerson({ ...person, ...currentUser });
			} else {
				const stored = peopleStore.find((inStore) => inStore.id === person);

				if (stored) this._addPerson(stored);
				else {
					API.getUser(person.id).then((data) => {
						if (data) this._addPerson({ ...person, ...data });
					});
				}
			}
		});
	}

	_addPerson(newPerson) {
		const people = this.state.people;

		const index = people.findIndex((person) => person.id === newPerson.id);

		if (index > -1) {
			people[index] = newPerson;
		} else {
			people.push(newPerson);
		}

		this.setState({ people: people });
	}

	render() {
		return (
			<List className={Style.list}>
				{this.state.people &&
					this.state.people.map((person) => (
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
											<Icon size="small" className={Style.admin}>
												<Iconify icon={admin} width="100%" height="100%" />
											</Icon>
										</p>
										<p className={Style.email}>{person.email}</p>
									</div>
								</Columns.Column>
								<Columns.Column narrow>
									<p className={Style.role}>
										{person.role.charAt(0).toUpperCase() + person.role.slice(1)}
									</p>
								</Columns.Column>
							</Columns>
						</List.Item>
					))}
			</List>
		);
	}
}
