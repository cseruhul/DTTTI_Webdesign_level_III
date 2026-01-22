function date_time_picker(){
    const date_time = new Date();

    document.querySelector("#date_time_place").textContent = date_time.toLocaleString();
}

date_time_picker();
setInterval(date_time_picker, 1000);