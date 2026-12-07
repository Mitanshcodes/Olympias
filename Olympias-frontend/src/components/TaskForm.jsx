import { useState } from "react"

export default function Taskform({addTask}) {
    const[task, setTask] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (task.trim() === "") return;
        addTask(task.trim());
        setTask("");
    }

    return (
        <form onSubmit = {handleSubmit}>
            <input value = {task} onChange = {e => setTask(e.target.value)} />
            <button type = "submit"> Add Task </button>
        </form>
    );
}