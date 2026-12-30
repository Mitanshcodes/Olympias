import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import TaskList from "./components/TaskList.jsx";
import TaskItem from './components/TaskItem.jsx'
import TaskForm from "./components/TaskForm.jsx"

function App() {

  const [tasks, setTasks] = useState([
    {id : 1, title: 'CS P2', done: true},
    {id : 2, title: 'MATH240', done: false},
    {id : 3, title: 'Olympias', done: false}
  ])

  const [filter, setFilter] = useState("all")

  let filteredTasks = tasks

  if (filter === "completed") {
    filteredTasks = tasks.filter(task => task.done)
  } else if (filter === "remaining") {
    filteredTasks = tasks.filter(task => !task.done)
  }


  const total = tasks.length
  const done = tasks.filter(task => task.done).length
  const remaining = total - done

  function toggleDone(id) {
    setTasks(prev => prev.map(p => (p.id === id ? { ...p, done: !p.done} : p)))
  }
  
  function onDelete(id) {
    setTasks(prev => prev.filter(p => (p.id !== id)))
  }

  function addTask(title) {
    const tid = crypto.randomUUID()
    const newTask = {id : tid, title: title, done: false }
    setTasks(prev => [...prev, newTask])
  }

  function changeFilter(filter) {
    setFilter(filter)
  }



  return (
    <div>

    <div>
    <h1>  Olympias </h1>
      {total ===0 ? <p> No tasks </p> :
      <TaskList tasks = {filteredTasks} toggleDone={toggleDone} onDelete = {onDelete} filter = {filter}/>
      }
    </div>

    <div>
      <p className = "pt"> Add a Task </p>
      <TaskForm addTask = {addTask}/>
    </div>

    <div>
      <p className = "pt"> Tasks remaining</p>
      <p className = "pt"> {remaining} out of {total} </p>
      <p className = "pt"> See Tasks: </p>
      <button className = {filter==="all" ? "active" : "inactive"} onClick = {() => changeFilter("all")}> All </button> <button className = {filter==="remaining" ? "active" : "inactive"} onClick = {() => changeFilter("remaining")} > Active </button>  <button className = {filter==="completed" ? "active" : "inactive"}  onClick = {() => changeFilter("completed")}> Completed </button> 
    </div>

    </div>
  )
}





export default App
