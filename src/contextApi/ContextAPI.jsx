import { createContext, useState } from 'react'
export const todoContext = createContext();

export default function ContextAPI({ children }) {

  // Todo Task States
  const state = ["new", "In Progress", "Done"]
  let totalID = 0;   //Local Storage Id Counter

  // UseState
  const [id_counter, setid_counter] = useState(0);      //Id Counter for new Task
  const [data, setdata] = useState([{                 //Task List Data
    description: "",
    status: "",
    taskName: "",
    id: 0,
    Priorty: ""
  }])

  // Upload current data to Local storage based on passes values
  const setLocalStrorage = (formData) => {
    let updatedIdCount
    try {
      updatedIdCount = formData.at(-1).id
      localStorage.setItem("task_Details", JSON.stringify(formData));  //Task List
      localStorage.setItem("idCount", updatedIdCount);                  // Temp Count
      localStorage.setItem("totalID", updatedIdCount + totalID);        //Updated Id Count in storage
      setid_counter(updatedIdCount)
    } catch (error) {                                 // Error Handling
      console.log("Invalid SetLocalStroage Function Call. Please check requested function. Error:", error)
    }
    console.log("updatedIdCount: ", updatedIdCount)
    console.log("sucessfully set")
  }

  // Fetch Data from Local Storage
  const getLocalStroageData = () => {
    const localData = localStorage.getItem("task_Details")   // Get the Task List
    setdata(JSON.parse(localData))                            // Set Task List
    const idCounter = localStorage.getItem("idCount")       // Get the Id Counts
    totalID = localStorage.getItem("totalID")
    console.log("localData:", JSON.parse(localData));       //Convert to Json
    console.log("localData id Counter:", typeof (idCounter));
    setid_counter(parseInt(idCounter))                          // Set Counter

  }

  // Delete Task card
  const deleteCard = (id) => {
    console.log("indelete cards")
    const filterData = data.filter((task) => task.id != id)
    setdata(filterData);                // Updated deleted data
    setLocalStrorage(filterData);       // Updated Deleted data in storage
  }

  // Update the Task cards
  const updateCard = (updateCard) => {
    console.log("updateCard: ", updateCard)
    data.map((task) => {
      if (task.id == updateCard.id) {        // Updated based on the paased task id
        console.log("db card: ", task)
        task.taskName = updateCard.taskName
        task.description = updateCard.description
        task.Priorty = updateCard.Priorty
        task.status = updateCard.status
      }
    })
    setLocalStrorage(data);               // Set updated data in the storage
  }

  // Clean All data in the local storage
  const clearLocalStorage = () => {
    localStorage.clear()
    console.log("All Task are cleared Successfuly and deleted in Local Storage")
  }

  return (
    <todoContext.Provider value={{
      state,
      data, setdata,
      setLocalStrorage,
      getLocalStroageData,
      id_counter, setid_counter,
      deleteCard, updateCard,
      clearLocalStorage
    }}>
      {children}
    </todoContext.Provider>
  )
}

