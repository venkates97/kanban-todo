export const validateTaskName = (formData) => {
    if (!formData) {
        return false
    }
    if (!formData.taskName.trim()) {
        return false
    }
    return true
}

export const validateLastDelete = (verifyWord) => {

    if (verifyWord === "delete") {
        return true
    }
    return false
}