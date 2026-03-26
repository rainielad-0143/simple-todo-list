import React from "react";
import { useState } from "react";

export default function TaskForm({ addTask }) {
    const [input, setInput] = useState(""); //For input

    const handleSubmit = () => {
        if (input === "") return;
        addTask(input);
        setInput("");
    };

    return (
        <div>
            <input value={input} onChange={(e) => setInput(e.target.value)} />
            <button onClick={handleSubmit}>+</button>
        </div>
    );
}
