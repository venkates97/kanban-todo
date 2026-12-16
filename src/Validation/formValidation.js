// This will validate the formdata which have the Task Title 
// and Its not should be empty
export const validateTaskName = (formData) => {
    if (!formData) {                           //validate if user provide Empty box
        return false
    }
    if (!formData.taskName.trim()) {           //validate if user provide space
        return false
    }
    return true
}

// Get user conformation to clear all task data from the localStorage
// also validate when it will clear the last task
export const validateLastDelete = (verifyWord) => {
    if (verifyWord === "delete") {      //request user to provide delete word
        return true
    }
    return false
}