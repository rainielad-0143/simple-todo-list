import React from "react";
import "../App.css";

export default function TaskList({ tasks, deleteTask }) {
    return (
        <ul className="list-container">
            {tasks.map((task, index) => (
                <li key={index} className="lists">
                    {task}
                    <button onClick={() => deleteTask(index)}>x</button>
                </li>
            ))}
        </ul>
    );
}
