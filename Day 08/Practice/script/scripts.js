// Current Date and Time displaying User defined js Function starts

function currentDateTime() {
    const date_time = new Date();
    document.querySelector("#pickingDateTime").textContent = date_time.toLocaleString();

}
currentDateTime();
setInterval(currentDateTime, 1000);

// Current Date and Time displaying User defined js Function Ends


// Contact Us form Submit Click Listener Starts

function confirmAndSubmit() {
    if (confirm("Are you sure?")) {
        document.getElementById("myForm").submit();
    }
}

// Contact Us form Submit Click Listener Ends 