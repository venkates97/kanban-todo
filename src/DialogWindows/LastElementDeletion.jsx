import { useState } from 'react'
import { validateLastDelete } from '../Validation/formValidation';
import { closeForm } from '../formFunction/closeTaskFormDialouge';

// This function/Dialoge Model willl open when the last elemet will be delete
export default function LastElementDeletion({clearLocalStorage}) {

    let verifyDelete;           //Use Input to verify the keyword
    const [errorMessage, seterrorMessage] = useState(false)   //Show error message flag

    //Get the Input verificaton keyword from user
    const handleChangeInput = (e) => {
        console.log(e.target.value);
        verifyDelete = e.target.value;
    }

    // Close the Dialoge Model
    const handleClose =() =>{
        closeForm("lastElementDelete")
    }

    // Last Element delete / clear stroage verification  
    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateLastDelete(verifyDelete)) {         //Verify the keywords if all ok delete local strorage
            console.log("Clear the board");
            seterrorMessage(false)
            closeForm("lastElementDelete")
            clearLocalStorage();
            window.location.reload();
        } else {
            seterrorMessage(true);                          //Error message for wrong input 
            console.log("Please type [delete] keyword")
        }
    }
    return (
        <div>
            {/* model for delete last element */}
            <dialog
                closedby="any"
                aria-labelledby="modalTitle"
                aria-describedby="modalDescription"
                id="lastElementDelete"
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50"
            >
                <h2 id="modalTitle" className="text-lg font-semibold text-gray-900">Delete Warning</h2>
                <p id="modalDescription" className="mt-2 text-pretty text-gray-600">
                    You are deleteing the last Todo Task <br></br>
                    Please type "delete" to clear all todo task
                </p>

{/* form for getting the verfy inputs */}
                <form action="submit">
                    <input
                        id="title"
                        type="text"
                        autoComplete="off"
                        required
                        placeholder="buy Sationery"
                        name="taskName"
                        onChange={handleChangeInput}
                        className="mt-1.5 bg-red-100 h-10 block w-full p-2 rounded-lg border-gray-300 text-lg text-gray-900 shadow-xs focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                    />
                    {
                        errorMessage ? <p className='text-sm text-red-400'>Please type "delete"</p> : null
                    }
                    <div className="mt-6 flex justify-end gap-3">
                        {/* cancel for deletion process */}
                        <button
                            type="button"
                            data-modal-close
                            className="rounded-lg px-3.5 py-2 text-sm font-medium text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            onClick={handleClose}
                        >
                            Cancel
                        </button>
                        {/* Submitioon button to delete */}
                        <button
                            type="submit"
                            data-modal-close
                            className="rounded-lg bg-red-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                            onClick={handleSubmit}
                        >
                            Clear My Todo Board
                        </button>
                    </div>

                </form>
            </dialog>

        </div>
    )
}
