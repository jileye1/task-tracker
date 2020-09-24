/**
 * Bulma dropdown listeners
 */

window.onload = dropdowns();

function dropdowns() {
	// collect dropdowns in an array
	const dropdowns = Array.prototype.slice.call(
		document.querySelectorAll(".dropdown:not(.is-hoverable)"),
		0
	);

	// add listeners only if dropdowns are present
	if (dropdowns.length > 0) {
		// give each dropdown an event listener
		dropdowns.forEach(function (element) {
			element.addEventListener("click", (event) => {
				event.stopPropagation();
				element.classList.toggle("is-active");
			});
		});

		document.addEventListener("click", closeDropdowns);
	}

	function closeDropdowns() {
		dropdowns.forEach((dropdown) => dropdown.classList.remove("is-active"));
	}

	// close dropdowns if ESC pressed
	document.addEventListener("keydown", (event) => {
		const e = event || window.event;
		if (e.keyCode === 27) closeDropdowns();
	});
}
