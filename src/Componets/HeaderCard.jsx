import React from 'react'
import AddTaskButton from './AddTaskButton'



// {/* Header Componet function in Todo Task page */}
export default function () {



    return (
        //   Header Componet with Heading Text and Add Task button 

        <div>
            <div className='bg-amber-100 p-3 flex justify-between'>
                <h1 className="text-2xl p-3 font-bold text-gray-900 sm:text-2xl">
                    Welcome to Personilized Kanban
                    <strong className="text-indigo-600"> Kanban Todo  </strong>
                    Task board
                </h1>

                {/* Get Task button for Adding Task */}
                <AddTaskButton />

            </div>


        </div>



    )
}
