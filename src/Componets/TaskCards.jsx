import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import EditSharpIcon from '@mui/icons-material/EditSharp';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';

export default function TaskCards({ todo, handleDelete, id, setSelectedTask }) {

  // Use States
  const [todoTask, settodoTask] = useState(todo)

  // Use Sortable for create drag element and sort element
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  // Style During the drag Event
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    marginBottom: '8px',
    backgroundColor: '#ffffff',
    cursor: "grab",
  };

  // When Edit button is clicked in the Card
  // Selected task will pass to Dialog model and open
  const handleEditClick = (e) => {
    e.stopPropagation()
    console.log("edit button clicked")
    setSelectedTask(todo);
  };

  // Delete the task card
  const handleDeleteFunction = () => {
    console.log("Delete Task card request initiated")
    handleDelete(todo.id)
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
        '>

        {/* Display TodoCards */}
        <article
          className="
            text-black 
              shadow-[4px_4px_0_0,8px_8px_0_0] shadow-black border-2 border-black
              ">
          <div className="bg-yellow-200 p-3 flex justify-between">

            {/* Titile Bar */}
            <div className="flex items-center justify-between">
              <strong className="font-bold uppercase">{todoTask.taskName}</strong>
            </div>

            {/* Delete Button */}
            <HighlightOffIcon onClick={handleDeleteFunction}/>
          </div>

          <div className="border-t-2 border-black p-2">

            {/* Task Name */}
            <h3
              className=" font-semibold"
              name="taskName"
            >
              <span className='text-yellow-700  font-bold'>Task Name: </span>
              {todoTask.taskName}
            </h3>

            {/* Task Status */}
            <p
              className="mt-2  text-pretty"
              name="Status"
            >
              <span className='text-yellow-700 font-bold'>Status </span>: {todoTask.status}
            </p>

            {/* Task Priorty*/}
            <p
              className="mt-2  text-pretty"
              name="Priorty"
            >
              <span className='text-yellow-700 font-bold'>Priority </span>: {todoTask.Priorty}
            </p>

            {/* Task Description */}
            <p
              className="mt-2  text-pretty"
              name="description"
            >
              <span className='text-yellow-700 font-bold'>Description: </span>{todoTask.description}
            </p>

            {/* Edit Button */}
            <div className='flex justify-end pt-2 gap-2'>
              <EditSharpIcon fontSize="small" color='primary' onClick={handleEditClick} />
            </div>

          </div>
        </article>

      </div>
    </div>
  )
}
