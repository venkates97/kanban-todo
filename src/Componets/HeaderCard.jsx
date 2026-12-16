import AddTaskButton from './AddTaskButton'

// {/* Header Componet function in Todo Task page */}
export default function () {

    return (

        //   Header Componet with Heading Text and Add Task button 
        <div>
            <div className='bg-amber-100 p-3 flex justify-between h-20 min-w-120'>
                {/* Welcome Heading */}
                <h1 className="text-xl p-1 font-bold text-gray-900 ">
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
