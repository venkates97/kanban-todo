import React, { useContext, useState } from 'react'
import TaskCards from './TaskCards';
import { todoContext } from '../contextApi/ContextAPI';
import LastElementDeletion from '../DialogWindows/LastElementDeletion';
import { showForm } from '../formFunction/showFormDialoge';
import { useDroppable } from '@dnd-kit/react';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';


export default function TodoStatusColum({ state, data, handleSaveTodoTask }) {

    console.log("state:", state);

    const { ref } = useDroppable({
        id: state,
    })

    const { deleteCard, updateCard } = useContext(todoContext)

    const handleDelete = (id) => {
        console.log("delete id: ", id)
        console.log("Length of data: ", data.length)

        if (data.length > 1) {
            // it will delete on context APi untill remain one task
            deleteCard(id)
        } else {
            showForm("lastElementDelete")

        }
    }

    const handleSaveTodo = (todoTask) => {
        console.log("Parent Todo task Save")
        handleSaveTodoTask(todoTask)
        // updateCard(todoTask);
    }

    return (

        // stage craetion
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
                            <TaskCards key={todo.id} todo={todo}
                                id={todo.id}
                                handleDelete={handleDelete}
                                handleSaveTodo={handleSaveTodo}
                            /> : null)
                    }
                </SortableContext>
            </div>
        </div>



    )
}
