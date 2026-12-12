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
        <div className="h-auto p-5 rounded bg-cyan-100 ">
            <h2 className='bg-green-200 text-center font-bold text-2xl p-5 m-5'>{state.toUpperCase()}</h2>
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
