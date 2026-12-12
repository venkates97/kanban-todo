import React, { useContext, useState } from 'react'
// import { todoContext } from '../contextApi/ContextAPI'
import TaskCards from './TaskCards';
import { todoContext } from '../contextApi/ContextAPI';

export default function TodoStage({ state ,data}) {

const {deleteCard} = useContext(todoContext)
  
const handleDelete = (id) => {
    // console.log("delete id: ",id)

    // // it will delete on context APi
    // deleteCard(id)
  }
    
    return (

        // stage craetion
        <div className="mt-0 pt-0 rounded-xl border-2 border-green-600 shadow-md shadow-green-300 h-auto p-5 rounded ">
            <h2 className='text-green-600 text-shadow- text-shadow-sky-300 mt-0 max-w-full text-center font-bold text-2xl p-5 m-5'>{state.toUpperCase()}</h2>
            {/* Todo task card creation  */}
            <div className='flex flex-wrap gap-5'>
                {
                    data.map((todo) => todo.status === state ? 
                    <TaskCards key={todo.id} todo={todo} handleDelete ={handleDelete} /> : null)
                }

            </div>
        </div>



    )
}
