import React from "react";

import Style from "../style/task.module.sass";

export default ({ task }) => (
	<div className={`card ${Style.task}`}>
		<div className="card-header">
			<p className="card-header-title">{task.title}</p>
		</div>

        <div className="card-content">{task.description}</div>

        <footer class="card-footer">
            <a href="#" class="card-footer-item">To Do</a>
            <a href="#" class="card-footer-item">In Progress</a>
            <a href="#" class="card-footer-item">Done</a>
            <a href="#" class="card-footer-item">Edit</a>
        </footer>
	</div>
);
