import React, { useContext, useState } from 'react'
import { todoContext } from '../contextApi/ContextAPI'
import TaskCards from './TaskCards';

export default function TodoStage({ state, data }) {

    const { todoData } = useContext(todoContext);


    return (

        // stage craetion
        <div className="h-32 rounded bg-cyan-100">
            <h2>{state.toUpperCase()}</h2>
            {/* Todo task card creation  */}
            {

                data.map((todo) => todo.status === state ? <TaskCards todo={todo} /> : <></>)


            }

        </div>



    )
}
