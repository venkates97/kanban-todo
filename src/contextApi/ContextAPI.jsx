import React, { createContext, useEffect, useState } from 'react'
import { api } from '../ApiFunction/api';
export const todoContext = createContext();

export default function ContextAPI({ children }) {

  const state = ["new", "In Progress", "Done"]
  let totalID = 0;
  const [id_counter, setid_counter] = useState(0);
  const [data, setdata] = useState([{
    description: "",
    status: "",
    taskName: "",
    id: 0
  }])




  const setLocalStrorage = (formData) => {
    let updatedIdCount
    try {
      updatedIdCount = formData.at(-1).id
      localStorage.setItem("task_Details", JSON.stringify(formData));
      localStorage.setItem("idCount", updatedIdCount);
      localStorage.setItem("totalID", updatedIdCount + totalID);
      setid_counter(updatedIdCount)
    } catch (error) {
      console.log("Invalid SetLocalStroage Function Call. Please check requested function. Error:", error)
    }

    console.log("updatedIdCount: ", updatedIdCount)
    console.log("sucessfully set")
  }

  const getLocalStroageData = () => {
    const localData = localStorage.getItem("task_Details")
    setdata(JSON.parse(localData))
    const idCounter = localStorage.getItem("idCount")
    totalID = localStorage.getItem("totalID")
    console.log("localData:", JSON.parse(localData));
    console.log("localData id Counter:", typeof (idCounter));
    setid_counter(parseInt(idCounter))

  }

  // const setSingleTodoItem = (taskDetails) => {
  //   let updatedData = []
  //   console.log("data:",data)

  //   updatedData = [
  //     ...data, taskDetails]

  // if (data.length <= 1) {
  //       console.log("i am in true api", taskDetails)

  //   updatedData = [
  //     {
  //       ...taskDetails
  //     }]
  // } else {
  //             console.log("i am in false api", taskDetails)

  //   updatedData = [
  //     ...data,
  //     {
  //       ...taskDetails
  //     }]
  // }
  //   console.log("data:", data)
  //   console.log("Updated Data:", updatedData)
  //   setdata(updatedData)
  //   localStorage.setItem("task_Details", JSON.stringify(updatedData))
  //   return updatedData
  // }

  const deleteCard = (id) => {
    console.log("indelete cards")

    const filterData = data.filter((task) => task.id != id)

    setdata(filterData);
    setLocalStrorage(filterData);

    // window.alert("Sucessfully deleted")

  }

  const updateCard = (updateCard) => {
    console.log("updateCard: ", updateCard)

    data.map((task) => {
      if (task.id == updateCard.id) {
        console.log("db card: ", task)
        task.taskName = updateCard.taskName
        task.description = updateCard.description


      }
    })

    setLocalStrorage();

  }

  return (
    <todoContext.Provider value={{
      state,
      data, setdata,
      setLocalStrorage,
      getLocalStroageData,
      // setSingleTodoItem,
      id_counter, setid_counter,
      deleteCard, updateCard
    }}>
      {children}
    </todoContext.Provider>
  )
}

