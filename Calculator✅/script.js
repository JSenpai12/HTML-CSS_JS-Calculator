let display = document.getElementById('display');

function appendToDisplay(parameter) {
    display.value += parameter;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    let evaluation = eval(display.value);
    if (evaluation === Infinity) {
        evaluation = 'Cant Divide Zero';
    }
    display.value = '';
    
    display.value += evaluation;
}