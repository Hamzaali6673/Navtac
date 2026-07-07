// Select Button
const button = document.querySelector("#fetchBtn");

// Select Paragraph
const paragraph = document.querySelector("#result");

// Add Click Event
button.addEventListener("click", () => {

    fetch("https://jsonplaceholder.typicode.com/todos/1")

        .then(response => response.json())

        .then(data => {

            paragraph.textContent = "Todo Title: " + data.title;

            console.log(data);

        })

        .catch(error => {

            paragraph.textContent = "Error loading data.";

            console.log(error);

        });

});