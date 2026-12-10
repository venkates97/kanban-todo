import React, { createContext, useEffect, useState } from 'react'

export const todoContext = createContext();

export default function ContextAPI({ children }) {

  const state = ["new", "In Progress", "Done"]
  const [id_counter, setid_counter] = useState(0);
  const [data, setdata] = useState([{
    description: "",
    status: "",
    taskName: "",
    id:Number
  }])

  const setLocalStrorage = () => {
    localStorage.setItem("task_Details", JSON.stringify(data));
    console.log("sucessfully set")
  }

  const getlocalData = () => {
    const todoList = localStorage.getItem("task_Details")

    // console.log(JSON.parse(todoList))
    setdata(JSON.parse(todoList))
    // console.log(data)

    return console.log("Sucessfullly fecth local strorage");

  }

  const setSingleTodoItem = (taskDetails) => {
    let updatedData=[]
    if (!data) {
      updatedData = [
        {
          ...taskDetails
        }]
    } else {
      updatedData = [
        ...data,
        {
          ...taskDetails
        }]
    }



    console.log("data:", data)
    console.log("Updated Data:", updatedData)
    setdata(updatedData)
    localStorage.setItem("task_Details", JSON.stringify(updatedData))
    getlocalData();
  }

  const  deleteCard =(id)=>{
    console.log("indelete cards")

    const filterData = data.filter((task) =>task.id != id)

    setdata(filterData);
    setLocalStrorage();

    // window.alert("Sucessfully deleted")

  }

  const updateCard =(updateCard)=>{
    console.log("updateCard: ",updateCard)

    data.map((task)=>{
      if (task.id == updateCard.id){
            console.log("db card: ",task)
            task.taskName = updateCard.taskName
            task.description= updateCard.description
                      

      }
    })

    setLocalStrorage();

  }

  return (
    <todoContext.Provider value={{ state, data, 
    setLocalStrorage, getlocalData, setSingleTodoItem ,
    id_counter, setid_counter,
    deleteCard,updateCard}}>
      {children}
    </todoContext.Provider>
  )
}

