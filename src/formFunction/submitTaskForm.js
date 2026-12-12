

export const submitForm = (formData, data, setdata, setLocalStrorage,id_counter, setid_counter) => {

    

    console.log("Submission is In Progress");
    let updatedFormData;

    if (!data) {
        updatedFormData = [                   //collect formdata and adding ID based on tasklist length
            {
                ...formData, id: !id_counter ? 1 : id_counter
            }]
    } else {
        updatedFormData = [                   //collect formdata and adding ID based on tasklist length
            ...data,
            {
                ...formData, id: !id_counter ? 0 : id_counter + 1
            }]
    }


    console.log("updatedFormData: ", updatedFormData)
    
    // localStorage.setItem("task_Details", JSON.stringify(updatedFormData))
    setLocalStrorage(updatedFormData)
    setdata(updatedFormData)
    console.log("Sucessufully Form submitted")
    return updatedFormData

}