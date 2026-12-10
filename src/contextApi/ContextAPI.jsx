import React, { createContext, useContext } from 'react'

export const todoContext = createContext();

export default function ContextAPI({ children }) {

  const [todoData, settodoData] = useState()
const setLocalStrorage = ()=>{
  localStorage.setItem("task_Details",JSON.stringify(todoData));
  console.log("sucessfully set")
}
const getlocalData =()=> {
const todoList= localStorage.getItem("task_Details")
 return console.log(JSON.parse(todoList));
 settodoData(JSON.parse(todoList))
} 

  return (
    <todoContext.Provider value={{ todoData ,getlocalData, setLocalStrorage}}>
      {children}
    </todoContext.Provider>
  )
}

