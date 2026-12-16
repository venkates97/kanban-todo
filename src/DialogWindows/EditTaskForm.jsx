import { useContext, useEffect, useRef, useState } from 'react'
import { todoContext } from '../contextApi/ContextAPI';
import { closeForm } from '../formFunction/closeTaskFormDialouge';
import { validateTaskName } from '../Validation/formValidation';


function EditTaskForm({ selectedTask, setSelectedTask, handleSaveTodoTask }) {

    console.log("edit form:", selectedTask);

    // Hooks
    const taskRef = useRef(null)                // to get the Dialoge element
    const [errorMessage, seterrorMessage] = useState(false)         // useStage for show Error Message controller tonggle
    const [formData, setformData] = useState({                      // useState which is helps to get the form live Inputs
        taskName: "",
        description: "",
        status: "new",
        Priorty: "Low"
    })

    // Edit Task will be submitted here
    const handleFormSubmit = (e) => {  
               e.preventDefault()                                          //prevent form from closing
                if (!validateTaskName(formData)) {                          //Validate the Task Name/Title should be there
                    seterrorMessage(true)
                    return console.log("Please enter Todo task title")      // return if there is no text is provided
                }
                seterrorMessage(false)
        // This Fuction will handle the form submission
        handleSaveTodoTask(formData)
        closeForm("editTaskWindow")
        setSelectedTask(null)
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
        closeForm("editTaskWindow")
        setSelectedTask(null)
    }



    useEffect(() => {
        const dialog = taskRef.current;
        if (!dialog) return;

        // Show this Edit form task when the selectedTask is not null (When click the Edit button)
        if (selectedTask) {
            setformData({
                id: selectedTask.id,
                taskName: selectedTask.taskName,
                status: selectedTask.status,
                Priorty: selectedTask.Priorty,
                description: selectedTask.description
            });
            if (!dialog.open) {
                dialog.showModal();
            }
        } else {
            // Close the edit form when the selectedTask is null 
            if (dialog.open) {
                dialog.close();
            }
        }
    }, [selectedTask]);

    return (
        <>
            <dialog
                closedby="any"
                aria-labelledby="modalTitle"
                aria-describedby="modalDescription"
                id="editTaskWindow"
                ref={taskRef}
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50"
            >
                {/* form for Edit the task */}
                <form method="dialog">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 id="modalTitle"
                                className="text-lg font-semibold text-gray-900">
                                Edit Your Task</h2>
                            <p id="modalDescription" className="mt-1 text-lg text-gray-600">
                                Please Edit/Update the task information
                            </p>
                        </div>
                        {/* Close button to cancel the edit */}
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
                        <div>
                            <label htmlFor="title"
                                className="block text-lg font-medium text-gray-900"
                            >Todo Taks Title</label
                            >
                            {/* Task Name Edit */}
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

                            {
                                errorMessage ? <p className='text-sm text-red-400'>Please enter Task Name to save the Task</p> : null
                            }

                        </div>

                        {/* Edit Task description */}
                        <div>
                            <label htmlFor="Description">
                                <span className="text-lg font-medium text-gray-700"> Notes </span>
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

                        {/* Edit Task Status */}
                        <div>
                            <label htmlFor="invite-role" className="block text-lg font-medium text-gray-900">Status</label>
                            <select
                                id="task_Status"
                                name='status'
                                className="mt-1.5 block w-full rounded-lg border-gray-300 text-lg text-gray-900 shadow-xs focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                                onChange={handleChangeInput}
                                value={formData.status}

                            >
                                <option value="new" defaultValue>New</option>
                                <option value="In Progress" >In Progress</option>
                                <option value="Done">Done</option>
                            </select>
                        </div>

                        {/* Edit Task Priorty */}
                        <div>
                            <label htmlFor="invite-role" className="block text-lg font-medium text-gray-900">Status</label>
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
                    <div className="mt-6 flex justify-end gap-3">

                        {/* Cancel button */}
                        <button
                            type="button"
                            data-modal-close
                            className="rounded-lg px-3.5 py-2 text-lg font-medium text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            onClick={handleClose}
                        >
                            Cancel
                        </button>

                        {/* Save button */}
                        <button
                            type="submit"
                            className="rounded-lg bg-indigo-600 px-3.5 py-2 text-lg font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
                            onClick={handleFormSubmit}
                        >
                            Save
                        </button>
                    </div>
                </form>
            </dialog>
        </>
    )
}

export default EditTaskForm