const screen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.innerText;

        if (value === 'AC') {
            screen.innerText = '0';
        } 
        else if (value === 'DEL') {
            if (screen.innerText.length > 1) {
                screen.innerText = screen.innerText.slice(0, -1);
            } else {
                screen.innerText = '0';
            }
        } 
        else if (value === '=') {
            try {
                // Using eval carefully for simple math
                screen.innerText = eval(screen.innerText);
            } catch {
                screen.innerText = "Error";
            }
        } 
        else {
            if (screen.innerText === '0') {
                screen.innerText = value;
            } else {
                screen.innerText += value;
            }
        }
    });
});


