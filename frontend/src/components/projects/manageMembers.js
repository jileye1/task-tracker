import React from "react";

import { Table, Dropdown, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import admin from "@iconify/icons-ic/round-security";
import changeRole from "@iconify/icons-ic/round-swap-horiz";
import makeAdmin from "@iconify/icons-ic/round-verified-user";
import demote from "@iconify/icons-ic/round-person";
import remove from "@iconify/icons-ic/round-person-remove";
import memberActions from "@iconify/icons-ic/round-more-horiz";

import API from "../../api";

import Style from "./style/members.module.sass";

import Avatar from "../people/avatar";

// checks for last admin
function isLastAdmin(members) {
	const count = members.reduce(
		(acc, member) => (member.admin ? acc + 1 : acc),
		0
	);

	return count <= 1;
}

export default class Members extends React.Component {
	render() {
		// get this user's ID
		const userId = this.props.currentAccount.accountIdentifier;
		const currentMember = this.props.people.find(
			(person) => person.id === userId
		);
		const userIsAdmin = currentMember ? currentMember.admin : false;

		return (
			<Table className={Style.table}>
				<thead>
					<tr>
						<th>Member</th>
						<th>Role</th>
						{userIsAdmin && <th>Actions</th>}
					</tr>
				</thead>
				<tbody>
					{this.props.people &&
						this.props.people.map((person) => (
							<tr key={person.id}>
								<td className={Style.person}>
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
								</td>
								<td>
									<p className={Style.role}>
										{person.role &&
											person.role.charAt(0).toUpperCase() +
												person.role.slice(1)}
									</p>
								</td>
								{userIsAdmin && (
									<td>
										<Dropdown
											className={Style.dropdown}
											right
											label={<Iconify icon={memberActions} />}
										>
											<>
												<button
													className={`dropdown-item ${Style.action}`}
													value="changeRole"
													onClick={() => this.props.changeRole(person)}
												>
													<Icon className={Style.icon}>
														<Iconify
															icon={changeRole}
															width="100%"
															height="100%"
														/>
													</Icon>
													<span className={Style.label}>Switch role</span>
												</button>
												{!person.admin && (
													<button
														className={`dropdown-item ${Style.action}`}
														value={"promote"}
														onClick={() => this.props.promote(person)}
													>
														<Icon className={Style.icon}>
															<Iconify
																icon={makeAdmin}
																width="100%"
																height="100%"
															/>
														</Icon>
														<span className={Style.label}>Make admin</span>
													</button>
												)}
												{person.admin &&
													person.role !== "staff" &&
													!isLastAdmin(this.props.people) && (
														<button
															className={`dropdown-item ${Style.action}`}
															value={"demote"}
															onClick={() => this.props.demote(person)}
														>
															<Icon className={Style.icon}>
																<Iconify
																	icon={demote}
																	width="100%"
																	height="100%"
																/>
															</Icon>
															<span className={Style.label}>Demote admin</span>
														</button>
													)}
												{userIsAdmin && !person.admin && (
													<button
														className={`dropdown-item ${Style.action}`}
														value={"remove"}
														onClick={() => this.props.remove(person)}
													>
														<Icon className={Style.icon}>
															<Iconify
																icon={remove}
																width="100%"
																height="100%"
															/>
														</Icon>
														<span className={Style.label}>Remove</span>
													</button>
												)}
											</>
										</Dropdown>
									</td>
								)}
							</tr>
						))}
				</tbody>
			</Table>
		);
	}
}
