// This funtion will Add the new Task details in the the data
export const submitForm = (formData, data, setdata, setLocalStrorage, id_counter) => {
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
    setLocalStrorage(updatedFormData)       //added in the local storage
    setdata(updatedFormData)                //Added in th Context Api
    console.log("Sucessufully Form submitted")
    return updatedFormData
}