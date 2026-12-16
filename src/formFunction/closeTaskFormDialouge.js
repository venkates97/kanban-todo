// Close the dialoge Model based on the ID
export const closeForm = (id) => {
        const cancelElement = document.getElementById(id)
        console.log("Close Button Clicked in the Form")
        cancelElement.close();
}