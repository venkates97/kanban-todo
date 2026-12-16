<<<<<<< HEAD
import React, { useContext, useState } from 'react'
import TaskCards from './TaskCards';
import { todoContext } from '../contextApi/ContextAPI';
import LastElementDeletion from '../DialogWindows/LastElementDeletion';
import { showForm } from '../formFunction/showFormDialoge';
import { useDroppable } from '@dnd-kit/react';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';

=======
import { useContext } from 'react'
import TaskCards from './TaskCards';
import { todoContext } from '../contextApi/ContextAPI';
import { useDroppable } from '@dnd-kit/core';
import {
    SortableContext,
    rectSortingStrategy,
} from '@dnd-kit/sortable';
>>>>>>> mainv3

export default function TodoStatusColum({ state, data, handleSaveTodoTask, id, handleDelete, selectedTask, setSelectedTask }) {

<<<<<<< HEAD
    console.log("state:", state);

    const { ref } = useDroppable({
        id: state,
    })

    const { deleteCard, updateCard } = useContext(todoContext)
=======
    // Create Dropable Zone
    const { setNodeRef, isOver } = useDroppable({
        id: state,
    });
>>>>>>> mainv3

    // Create Task list which is based current state
    const statusTaskList = data.filter((task) => task.status == state)

    // dropZone Style
    const style = {
        backgroundColor: isOver ? '#f1f5f9' : '#f8fafc',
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
<<<<<<< HEAD
        <div
            ref={ref}
            className="
        mt-0 pt-0 
        rounded-xl border-2 border-green-600 shadow-md
        shadow-green-300 h-auto p-5 rounded-full
                  
         ">
            <h2 className='text-green-600 text-shadow- text-shadow-sky-300 mt-0 max-w-full text-center font-bold p-5 m-5'>{state.toUpperCase()}</h2>
            {/* Todo task card creation  */}
            <div className='grid grid-cols-2  gap-5'>
                <SortableContext items={data.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                    {
                        data.map((todo) => todo.status === state ?
=======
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
>>>>>>> mainv3
                            <TaskCards key={todo.id} todo={todo}
                                id={todo.id}
                                handleDelete={handleDelete}
                                handleSaveTodo={handleSaveTodo}
<<<<<<< HEAD
                            /> : null)
                    }
                </SortableContext>
=======
                                selectedTask={selectedTask}
                                setSelectedTask={setSelectedTask}
                            /> : null)
                    }

                </div>
>>>>>>> mainv3
            </div>
        </SortableContext>


    )
}
