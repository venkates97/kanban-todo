import { useContext, useState } from 'react'
import { todoContext } from '../contextApi/ContextAPI';
import { closeForm } from '../formFunction/closeTaskFormDialouge';
import { submitForm } from '../formFunction/submitTaskForm';
import { validateTaskName } from '../Validation/formValidation';

function TaskForm({ }) {

    //  useContext will help to get required data and functions from contextApI
    const { setLocalStrorage, data, setdata, id_counter, setid_counter } = useContext(todoContext)

    //Use States
    const [errorMessage, seterrorMessage] = useState(false)         // useStage for show Error Message controller tonggle
    const [formData, setformData] = useState({                      // useState which is helps to get the form live Inputs
        taskName: "",
        description: "",
        status: "new",
        Priorty: "Low"
    })

    // When submit the new task 
    const handleFormSubmit = (e) => {                               // This Fuction will handle the form submission
        e.preventDefault()                                          //prevent form from closing
        if (!validateTaskName(formData)) {                          //Validate the Task Name/Title should be there
            seterrorMessage(true)
            return console.log("Please enter Toda task title")      // return if there is no text is provided
        }
        seterrorMessage(false)

        //After validations Form will be submitted
        const handlereturn = submitForm(formData, data, setdata, setLocalStrorage, id_counter, setid_counter);
        console.log("Submission is process is ended", handlereturn);
        setformData({
            "taskName": "",
            "description":"",
            "status":"new",
            "Priorty":"Low"
        })
        handleClose(); //Close the Form after submisstion and stored in local storage and updated Context api
    }


    // This Function will track and save the form inputs to local useState
    const handleChangeInput = (e) => {
        const { name, value } = e.target;                 // get the live change from the form
        setformData({                                     // Save the live change to the form
            ...formData, [name]: value
        })
    }

    // This Fuction Will Close the form 
    const handleClose = () => {
        closeForm("addTaskWindow")                 //use Close form function to perform it
    }

    return (
        <>
            <dialog
                closedby="any"
                aria-labelledby="modalTitle"
                aria-describedby="modalDescription"
                id="addTaskWindow"
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50"
            >
                {/* This form will gather the task Details */}
                <form method="dialog">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2
                                id="modalTitle"
                                className="text-lg font-semibold text-gray-900
                            ">Create New Todo Task</h2>
                            <p id="modalDescription" className="mt-1 text-lg text-gray-600">
                                Please Fill All the fields
                            </p>
                        </div>

                        {/* Close / Cancel the task creating */}
                        <button
                            type="button"
                            data-modal-close
                            className="-me-2 -mt-2 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            onClick={handleClose}
                        >
                            <span className="sr-only">Close</span>
                            <svg
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                className="size-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>
                    <div className="mt-5 space-y-4">

                        {/* Get Task Name */}
                        <div>
                            <label htmlFor="title" className="block text-lg font-medium text-gray-900"
                            >Todo Taks Title</label
                            >
                            <input
                                id="title"
                                type="text"
                                autoComplete="off"
                                required
                                placeholder="buy Sationery"
                                name="taskName"
                                onChange={handleChangeInput}
                                value={formData.taskName}
                                className="mt-1.5 bg-green-100 h-10 block w-full  rounded-lg border-gray-300 text-lg text-gray-900 shadow-xs focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                            />
                            {/* Error Validataion */}
                            {
                                errorMessage ? <p className='text-sm text-red-400'>Please Add Task Name to create Task</p> : null
                            }

                        </div>

                        {/* Get description */}
                        <div>
                            <label htmlFor="Description">
                                <span className="text-lg font-medium text-gray-700"> Description </span>
                            </label>
                            <textarea
                                id="Description"
                                name="description"
                                className="mt-0.5 w-full resize-none rounded border-gray-300 shadow-sm sm:text-lg"
                                rows="4"
                                onChange={handleChangeInput}
                                value={formData.description}
                            ></textarea>
                        </div>

                        {/* Get task_Status */}
                        <div>
                            <label htmlFor="invite-role" className="block text-lg font-medium text-gray-900">Status</label>
                            <select
                                id="task_Status"
                                name='status'
                                className="mt-1.5 block w-full rounded-lg border-gray-300 text-lg text-gray-900 shadow-xs focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                                onChange={handleChangeInput}
                            // value={formData.status}

                            >
                                <option value="new" defaultValue>New</option>
                                <option value="In Progress" >In Progress</option>
                                <option value="Done">Done</option>
                            </select>

                            {/* Get task Priority */}
                            <div>
                                <label
                                    htmlFor="invite-role"
                                    className="block text-lg font-medium text-gray-900">Priorty</label>
                                <select
                                    id="task_Priorty"
                                    name='Priorty'
                                    className="mt-1.5 block w-full rounded-lg border-gray-300 text-lg text-gray-900 shadow-xs focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                                    onChange={handleChangeInput}
                                    value={formData.Priorty}

                                >
                                    <option value="Low" defaultValue>Low</option>
                                    <option value="Medium" >Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        {/* Cancel Button to close form */}
                        <button
                            type="button"
                            data-modal-close

                            className="rounded-lg px-3.5 py-2 text-lg font-medium text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            onClick={handleClose}
                        >
                            Cancel
                        </button>

                        {/* Submit Button to create task */}
                        <button
                            type="submit"
                            className="rounded-lg bg-indigo-600 px-3.5 py-2 text-lg font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
                            onClick={handleFormSubmit}
                        >
                            Create Task
                        </button>
                    </div>
                </form>
            </dialog>

        </>
    )
}

export default TaskForm