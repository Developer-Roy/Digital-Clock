const time = document.getElementById("time");
const date = document.getElementById("date");
const ampmE1 = document.getElementById("ampm");

function updateClock() {
    // current date 
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // leading zero 
    hours = hours.toString().padStart(2, "0");
    minutes = minutes.toString().padStart(2, "0");
    seconds = seconds.toString().padStart(2, "0");


    const ampm = hours >= 12 ? "PM" : "AM";
    ampmE1.textContent = ampm;

    // 12 hour formate 
    hours = hours % 12 || 12;

    // trigger animation 
    // time.classList.add("sec-anim");


    setTimeout(() => {
        time.textContent = `${hours}:${minutes}:${seconds}`;
        // time.classList.remove("sec-anim");
    }, 150);


    const options = {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric"
    }

    date.textContent = now.toLocaleDateString("en-US", options);

}

setInterval(updateClock, 1000);

updateClock()