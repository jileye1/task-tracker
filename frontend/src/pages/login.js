import { React } from "react";

import Navbar from "../components/layout/navbar";
import { Section, Container, Button, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import signin from "@iconify/icons-ic/round-login";

export default () => (
	<>
		<Navbar></Navbar>
		<Section>
			<Container>
				<Button size="large" color="info">
					<Icon size="medium">
						<Iconify icon={signin} width="100%" height="100%" />
					</Icon>
					<span>Sign in</span>
				</Button>
			</Container>
		</Section>
	</>
);
