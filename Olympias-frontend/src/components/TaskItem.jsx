export default function TaskItem({task, toggleDone, onDelete}) {
    return <p className = {task.done ? 'task-done' : 'task-undone'}>  {task.title} <input type = "checkbox" checked = {task.done} onChange={() => toggleDone(task.id)}/> 
    <button type = "button" onClick={() => onDelete(task.id)}> Delete </button> </p> 
}
