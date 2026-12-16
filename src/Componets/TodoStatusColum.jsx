import React, { useContext, useState } from 'react'
// import { todoContext } from '../contextApi/ContextAPI'
import TaskCards from './TaskCards';
import { todoContext } from '../contextApi/ContextAPI';
import LastElementDeletion from '../DialogWindows/LastElementDeletion';
import { showForm } from '../formFunction/showFormDialoge';
import {
  SortableContext,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';

export default function TodoStatusColum({ state, data, handleSaveTodoTask,id ,handleDelete,selectedTask, setSelectedTask}) {

    const { deleteCard, updateCard } = useContext(todoContext)

    const { setNodeRef, isOver } = useDroppable({
    id: state, 
});

const statusTaskList = data.filter((task)=>task.status == state )
console.log(state," ",statusTaskList);


const style = {
    backgroundColor: isOver ? '#f1f5f9' : '#f8fafc',
    padding: '16px',
    borderRadius: '8px',
    minHeight: '300px',
  };
    // const handleDelete = (id) => {
    //     console.log("delete id: ", id)
    //     console.log("Length of data: ", data.length)

    //     if (data.length > 1) {
    //         // it will delete on context APi untill remain one task
    //         deleteCard(id)
    //     } else {
    //         showForm("lastElementDelete")

    //     }
    // }

    const handleSaveTodo = (todoTask) => {
        console.log("Parent Todo task Save")
        handleSaveTodoTask(todoTask)
        // updateCard(todoTask);
    }

    return (

        // stage craetion

        <SortableContext
          items={statusTaskList.map((t) => t.id )}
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
            <h2 className='text-green-600 text-shadow- text-shadow-sky-300 mt-0 max-w-full text-center font-bold p-5 m-5'>{state.toUpperCase()}</h2>
            {/* Todo task card creation  */}
            <div className='grid grid-cols-2  gap-5'>
                {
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
