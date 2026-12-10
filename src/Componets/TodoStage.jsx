import React, { useContext, useState } from 'react'
// import { todoContext } from '../contextApi/ContextAPI'
import TaskCards from './TaskCards';

export default function TodoStage({ state ,data}) {

  // console.log("testing data: ",data)
    
    return (

        // stage craetion
        <div className="h-auto p-5 rounded bg-cyan-100 ">
            <h2 className='bg-green-200 text-center font-bold text-2xl p-5 m-5'>{state.toUpperCase()}</h2>
            {/* Todo task card creation  */}
            <div className='flex flex-wrap gap-5'>
                {
                    data.map((todo) => todo.status === state ? 
                    <TaskCards key={`${todo.id +100000}`} todo={todo} /> : null)
                }

            </div>
        </div>



    )
}
