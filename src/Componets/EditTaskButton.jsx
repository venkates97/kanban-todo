import EditTaskForm from '../DialogWindows/EditTaskForm';
import { showForm } from '../formFunction/showFormDialoge'
import EditSharpIcon from '@mui/icons-material/EditSharp';


function EditTaskButton({task}) {

  const handleClick =()=>{
console.log("Edit button clicked")



        // showForm("editTaskWindow",task);
return <EditTaskForm />
  }

  return (
    <>
    <a
      className="flex  items-center justify-between rounded-full 
      border bg-indigo-700
      text-lg  font-bold text-white shadow-sm transition-colors 
      hover:bg-indigo-700 focus-visible:ring-4 focus-visible:ring-indigo-200 
      focus-visible:outline-hidden
      p-3  h-10
      "
      onClick={handleClick}
      >
        Edit
      </a>

    
    </>
  )
}

export default EditTaskButton































// import React, { useContext, useState } from 'react'
// import { todoContext } from '../contextApi/ContextAPI'

// function AddTaskButton() {

// const {data,setSingleTodoItem ,id_counter, setid_counter} = useContext(todoContext)

//     const formElement = document.querySelector("dialog")

//     const [addTaskForm, setAddTaskForm] = useState(false)
//     const [errorMessage, seterrorMessage] = useState(false)
//     const [formData, setformData] = useState({
//         taskName: null,
//         description:null,
//         status: "new",
//         // id:100
//     })


//     const handleAddtaskbutton = () => {

//         setAddTaskForm(!addTaskForm)
//         addTaskForm ? formElement.showModal() : formElement.close()

//     }

//     const handleChangeInput = (e) => {
//         const {name,value} =e.target;
// setformData({
//     ...formData,[name]:value
// })
// console.log(name,value);


        

//     }


//     const handleSubmit = (e) => {
//         e.preventDefault();

//         if ( !formData.taskName)
//         {
//             return seterrorMessage(true)
//         }else{
//             seterrorMessage(false)
//         }
      

//         const coltdata ={
//             ...formData,
//             id: data.length()
//         }
//         setid_counter(id_counter+1)
//         setSingleTodoItem(coltdata);
//         setformData({
//         taskName: "",
//         description: "",
//         status: "new",
//         id:Number
//     })

//     formElement.close()

//     }


//     return (
//         <>
//             <a
//                 className="flex  items-center justify-between rounded-full 
//                 border border-indigo-600 bg-indigo-600 px-10 py-3 
//                 text-lg  font-bold text-white shadow-sm transition-colors 
//                 hover:bg-indigo-700 focus-visible:ring-4 focus-visible:ring-indigo-200 
//                 focus-visible:outline-hidden"
//                 onClick={handleAddtaskbutton}
//             >
//                 Add Task
//             </a>

//             <dialog
//                 closedby="any"
//                 aria-labelledby="modalTitle"
//                 aria-describedby="modalDescription"
//                 id="addTask"
//                 className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50"
//             >
//                 <form method="dialog">
//                     <div className="flex items-start justify-between gap-4">
//                         <div>
//                             <h2 id="modalTitle" className="text-lg font-semibold text-gray-900">Create New Todo Task</h2>
//                             <p id="modalDescription" className="mt-1 text-lg text-gray-600">
//                                 Please Fill All the fields
//                             </p>
//                         </div>
//                         <button
//                             type="button"
//                             data-modal-close
//                             className="-me-2 -mt-2 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
//                             onClick={handleAddtaskbutton}
//                         >
//                             <span className="sr-only">Close</span>
//                             <svg
//                                 aria-hidden="true"
//                                 xmlns="http://www.w3.org/2000/svg"
//                                 className="size-5"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                                 stroke="currentColor"
//                             >
//                                 <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth="2"
//                                     d="M6 18L18 6M6 6l12 12"
//                                 />
//                             </svg>
//                         </button>
//                     </div>
//                     <div className="mt-5 space-y-4">
//                         <div>
//                             <label htmlFor="title" className="block text-lg font-medium text-gray-900"
//                             >Todo Taks Title</label
//                             >
//                             <input
//                                 id="title"
//                                 type="text"
//                                 autoComplete="off"
//                                 required
//                                 placeholder="buy Sationery"
//                                 name="taskName"
//                                 onChange={handleChangeInput}
//                                 value={formData.taskName}
//                                 className="mt-1.5 bg-green-100 h-10 block w-full  rounded-lg border-gray-300 text-lg text-gray-900 shadow-xs focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
//                             />

// {
//     errorMessage? <p className='text-sm text-red-400'>Please Add Task Name to create Task</p> : null
// }

//                         </div>
//                         <label htmlFor="Description">
//                             <span className="text-lg font-medium text-gray-700"> Notes </span>

//                             <textarea
//                                 id="Description"
//                                 name="description"
//                                 value={formData.description}
//                                 className="mt-0.5 w-full resize-none rounded border-gray-300 shadow-sm sm:text-lg"
//                                 rows="4"
//                                 onChange={handleChangeInput}

//                             ></textarea>
//                         </label>

//                         <div>
//                             <label htmlFor="invite-role" className="block text-lg font-medium text-gray-900">Status</label>
//                             <select
//                                 id="invite-role"
//                                 name='status'
//                                 className="mt-1.5 block w-full rounded-lg border-gray-300 text-lg text-gray-900 shadow-xs focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
//                                 onChange={handleChangeInput}
//                                 value={formData.status}

//                             >
//                                 <option value="new">New</option>
//                                 <option value="In Progress">In Progress</option>
//                                 <option value="Done">Done</option>
//                             </select>
//                         </div>
//                     </div>
//                     <div className="mt-6 flex justify-end gap-3">
//                         <button
//                             type="button"
//                             data-modal-close

//                             className="rounded-lg px-3.5 py-2 text-lg font-medium text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
//                             onClick={handleAddtaskbutton}
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             className="rounded-lg bg-indigo-600 px-3.5 py-2 text-lg font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
//                             onClick={handleSubmit}
//                         >
//                             Create Task
//                         </button>

                    
//                     </div>
//                 </form>
//             </dialog>
//         </>
//     )
// }

// export default AddTaskButton