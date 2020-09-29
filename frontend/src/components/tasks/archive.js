import React from "react";

// Creating the archive button to view tasks that have been archived
export default () => (
    <div className="modal">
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
    </div>
);