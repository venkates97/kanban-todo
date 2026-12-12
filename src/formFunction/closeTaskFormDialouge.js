export const closeForm = (id) => {

        const cancelElement = document.getElementById(id)
        console.log("Close Button Clicked in the Form")
        cancelElement.close();
}