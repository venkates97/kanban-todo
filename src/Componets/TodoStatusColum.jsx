import { useContext } from 'react'
import TaskCards from './TaskCards';
import { todoContext } from '../contextApi/ContextAPI';
import { useDroppable } from '@dnd-kit/core';
import {
    SortableContext,
    rectSortingStrategy,
} from '@dnd-kit/sortable';

export default function TodoStatusColum({ state, data, handleSaveTodoTask, id, handleDelete, selectedTask, setSelectedTask }) {

    // Create Dropable Zone
    const { setNodeRef, isOver } = useDroppable({
        id: state,
    });

    // Create Task list which is based current state
    const statusTaskList = data.filter((task) => task.status == state)

    // dropZone Style
    const style = {
        backgroundColor: isOver ? '#f1f5f9' : 'white',
        padding: '16px',
        borderRadius: '8px',
        minHeight: '300px',
    };

    // Pasiing the current edited task data to save and render
    const handleSaveTodo = (todoTask) => {
        console.log("Parent Todo task Save")
        handleSaveTodoTask(todoTask)
    }

    return (

        // stage craetion
        <SortableContext
            items={statusTaskList.map((t) => t.id)}
            strategy={rectSortingStrategy}
        >
            <div
                ref={setNodeRef}
                style={style}
                className="
                    mt-0 pt-0 
                    h-full
                    rounded-xl border-2 border-green-600 shadow-md
                    shadow-green-300 h-auto p-5 rounded-full
                   
         
                    ">
                
                {/* Task status colums */}
                <h2 className='text-green-600 text-shadow-xl
                 text-shadow-sky-300 mt-0 max-w-full text-center font-bold p-5 m-5'
                >{state.toUpperCase()}
                </h2>

                {/* Todo task card creation  */}
                <div className='grid grid-cols-2  gap-5'>
                    {
                        // based on curent status list card will render
                        statusTaskList.map((todo) => todo.status === state ?
                            <TaskCards key={todo.id} todo={todo}
                                id={todo.id}
                                handleDelete={handleDelete}
                                handleSaveTodo={handleSaveTodo}
                                selectedTask={selectedTask}
                                setSelectedTask={setSelectedTask}
                            /> : null)
                    }

                </div>
            </div>
        </SortableContext>


    )
}
