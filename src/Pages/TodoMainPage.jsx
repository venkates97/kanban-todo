import React, { use, useContext, useEffect } from 'react'
import HeaderCard from '../Componets/HeaderCard'
import { todoContext } from '../contextApi/ContextAPI';
import AddTaskButton from '../Componets/AddTaskButton';
import TaskForm from '../DialogWindows/TaskForm';
import LastElementDeletion from '../DialogWindows/LastElementDeletion';
import TodoStatusColum from '../Componets/TodoStatusColum';
import { arrayMove } from '@dnd-kit/sortable';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, closestCorners } from '@dnd-kit/core';
export default function TodoMainPage() {


  const { state, data, setdata,
    getLocalStroageData, clearLocalStorage, setLocalStrorage,
    updateCard } = useContext(todoContext);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // 5px நகர்த்தினால் தான் டிராக் ஆகும், கிளிக் பட்டன்கள் வேலை செய்யும்
      },
    })
  );

  console.log("this is task list data from Todo Mainpage \n", data)

  // Used to get data from local strorgae

  const handleSaveTodoTask = (todoTask) => {
    updateCard(todoTask);
    getLocalStroageData();
  }

  console.log("data:", data)

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;


    // if (event.canceled) return;

    console.log("Target: ", over)
    console.log("source :", active.id)

    let updatedData = data.map((task) => {
      if (task.id == active.id) {
        return { ...task, status: over.id }
      } else {
        return task
      }
    })

    setdata(updatedData)
    setLocalStrorage(updatedData);
    console.log("targetTask: ", data);






    setdata((items) => {
      const oldIndex = items.findIndex((t) => t.id === active.id);
      const newIndex = items.findIndex((t) => t.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  useEffect(() => {
    // Helps data will collect from the local storage
    getLocalStroageData()

    return () => {
      console.log("UseEfect is running Collected local storage data")
    }
  }, [])



  return (
    <div className='h-[98%]'>

      {/* DIALOG Tag element which have the add Task Form */}
      <TaskForm data={data} setdata={setdata} />
      <LastElementDeletion clearLocalStorage={clearLocalStorage} />

      <HeaderCard />  {/* Get Header Component  Which Contains the Heading text and Add button*/}


      {/* Task Stage/Staus column will be create based on state/stautus counts */}
      <div className=' h-full w-full'>
        {/* bg-fuchsia-100 */}

        {/* if Todo data is not there Ask user to create one 
            if there is a data it will push to create task status coilum first
            */}

        {

          (!data) ?
            <div className='w-full h-100 flex justify-center items-center flex-col gap-5'>
              <h1 className='text-3xl'>Create new task to display</h1>
              <AddTaskButton />
            </div>
            :
            <div className=" 
            p-5 h-full grid  gap-4 
            xs:grid-cols-1 
            sm:grid-cols-2 sm:text-sm
            md:grid-cols-2 md:text-md
            lg:grid-cols-3 
            xl:grid-cols-3
            ">

              <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>

                  {/* Createing Todo Status Coloums */}
                  {
                    state.map((element) => {
                      const count = 1;
                      return <TodoStatusColum
                        key={`${count}-${element}`} state={element}
                        data={data}
                        handleSaveTodoTask={handleSaveTodoTask}
                      />
                    })
                  }


              </DndContext>

            </div>
        }



      </div>




    </div >
  )
}
