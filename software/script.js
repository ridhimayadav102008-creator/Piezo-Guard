// PIEZO-GUARD SOFTWARE
// Demonstration data only. No real sensor connection.

let totalDetections = 0;
let paused = false;

const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

let values = [];

for (let i = 0; i < 80; i++) {
    values.push(180 + Math.random() * 30);
}


// CLOCK

function updateClock() {
    document.getElementById("clock").innerText =
        new Date().toLocaleString();
}

setInterval(updateClock, 1000);
updateClock();


// GRAPH

function drawGraph() {

    const width = canvas.clientWidth;
    const height = 230;

    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;

    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    ctx.clearRect(0, 0, width, height);

    // Grid

    ctx.strokeStyle = "#263b55";
    ctx.lineWidth = 1;

    for (let y = 20; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    // Signal

    ctx.beginPath();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;

    values.forEach((value, index) => {

        const x = (index / (values.length - 1)) * width;
        const y = height - (value / 500) * height;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }

    });

    ctx.stroke();
}


// SIMULATED LIVE SIGNAL

function updateSignal() {

    if (paused) return;

    const last = values[values.length - 1];

    let next = last + (Math.random() - 0.5) * 35;

    next = Math.max(20, Math.min(480, next));

    values.push(next);

    if (values.length > 80) {
        values.shift();
    }

    document.getElementById("frequency").innerText =
        Math.round(next);

    document.getElementById("signal").innerText =
        (1.5 + Math.random() * 1.5).toFixed(2);

    drawGraph();
}

setInterval(updateSignal, 500);


// CLASSIFICATION DEMO

function detect(type) {

    let frequency;
    let name;
    let response;
    let description;

    if (type === "normal") {

        frequency = Math.round(120 + Math.random() * 180);

        name = "Normal Vehicle";

        response = "Traffic event logged";

        description =
            "Normal vehicle vibration pattern selected. " +
            "The demo system records the traffic event.";

    }

    else if (type === "overload") {

        frequency = Math.round(15 + Math.random() * 50);

        name = "Overloaded Axle";

        response = "Overload alert generated";

        description =
            "Low-frequency rumble pattern selected. " +
            "The demo system generates an overload warning.";

    }

    else if (type === "crack") {

        frequency = Math.round(320 + Math.random() * 160);

        name = "Sub-Surface Crack";

        response = "Structural alert generated";

        description =
            "Hollow echo pattern selected. " +
            "The demo system flags a possible structural anomaly.";

    }


    // UPDATE DASHBOARD

    document.getElementById("frequency").innerText = frequency;

    document.getElementById("signal").innerText =
        (1.5 + Math.random() * 1.5).toFixed(2);


    // UPDATE RESULT

    document.getElementById("result").innerHTML = `
        <h3>${name}</h3>
        <p><b>Frequency:</b> ${frequency} Hz</p>
        <p><b>System Response:</b> ${response}</p>
        <p>${description}</p>
        <p class="note">
            Demonstration classification — not a real sensor or AI diagnosis.
        </p>
    `;


    // UPDATE TOTAL

    totalDetections++;

    document.getElementById("total").innerText =
        totalDetections;


    // UPDATE HISTORY

    const table = document.getElementById("historyTable");

    if (totalDetections === 1) {
        table.innerHTML = "";
    }

    const row = document.createElement("tr");

    const time = new Date().toLocaleTimeString();

    row.innerHTML = `
        <td>${time}</td>
        <td>${name}</td>
        <td>${frequency} Hz</td>
        <td>${response}</td>
    `;

    table.prepend(row);

    // Keep latest 10 entries

    while (table.children.length > 10) {
        table.removeChild(table.lastChild);
    }


    // Update graph with selected frequency

    values.push(frequency);

    if (values.length > 80) {
        values.shift();
    }

    drawGraph();

}


// INITIAL GRAPH

drawGraph();

window.addEventListener("resize", drawGraph);