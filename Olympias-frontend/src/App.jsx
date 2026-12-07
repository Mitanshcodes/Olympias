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



  return (
    <div>
    <div>
    <h1>  Olympias </h1>
      {tasks.length ===0 ? <p> No tasks </p> :
      <TaskList tasks = {tasks} toggleDone={toggleDone} onDelete = {onDelete}/>
      }
    </div>
    <div>
      <p id = "add"> Add a Task </p>
      <TaskForm addTask = {addTask}/>
    </div>
    </div>
  )
}





export default App
