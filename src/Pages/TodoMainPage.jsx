import React, { use, useContext, useEffect, useState } from 'react'
import HeaderCard from '../Componets/HeaderCard'
import { todoContext } from '../contextApi/ContextAPI';
import AddTaskButton from '../Componets/AddTaskButton';
import TaskForm from '../DialogWindows/TaskForm';
import LastElementDeletion from '../DialogWindows/LastElementDeletion';
import TodoStatusColum from '../Componets/TodoStatusColum';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import TaskCards from '../Componets/TaskCards';
import { showForm } from '../formFunction/showFormDialoge';
import EditTaskForm from "../DialogWindows/EditTaskForm"

export default function TodoMainPage() {

  const { deleteCard } = useContext(todoContext)
  const [selectedTask, setSelectedTask] = useState(null);
  const [activeId, setActiveId] = useState(null);

  const { state, data, setdata, setLocalStrorage,
    getLocalStroageData, clearLocalStorage,
    updateCard } = useContext(todoContext);

  console.log("this is task list data from Todo Mainpage \n", data)

  // Used to get data from local strorgae

  const handleSaveTodoTask = (todoTask) => {
    updateCard(todoTask);
    getLocalStroageData();
  }

  console.log("data:", data)


  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Prevents accidental drags on click
      },
    })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setdata((items) => {
      const oldIndex = items.findIndex((t) => t.id === active.id);
      if (oldIndex === -1) return items;

      const activeTask = items[oldIndex];

      // 1. காலியாக உள்ள Column மேல் டிராப் செய்தால்
      if (state.includes(over.id)) {
        if (activeTask.status === over.id) return items;
        const updatedItems = [...items];
        updatedItems[oldIndex] = {
          ...updatedItems[oldIndex],
          status: over.id,
        };

        setLocalStrorage(updatedItems)
        return updatedItems;
      }

      // 2. வேறொரு கார்டின் மேல் டிராப் செய்தால்
      const overTask = items.find((t) => t.id === over.id);
      if (overTask) {
        const newIndex = items.findIndex((t) => t.id === over.id);

        // ஒரே காலம்க்குள்ளேயே டிராக் செய்தால், ஸ்டேட்டஸை மாற்றாமல் வரிசையை மட்டும் மாற்றுவோம்
        if (overTask.status === activeTask.status) {
          const reorderedItems = arrayMove(items, oldIndex, newIndex);
          setLocalStrorage(reorderedItems)
          return [...reorderedItems];
        }

        // வேறொரு காலம் கார்டின் மேல் போட்டால், ஸ்டேட்டஸை மாற்றிவிட்டு வரிசைப்படுத்துவோம்
        const updatedItems = [...items];
        updatedItems[oldIndex] = {
          ...updatedItems[oldIndex],
          status: overTask.status,
        };  
        const arrangedItems = arrayMove(updatedItems, oldIndex, newIndex)
                setLocalStrorage(arrangedItems)

        return arrangedItems
      }

      return items;
    });
  };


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

  useEffect(() => {
    // Helps data will collect from the local storage
    getLocalStroageData()


    return () => {
      console.log("UseEfect is running Collected local storage data")
    }
  }, [])



  return (
    <div className='h-auto'>

      {/* DIALOG Tag element which have the add Task Form */}
      <TaskForm data={data} setdata={setdata} />
      <EditTaskForm
        selectedTask={selectedTask}
        setSelectedTask={setSelectedTask}
        handleSaveTodoTask={handleSaveTodoTask}
        onClose={() => setSelectedTask(null)}
      />
      <LastElementDeletion clearLocalStorage={clearLocalStorage} />

      <HeaderCard />  {/* Get Header Component  Which Contains the Heading text and Add button*/}


      {/* Task Stage/Staus column will be create based on state/stautus counts */}
      <div className=' h-full w-full'>
        {/* bg-fuchsia-100 */}

   

        {

          (!data) ?
            <div className='w-full h-100 flex justify-center items-center flex-col gap-5'>
              <h1 className='text-3xl'>Create new task to display</h1>
              <AddTaskButton />
            </div>
            :
            <div className=" 
            p-5 h-full 
            min-w-120
            grid  gap-4 
            xs:grid-cols-1 
            sm:grid-cols-1 sm:text-sm
            md:grid-cols-2 md:text-md
            lg:grid-cols-2 lg:text-sm
            xl:grid-cols-3
            2xl:grid-cols-3
            ">



              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
                onDragStart={handleDragStart}
              >
                {/* Createing Todo Status Coloums */}
                {
                  state.map((element) => {
                    const count = 1;
                    return <TodoStatusColum
                      key={`${count}-${element}`} state={element}
                      id={state}
                      data={data}
                      handleSaveTodoTask={handleSaveTodoTask}
                      handleDelete={handleDelete}
                      selectedTask={selectedTask}
                      setSelectedTask={setSelectedTask}
                    />
                  })
                }


                <DragOverlay>
                  {activeId ? (
                    <div className="dragging-card">
                      {/* இங்கே இழுக்கப்படும் கார்டுக்கான அதே டிசைனைக் கொடுங்கள் */}

                      {
                        data.map((task) => {
                          if (task.id == activeId) {
                            return (
                              <TaskCards todo={task}
                                id={task.id}
                                handleDelete={handleDelete}
                                handleSaveTodo={handleSaveTodoTask}
                              />
                            )

                          }
                        })
                      }

                    </div>
                  ) : null}
                </DragOverlay>

              </DndContext>
            </div>
        }



      </div>

    </div>
  )
}
