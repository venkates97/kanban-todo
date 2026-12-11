import React, { useContext, useEffect } from 'react'
import HeaderCard from '../Componets/HeaderCard'
import TodoStage from '../Componets/TodoStage'
import { todoContext } from '../contextApi/ContextAPI';
import AddTaskButton from '../Componets/AddTaskButton';

export default function TodoMainPage() {

  // const state = ["new", "In Progress", "Done"]

  const { state } = useContext(todoContext);
  const { data } = useContext(todoContext);
  const { setLocalStrorage ,getIDinlocalStrorage} = useContext(todoContext);
  const { getlocalData } = useContext(todoContext);

  // Save data to local strorage
// setLocalStrorage()

// Used to get data from local strorgae
useEffect(() => {
    // console.log("useEffect is completed");


  getlocalData();
  getIDinlocalStrorage()
  

}, [])


      // console.log("data:",data)
  return (
    <div className='h-[98%]'>
      {/* Get Header Component */}
      <HeaderCard />

      {/* Task Stage Coulum will be create based on state counts */}
      <div className='bg-black h-full w-full'>

        {/* if Todo data is not there Ask user to create one 
            if there is a data it will push to create status coilum first
            */}

        {
          !data?
            <div className='w-full h-100 flex justify-center items-center flex-col gap-5'>
              <h1 className='text-3xl text-white'>Create new task to display</h1>
              <AddTaskButton/>
            </div>
            :
            <div className=" p-5 h-full grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
              {
                state.map((element) => {
                  const count = 1;
                  return <TodoStage key={`${count}-${element}`} state={element} data ={data} />
                })
              }

            </div>
        }



      </div>
      {
        // todoData.filter()
      }



    </div>
  )
}
