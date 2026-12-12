export const api = {
    getLocalStrorageData: (setdata) => {
        console.log("i am in new api call")

        const todoList = localStorage.getItem("task_Details")

        console.log(JSON.parse(todoList))
        !todoList ? null :setdata(JSON.parse(todoList))

        return console.log("Sucessfullly fecth local strorage");

    }
}