/*
function getDateTime() {
    const currentDate = new Date();
    const currentDateAndTime = currentDate.toLocaleString();
    return currentDateAndTime;
}

document.getElementById('date_time').innerHTML = getDateTime();
*/
// const dateToDisplay = document.getElementById("date_time")
// dateToDisplay.innerHTML = getDateTime();


function getCurrentDate() {
    const currDateTime = new Date();
    const returnDateTime = currDateTime.toLocaleString();

    document.querySelector('#date_time').textContent = returnDateTime;
}

getCurrentDate();
setInterval(getCurrentDate, 1000);
