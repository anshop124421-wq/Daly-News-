
console.log("Daily News is running!");

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("button");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            console.log(button.textContent + " clicked!");
        });
    });
});
