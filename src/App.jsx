import "./App.css";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
    const [tasks, setTasks] = useState([]); //Stores the tasks data | tasks -> lists of tasks | setTasks -> function to write tasks

    const addTask = (task) => {
        setTasks([...tasks, task]); 
    };

    const deleteTask = (indexToDelete) => {
        const newTasks = tasks.filter((_, index) => index !== indexToDelete); // filter() -> removes the clicked task
        setTasks(newTasks);
    };

    return (
        <div>
            <Header></Header>
            <div className="form">
                <TaskForm addTask={addTask}></TaskForm>
                <TaskList tasks={tasks} deleteTask={deleteTask}></TaskList>
            </div>
            <Footer></Footer>
        </div>
    );
}

export default App;
