const gateSelect = document.getElementById("gate");
const inputAButton = document.getElementById("inputA");
const inputBButton = document.getElementById("inputB");
const inputBContainer = document.getElementById("inputBContainer");

const outputElement = document.getElementById("output");
const gateSymbol = document.getElementById("gateSymbol");
const wireA = document.getElementById("wireA");
const wireOutput = document.getElementById("wireOutput");
const description = document.getElementById("description");

const tableHeader = document.getElementById("tableHeader");
const truthTable = document.getElementById("truthTable");

let A = 0;
let B = 0;

const descriptions = {
    AND: "AND gate produces 1 only when both inputs are 1.",
    OR: "OR gate produces 1 when at least one input is 1.",
    NOT: "NOT gate reverses the input: 0 becomes 1 and 1 becomes 0.",
    NAND: "NAND gate is the inverse of the AND operation.",
    NOR: "NOR gate is the inverse of the OR operation.",
    XOR: "XOR gate produces 1 when the inputs are different.",
    XNOR: "XNOR gate produces 1 when the inputs are equal."
};

function calculate(gate, a, b) {

    switch (gate) {
        case "AND":
            return a & b;

        case "OR":
            return a | b;

        case "NOT":
            return a ? 0 : 1;

        case "NAND":
            return (a & b) ? 0 : 1;

        case "NOR":
            return (a | b) ? 0 : 1;

        case "XOR":
            return a ^ b;

        case "XNOR":
            return a === b ? 1 : 0;

        default:
            return 0;
    }
}

function toggleInput(input) {

    if (input === "A") {
        A = A === 0 ? 1 : 0;
    }

    if (input === "B") {
        B = B === 0 ? 1 : 0;
    }

    updateSimulator();
}

function updateButtons() {

    inputAButton.textContent = A;
    inputBButton.textContent = B;

    inputAButton.classList.toggle("active", A === 1);
    inputBButton.classList.toggle("active", B === 1);
}

function updateSimulator() {

    const gate = gateSelect.value;

    const result = calculate(gate, A, B);

    gateSymbol.textContent = gate;
    outputElement.textContent = result;

    wireA.textContent = `A = ${A}`;
    wireOutput.textContent = `OUT = ${result}`;

    description.textContent = descriptions[gate];

    if (gate === "NOT") {
        inputBContainer.style.display = "none";
    } else {
        inputBContainer.style.display = "block";
    }

    updateButtons();
    generateTruthTable();
}

function generateTruthTable() {

    const gate = gateSelect.value;

    truthTable.innerHTML = "";

    if (gate === "NOT") {

        tableHeader.innerHTML = `
            <th>A</th>
            <th>Output</th>
        `;

        for (let a = 0; a <= 1; a++) {

            const result = calculate(gate, a, 0);

            truthTable.innerHTML += `
                <tr>
                    <td>${a}</td>
                    <td>${result}</td>
                </tr>
            `;
        }

        return;
    }

    tableHeader.innerHTML = `
        <th>A</th>
        <th>B</th>
        <th>Output</th>
    `;

    for (let a = 0; a <= 1; a++) {

        for (let b = 0; b <= 1; b++) {

            const result = calculate(gate, a, b);

            truthTable.innerHTML += `
                <tr>
                    <td>${a}</td>
                    <td>${b}</td>
                    <td>${result}</td>
                </tr>
            `;
        }
    }
}

gateSelect.addEventListener("change", updateSimulator);

updateSimulator();
