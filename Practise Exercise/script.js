// Select button
const button = document.querySelector("#changeBtn");

// Select paragraph
const paragraph = document.querySelector("#message");

// Add click event
button.addEventListener("click", function () {

    paragraph.textContent = "Congratulations! You clicked the button.";

});