import React from "react";
import Style from "../style/task.module.sass";

export default () => {
    <div class="card">
        <header class="card-header">
            <p class="card-header-title">
                Time Log
            </p>
            <a href="#" class="card-header-icon" aria-label="more options">
                <span class="icon">
                    <i class="fas fa-angle-down" aria-hidden="true"></i>
                </span>
            </a>
        </header>
        <div class="card-content">
            <div class="content">
                User time spent on tasks (Place holder)
            </div>
        </div>
        <footer class="card-footer">
            <a href="#" class="card-footer-item">Add Time</a>
            <a href="#" class="card-footer-item">View Graph</a>
        </footer>
    </div>
}
