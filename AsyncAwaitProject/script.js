// Select Button
const button = document.querySelector("#loadBtn");

// Select Paragraph
const paragraph = document.querySelector("#result");

// Async Function
async function getTodo() {

    try {

        // Fetch Data
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

        // Convert JSON
        const data = await response.json();

        // Show Data
        paragraph.textContent = "Todo Title: " + data.title;

        console.log(data);

    }

    catch(error){

        paragraph.textContent = "Something went wrong.";

        console.log(error);

    }

}

// Button Click Event
button.addEventListener("click", getTodo);