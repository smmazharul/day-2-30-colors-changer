// Select all buttons
const buttons = document.querySelectorAll('.color-btn');

// Loop through each button and add a click event
buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Get the button's background color
        const color = window.getComputedStyle(button).backgroundColor;

        // Change the body's background color
        document.body.style.backgroundColor = color;
    });
});
