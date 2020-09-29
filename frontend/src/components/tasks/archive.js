import React from "react";

import { Modal, Media, Content } from "react-bulma-components";

// Creating the archive button to view tasks that have been archived
export default () => {
    /*<div className="modal">
        <div className="modal-background"></div>
        <div className="modal-card">
            <header className="modal-card-head">
                <p className="modal-card-title">Archive</p>
                <button className="delete" aria-label="close"></button>
            </header>
            <section className="modal-card-body">
                Archived Tasks (Placeholder)
            </section>
            <footer className="modal-card-foot">
                <button className="button is-success">Save changes</button>
                <button className="button">Cancel</button>
            </footer>
        </div>
    </div>*/
    return (
    <>
        <Modal>
            <Modal.Card>
                <Modal.Card.Head>   
                    <Modal.Card.Title>
                        Archive
                    </Modal.Card.Title>
                </Modal.Card.Head>
                <Modal.Card.Body>
                    <Media>
                        <Media.Item>
                            <Content>
                            <p>Archived Tasks (Placeholder)</p>
                            </Content>
                        </Media.Item>
                    </Media>
                </Modal.Card.Body>
            </Modal.Card>
        </Modal>
    </>
    );
};
