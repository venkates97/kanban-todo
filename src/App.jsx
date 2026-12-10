import { useContext } from 'react'
import './App.css'
import TodoMainPage from './Pages/TodoMainPage'
import { todoContext } from './contextApi/ContextAPI'

function App() {



  return (
    <>
        <TodoMainPage />
    </>
  )
}

export default App
