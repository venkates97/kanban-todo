import { useContext } from 'react'
import './App.css'
import TodoMainPage from './Pages/TodoMainPage'
import { todoContext } from './contextApi/ContextAPI'
import TaskForm from './form/TaskForm'

function App() {



  return (
    <>
    {/* Todo Application front Page (Home Page) */}
        
        <TodoMainPage />

    </>
  )
}

export default App
