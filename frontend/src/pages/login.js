import React from "react";

import Navbar from "../components/layout/navbar";
import { Section, Container, Button, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import signin from "@iconify/icons-ic/round-login";

// signing in
import { AzureAD } from "react-aad-msal";

import { authProvider } from "../auth/provider";

export default () => (
	<>
		<Navbar></Navbar>
		<Section>
			<AzureAD provider={authProvider} forceLogin={true}>
				<Container>
					<Button size="large" color="info">
						<Icon size="medium">
							<Iconify icon={signin} width="100%" height="100%" />
						</Icon>
						<span>Sign in</span>
					</Button>
				</Container>
			</AzureAD>
		</Section>
	</>
);
