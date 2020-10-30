import React from "react";

import API from "../../api";

import Style from "../style/avatars.module.sass";

import Avatar from "./avatar";

export default class Avatars extends React.Component {
	state = {
		people: [],
	};

	componentDidMount() {
		// get user from localStorage
		const peopleStore = JSON.parse(localStorage.getItem("people"));

		// get current user
		const currentUser = JSON.parse(localStorage.getItem("user.info"));

		if (this.props.people && this.props.people.length > 0)
			this.props.people.forEach((person, index) => {
				if (person && currentUser && person.id === currentUser.Id) {
					this._addPerson(currentUser);
				} else {
					if (peopleStore && peopleStore.length > 0) {
						const stored = peopleStore.find((inStore) => inStore.id === person);

						if (stored) this._addPerson(stored);
						else {
							API.getUser(person.id).then((data) => {
								if (data) this._addPerson(data);
							});
						}
					} else {
						API.getUser(person.id).then((data) => {
							if (data) this._addPerson(data);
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
			<div className={Style.list}>
				{this.state.people &&
					this.state.people.map((person) => (
						<Avatar className={Style.item} person={person} key={person.id} />
					))}
			</div>
		);
	}
}
