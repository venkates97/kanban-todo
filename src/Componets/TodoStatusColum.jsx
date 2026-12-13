import React, { useContext, useState } from 'react'
// import { todoContext } from '../contextApi/ContextAPI'
import TaskCards from './TaskCards';
import { todoContext } from '../contextApi/ContextAPI';
import LastElementDeletion from '../DialogWindows/LastElementDeletion';
import { showForm } from '../formFunction/showFormDialoge';

export default function TodoStatusColum({ state, data, handleSaveTodoTask }) {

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
        <div className="
            mt-0 pt-0 
            rounded-xl border-2 border-green-600 shadow-md
            shadow-green-300 h-auto p-5 rounded-full
         
         
         ">
            <h2 className='text-green-600 text-shadow- text-shadow-sky-300 mt-0 max-w-full text-center font-bold p-5 m-5'>{state.toUpperCase()}</h2>
            {/* Todo task card creation  */}
            <div className='grid grid-cols-2  gap-5'>
                {
                    data.map((todo) => todo.status === state ?
                        <TaskCards key={todo.id} todo={todo}
                            handleDelete={handleDelete}
                            handleSaveTodo={handleSaveTodo}
                        /> : null)
                }

            </div>
        </div>



    )
}
