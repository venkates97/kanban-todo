import React, { useState } from 'react'
import { useContext } from 'react'
import { todoContext } from '../contextApi/ContextAPI'

export default function TaskCards({ todo,handleDelete }) {

  const { deleteCard, getlocalData, setLocalStrorage, updateCard } = useContext(todoContext)
  const [isEdit, setIsEdit] = useState(false)
  const [todoTask, settodoTask] = useState(todo)

  // console.log("toto Task: ", todoTask);


  // const handleDelete = (event) => {
  //   console.log(todo.id)

  //   // it will delete on context APi
  //   deleteCard(todo.id)
  // }

  const onChangeText = (e) => {
    const { name, value } = e.target
    settodoTask({
      ...todoTask, [name]: value
    })

  }

  const handleEdit = (e) => {
    setIsEdit(!isEdit)
    console.log("tested from is edit",e.target.value);
    
  }

  const onKeyDownChange = (e) => {
    if (e.key == "Enter") {
      setIsEdit(!isEdit)
      console.log("in Fic ondition")

      updateCard(todoTask);

    }
  }


  return (
    <div className='w-full'>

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
         
            onClick={handleDelete(todoTask.id)}
          >
            X
          </a>

        </div>

        <div className={`${isEdit ? "bg-red-100" : null} border-t-2 border-black p-4 sm:p-6`}>

          {
            isEdit ?
              <div>
                <input
                  type="text"
                  autoComplete="text"
                  value={todoTask.taskName}
                  onChange={onChangeText}
                  onKeyDown={onKeyDownChange}
                  name="taskName"
                  className="mt-0.5 w-full h-auto border-green-400 border-2 text-xl p-2 rounded  shadow-lg "
                />
                <p className='text-sm text-red-400'>press Enter to Save</p>
              </div>
              :

              <h3
                className="text-lg font-semibold"
                onClick={handleEdit}
                name="taskName"
              >{todoTask.taskName}</h3>
          }


{
  isEdit ?
              <div>
                <input
                  type="text"
                  autoComplete="text"
                  value={todoTask.description}
                  onChange={onChangeText}
                  onKeyDown={onKeyDownChange}
                  name="description"
                  className="mt-0.5 w-full h-auto border-green-400 border-2 text-xl p-2 rounded  shadow-lg "
                />
                <p className='text-sm text-red-400'>press Enter to Save</p>
              </div>
              :
               <p 
               className="mt-2 text-sm text-pretty"
               onClick={handleEdit}
               name="description"
               >
            {todoTask.description}
          </p>
}


         
        </div>
      </article>



    </div>
  )
}
