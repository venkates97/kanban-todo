import EditTaskForm from "../DialogWindows/EditTaskForm";

export const showForm=(id,task)=>{
const getFormElement = document.getElementById(id)
    console.log("Add Task Button Clicked and Form Dialog Box will be open");
    getFormElement.showModal()
}