import React, { useState } from 'react'
import { useContext } from 'react'
import { todoContext } from '../contextApi/ContextAPI'

export default function TaskCards({ todo, handleDelete, handleSaveTodo }) {

  const { deleteCard, getlocalData, setLocalStrorage, updateCard } = useContext(todoContext)
  const [isEdit, setIsEdit] = useState(false)
  const [todoTask, settodoTask] = useState(todo)

  // console.log("toto Task: ", todoTask);


  const handleDeleteFunction = () => {
    console.log("Delete Task card request initiated")
    handleDelete(todo.id)

  }

  const onChangeText = (e) => {
    const { name, value } = e.target
    console.log(name, value)
    settodoTask({
      ...todoTask, [name]: value
    })

  }

  const handleEdit = (e) => {
    setIsEdit(!isEdit)
    console.log("tested from is edit", e.target.value);

  }

  const onKeyDownChange = (e) => {
    if (e.key == "Enter") {

      console.log("Save based on Enter Keydown condition")

      handleSaveTodo(todoTask)

    }
  }

  const handleEditButton =()=>{
    setIsEdit(!isEdit)
  }

  const handleSave = () => {
    setIsEdit(!isEdit)
    console.log("Save based on Save button clicked")
    handleSaveTodo(todoTask)
  }

  const handleCancelButton = () => {
    setIsEdit(!isEdit)
  }

  return (
    <div className='w-full min-w-58'>

      {/* Display TodoCards */}

      <article
        className="border-2 border-black bg-white  text-black shadow-[4px_4px_0_0,8px_8px_0_0] shadow-black"

      >
        <div className="bg-yellow-200 p-3 flex justify-between">
          <div className="flex items-center justify-between">
            <strong className="text-md/none font-bold uppercase">{todoTask.taskName}</strong>


          </div>

          {/* Delete Button */}
          <a
            className="inline-flex items-center justify-center rounded-full border border-indigo-600 bg-indigo-600 p-1 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:ring-4 focus-visible:ring-indigo-200 focus-visible:outline-hidden"

            onClick={handleDeleteFunction}
          >
            X
          </a>

        </div>

        <div className={`${isEdit ? "bg-red-100" : null} border-t-2 border-black p-4 sm:p-6`}>

          {
            isEdit ?
              <div>

                <label htmlFor="title" className="block text-lg font-medium text-gray-900"
                >Todo Taks Title</label>

                <input
                  type="text"
                  autoComplete="text"
                  value={todoTask.taskName}
                  onChange={onChangeText}
                  onKeyDown={onKeyDownChange}
                  name="taskName"
                  className="
                  mt-0.5 w-full h-auto border-orange-600 border-2 text-xl p-2 rounded  shadow-lg 
                  focus:shadow-orange-200 focus:outline-orange-400     
                  "
                />
              </div>
              :

              <h3
                className="text-lg font-semibold"
                onClick={handleEdit}
                name="taskName"
              >
                <span className='text-yellow-700 text-lg font-bold'>Task Name: </span>
                {todoTask.taskName}
              </h3>
          }

          {
            isEdit ?
              <div>
                <label htmlFor="title" className="block text-lg font-medium text-gray-900"
                >Status</label>
                <select
                  id="task_Status"
                  name='status'
                  className="
                                mt-0.5 w-full h-auto border-orange-600 border-2 text-xl p-2 rounded  shadow-lg 
                  focus:shadow-orange-200 focus:outline-orange-400 rounded-xl
                  "
                  onChange={onChangeText}
                  value={todoTask.status}

                >
                  <option value="new" defaultValue>New</option>
                  <option value="In Progress" >In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
              :
              <p
                className="mt-2 text-md text-pretty"
                onClick={handleEdit}
                name="Status"
              >
                <span className='text-yellow-700 font-bold'>Status </span>: {todoTask.status}
              </p>
          }

          {/* Priorty edit  */}
          {
            isEdit ?
              <div>
                <label htmlFor="title" className="block text-lg font-medium text-gray-900"
                >Priorty</label>
                <select
                  id="task_Priorty"
                  name='Priorty'
                  className="
                                mt-0.5 w-full h-auto border-orange-600 border-2 text-xl p-2 rounded  shadow-lg 
                  focus:shadow-orange-200 focus:outline-orange-400 rounded-xl
                  "
                  onChange={onChangeText}
                  value={todoTask.Priorty}

                >
                  <option value="Low" defaultValue>Low</option>
                  <option value="Medium" >Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              :
              <p
                className="mt-2 text-md text-pretty"
                onClick={handleEdit}
                name="description"
              >
                <span className='text-yellow-700 font-bold'>Priority </span>: {todoTask.Priorty}
              </p>
          }

          {
            isEdit ?
              <div>
                <label htmlFor="Description" className="block text-lg font-medium text-gray-900"
                >Description</label>
                <textarea
                  type="text"
                  autoComplete="text"
                  value={todoTask.description}
                  onChange={onChangeText}
                  onKeyDown={onKeyDownChange}
                  name="description"
                  className="
                 mt-0.5 w-full h-30 border-orange-600 border-2 text-sm p-2 rounded  shadow-lg 
                  focus:shadow-orange-200 focus:outline-orange-400
                  "
                />
              </div>
              :
              <p
                className="mt-2 text-md text-pretty"
                onClick={handleEdit}
                name="description"
              >
                <span className='text-yellow-700 font-bold'>Description: </span>{todoTask.description}
              </p>
          }



          {
            isEdit ?
              <div className='flex justify-end pt-5 gap-2'>
                <a
                  className="
              rounded-full border border-indigo-600 bg-indigo-600 px-6 
              py-2
              text-sm font-semibold text-white shadow-sm transition-colors
              hover:bg-indigo-700 focus-visible:ring-4 focus-visible:ring-indigo-200 
              focus-visible:outline-hidden"
                  onClick={handleSave}

                >
                  Save</a>

                <a
                  className=" 
                  rounded-full border border-red-600 bg-red-600 px-6 
                  py-2
                  text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 focus-visible:ring-4 focus-visible:ring-indigo-200 focus-visible:outline-hidden"

                  onClick={handleCancelButton}
                >
                  Cancel</a>

              </div>
              :
              <div className='flex justify-end pt-5 gap-2'>

                <a
                  className="
              rounded-full border border-indigo-600 bg-indigo-600 px-6 
              py-2
              text-sm font-semibold text-white shadow-sm transition-colors
              hover:bg-indigo-700 focus-visible:ring-4 focus-visible:ring-indigo-200 
              focus-visible:outline-hidden"
                  onClick={handleSave}

                >

                  Edit</a>

              </div>
          }





        </div>
      </article>



    </div>
  )
}
