export const validateTaskName =(formData)=>{

    if (!formData) {
        return false
    }
if (!formData.taskName.trim()) {
    return false
}

return true

}