function date_time_picker() {
    const dateTime = new Date();

    document.querySelector("#date_time_placer").textContent = dateTime.toLocaleString();
}

date_time_picker();
setInterval(date_time_picker, 1000);