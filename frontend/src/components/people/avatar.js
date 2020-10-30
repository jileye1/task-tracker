import React from "react";
import { Image } from "react-bulma-components";
import md5 from "md5";

export default ({ size = 32, className, person }) => (
	<Image
		rounded
		className={className}
		size={size}
		src={
			person === "unassigned"
				? `https://www.gravatar.com/avatar/?f=y&d=mp`
				: `https://www.gravatar.com/avatar/${md5(person.email)}?d=identicon`
		}
		alt="your photo"
	/>
);
