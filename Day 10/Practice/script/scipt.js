function setDate(){
    const date_time = new Date();

    document.querySelector("#dateplace").textContent = date_time.toLocaleString();
}

setDate();
setInterval(setDate, 1000);