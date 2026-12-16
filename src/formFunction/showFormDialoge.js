// This function will always open the dialog model based on the id
export const showForm=(id)=>{
const getFormElement = document.getElementById(id)   //Get element by the dialag id
    console.log("Add Task Button Clicked and Form Dialog Box will be open");
    getFormElement.showModal()    // open the requied Modle based on ID
}