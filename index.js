// Main app conainer
const app = document.getElementById("app");

// Title
const heading = document.createElement("h1");
heading.textContent = "Odds and Events";
app.appendChild(heading);

// Elements
const form = document.createElement("form");
const input = document.createElement("input");
const addButton = document.createElement("button");

// Setting Attributes
input.type = "number";
input.placeholder = "Enter a number";

addButton.textContent = "Add number";
addButton.type = "submit";

const sortOneButton = document.createElement("button");
sortOneButton.textContent = "Sort 1";
sortOneButton.type = "button";

const sortAllButton = document.createElement("button");
sortAllButton.textContent = "Sort All";
sortAllButton.type = "button";

form.appendChild(input);
form.appendChild(addButton);
form.appendChild(sortOneButton);
form.appendChild(sortAllButton);
app.appendChild(form);

let bank = [];
let odds = [];
let evens = [];

const bankDisplay = document.createElement("div");
const oddsDisplay = document.createElement("div");
const evensDisplay = document.createElement("div");


// Headings
const bankHeading = document.createElement("h2");
bankHeading.textContent = "Bank";

const oddsHeading = document.createElement("h2");
oddsHeading.textContent = "Odds";

const evensHeading = document.createElement("h2");
evensHeading.textContent = "Evens";

// Append Headings
app.appendChild(bankHeading);
app.appendChild(bankDisplay);

app.appendChild(oddsHeading);
app.appendChild(oddsDisplay);

app.appendChild(evensHeading);
app.appendChild(evensDisplay);


function render() {
  bankDisplay.innerHTML = "<strong>Bank</strong><br>" + bank.join("<br>");
  oddsDisplay.innerHTML = "<strong>Odds</strong><br>" + odds.join("<br>");
  evensDisplay.innerHTML = "<strong>Evens</strong><br>" + evens.join("<br>");
}


form.addEventListener("submit", function (event){
    event.preventDefault();
    const value = Number(input.value);
    if (!isNaN(value)) {
        bank.push(value);
        input.value = "";
        render();
    }
});

sortOneButton.addEventListener("click",() => {
    const number = bank.shift();
    if (number % 2 === 0) {
        evens.push(number);
    } else {
        odds.push(number);
    }
    render();
});

sortAllButton.addEventListener("click", () =>{
    while (bank.length > 0) {
        const number = bank.shift();
        if (number % 2 === 0) {
            evens.push(number);
        } else {
            odds.push(number);
        }
    }
    render();
});