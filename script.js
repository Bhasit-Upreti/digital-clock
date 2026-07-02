const clock = document.getElementById("clock");
const country = document.getElementById("country");

setInterval(() => {

    const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: country.value,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    clock.textContent = formatter.format(new Date());

}, 1000);