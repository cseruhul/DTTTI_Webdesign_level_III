
// Date and time Function starts
function date_and_time() {
    const dateAndTime = new Date();
    document.querySelector("#date_time_place").textContent = dateAndTime.toLocaleString();
}
date_and_time();
setInterval(date_and_time, 1000);
// Date and time Function ends