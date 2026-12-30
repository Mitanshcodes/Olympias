import TaskItem from './TaskItem.jsx'

export default function TaskList({tasks, toggleDone, onDelete}) {
    return (
        <div>
            {tasks.map( task => (<TaskItem key = {task.id} task = {task} toggleDone={toggleDone} onDelete={onDelete}/>))}  
        </div>
    )
}

