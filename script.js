const R = 8.4611e-5;
const E = 2.7183;

function calculateFinalPopulation() {
    let time = parseFloat(document.getElementById("input-time").value);
    let popu = parseFloat(document.getElementById("input-population").value);

    let P = popu * E ** (R * time);

    document.getElementById("result").innerText = 
        `The Final Population is ${P}`;
}
