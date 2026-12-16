import React, { useState } from 'react'
import { useContext } from 'react'
import { todoContext } from '../contextApi/ContextAPI'
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import EditTaskButton from './EditTaskButton';
import { showForm } from '../formFunction/showFormDialoge';
import EditSharpIcon from '@mui/icons-material/EditSharp';

export default function TaskCards({ todo, handleDelete, handleSaveTodo, id, selectedTask, setSelectedTask }) {

  const { deleteCard, getlocalData, setLocalStrorage, updateCard } = useContext(todoContext)
  const [isEdit, setIsEdit] = useState(false)
  const [todoTask, settodoTask] = useState(todo)


  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });


  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    padding: '12px 16px',
    marginBottom: '8px',
    backgroundColor: '#ffffff',
    // border: '1px solid #cbd5e1',
    // borderRadius: '8px',
    cursor: 'grab',
  };

  // console.log("toto Task: ", todoTask);

  const handleEditClick = (e) => {
    e.stopPropagation()
    console.log("edit button clicked")
    setSelectedTask(todo);
    // showForm("editTaskWindow")
  };

  const handleCloseModal = () => {
    setSelectedTask(null);
  };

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

  const handleEditButton = () => {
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
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      <div

        className='
    w-full min-w-30
    sm:text
    '
      >

        {/* Display TodoCards */}

        <article
          className="border-2 border-black bg-white  text-black shadow-[4px_4px_0_0,8px_8px_0_0] shadow-black"

        >
          <div className="bg-yellow-200 p-3 flex justify-between">
            <div className="flex items-center justify-between">
              <strong className="font-bold uppercase">{todoTask.taskName}</strong>


            </div>

            {/* Delete Button */}
            <a
              className="inline-flex items-center 
            justify-center rounded-full border border-indigo-600 bg-indigo-600 p-1 
            font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 
            focus-visible:ring-4 focus-visible:ring-indigo-200 focus-visible:outline-hidden
            px-2
            "

              onClick={handleDeleteFunction}
            >
              X
            </a>

          </div>

          <div className={`${isEdit ? "bg-red-100" : null} border-t-2 border-black p-2`}>

            <h3
              className=" font-semibold"
              onClick={handleEdit}
              name="taskName"
            >
              <span className='text-yellow-700  font-bold'>Task Name: </span>
              {todoTask.taskName}
            </h3>

            <p
              className="mt-2  text-pretty"
              onClick={handleEdit}
              name="Status"
            >
              <span className='text-yellow-700 font-bold'>Status </span>: {todoTask.status}
            </p>


            {/* Priorty edit  */}

            <p
              className="mt-2  text-pretty"
              onClick={handleEdit}
              name="description"
            >
              <span className='text-yellow-700 font-bold'>Priority </span>: {todoTask.Priorty}
            </p>


            <p
              className="mt-2  text-pretty"
              onClick={handleEdit}
              name="description"
            >
              <span className='text-yellow-700 font-bold'>Description: </span>{todoTask.description}
            </p>

            <div className='flex justify-end pt-2 gap-2'>

              <EditSharpIcon fontSize="small" color='primary' onClick={handleEditClick} />
            </div>

          </div>
        </article>

      </div>
    </div>
  )
}
