import { useContext, useEffect, useState } from 'react'
import HeaderCard from '../Componets/HeaderCard'
import { todoContext } from '../contextApi/ContextAPI';
import AddTaskButton from '../Componets/AddTaskButton';
import TaskForm from '../DialogWindows/TaskForm';
import LastElementDeletion from '../DialogWindows/LastElementDeletion';
import TodoStatusColum from '../Componets/TodoStatusColum';
import { arrayMove } from '@dnd-kit/sortable';
import TaskCards from '../Componets/TaskCards';
import { showForm } from '../formFunction/showFormDialoge';
import EditTaskForm from "../DialogWindows/EditTaskForm"
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';


export default function TodoMainPage() {

  // UseContext for context api central store
  const {
    state, data, setdata,               //data is from local storage
    setLocalStrorage, getLocalStroageData, clearLocalStorage,    //local Storage functionality 
    updateCard, deleteCard               // update and delete card functions
  } = useContext(todoContext);


  // Required UseStates
  const [selectedTask, setSelectedTask] = useState(null);   // used for Edit Task form
  const [activeId, setActiveId] = useState(null);           // Used in Dragand drop functions

  // This is Sensor used for drag and drop which is watch the draging function
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Prevents accidental drags on click
      },
    })
  );

  console.log("this is task list data from local Storage \n", data)

  //--------------------------------------------------------------------
  // Functions
  //--------------------------------------------------------------------

  // Used to Update task and get refreshed local strorgae
  const handleSaveTodoTask = (todoTask) => {
    updateCard(todoTask);
    getLocalStroageData();
  }

  // will run when the drag and drop is activated
  const handleDragStart = (event) => {
    setActiveId(event.active.id);      //update Active id it will use to show draging task
  };

  //When drag is ended what shoud be happen
  const handleDragEnd = (event) => {
    setActiveId(null);                       // set active id null to stop the overlay task showing
    const { active, over } = event;
    if (!over || active.id === over.id) return;  //if DND is canceled no change

    // When droped on empty coloum 
    setdata((items) => {
      const oldIndex = items.findIndex((t) => t.id === active.id);
      if (oldIndex === -1) return items;
      const activeTask = items[oldIndex];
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
      // when droped on another cards
      const overTask = items.find((t) => t.id === over.id);
      if (overTask) {
        const newIndex = items.findIndex((t) => t.id === over.id);

        if (overTask.status === activeTask.status) {
          const reorderedItems = arrayMove(items, oldIndex, newIndex);
          setLocalStrorage(reorderedItems)
          return [...reorderedItems];
        }

        // When droped on another coloum and cards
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

  // Delete Task Cards
  const handleDelete = (id) => {
    console.log("delete id: ", id)
    console.log("Length of data: ", data.length)
    if (data.length > 1) {
      // it will delete on context APi untill remain one task
      deleteCard(id)
    } else {
      showForm("lastElementDelete")    // get Use validation for deletion
    }
  }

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
    <div className='h-auto'>

      {/* DIALOG Tag element which have the add Task Form */}
      <TaskForm data={data} setdata={setdata} />       {/* Add task Form Dialog */}
      <LastElementDeletion clearLocalStorage={clearLocalStorage} />    {/*//Last element deletion validation */}
      <EditTaskForm                                   // Edit Task details
        selectedTask={selectedTask}
        setSelectedTask={setSelectedTask}
        handleSaveTodoTask={handleSaveTodoTask}
        onClose={() => setSelectedTask(null)}
      />

      {/* Get Header Component  Which Contains the Heading text and Add button*/}
      <HeaderCard />

      {/* Task Stage/Staus column will be create based on status counts */}
      <div className=' h-full w-full'>
        {
          (!data) ?
            // if no there is no task data show only Add task button to create it
            <div className='w-full h-100 flex justify-center items-center flex-col gap-5'>
              <h1 className='text-3xl'>Create new task to display</h1>
              <AddTaskButton />
            </div>
            :
            // If Task is there it will show task details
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
              {/* Drag and drop Area  */}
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
                    return <TodoStatusColum                       // Task status Coloum wil be created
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

                {/* It wil show the Task card when its draging */}
                <DragOverlay>
                  {activeId ? (         //based on the active id aviable it will show cards otherwise 
                    <div className="dragging-card">
                      {
                        data.map((task) => {
                          if (task.id == activeId) {
                            return (
                              <TaskCards todo={task}   // Draging Card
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
