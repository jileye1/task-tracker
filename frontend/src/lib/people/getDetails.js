import get from "../parseStorage";
import API from "../../api";

export default (uuid) => {
	const people = get("people");

	if (people && people.length > 0) {
		const found = people.find((person) => person.id === uuid);

		if (found) return found;
	}

	// not stored, call API
	API.getUser(uuid);

	// return request to view again later
	return {
		id: uuid,
		name: "Retrieving data, view again later.",
	};
};
