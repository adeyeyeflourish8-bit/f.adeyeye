document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    const program = document.getElementById('program');
    const runButton = document.getElementById('run');
    const clearProgramButton = document.getElementById('clear-program');
    const clearButton = document.getElementById('clear');
    const backspaceButton = document.getElementById('backspace');
    const equalsButton = document.getElementById('equals');
    const numberButtons = document.querySelectorAll('.number');
    const operatorButtons = document.querySelectorAll('.operator');
    const decimalButton = document.querySelector('.decimal');

    let currentInput = '';
    let operator = '';
    let previousInput = '';

    // Function to update display
    function updateDisplay(value) {
        display.value = value;
    }

    // Function to clear display
    function clearDisplay() {
        currentInput = '';
        operator = '';
        previousInput = '';
        updateDisplay('');
    }

    // Function to handle number input
    function inputNumber(num) {
        currentInput += num;
        updateDisplay(currentInput);
    }

    // Function to handle operator input
    function inputOperator(op) {
        if (currentInput === '') return;
        if (previousInput !== '') {
            calculate();
        }
        operator = op;
        previousInput = currentInput;
        currentInput = '';
    }

    // Function to calculate result
    function calculate() {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        if (isNaN(prev) || isNaN(current)) return;
        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                result = prev / current;
                break;
            default:
                return;
        }
        currentInput = result.toString();
        operator = '';
        previousInput = '';
        updateDisplay(currentInput);
    }

    // Function to handle decimal input
    function inputDecimal() {
        if (currentInput.includes('.')) return;
        currentInput += '.';
        updateDisplay(currentInput);
    }

    // Function to handle backspace
    function backspace() {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput);
    }

    // Function to run program
    function runProgram() {
        const code = program.value;
        if (code.trim() === '') return;
        try {
            // Simple evaluation, allowing multiple statements separated by ;
            const statements = code.split(';').map(s => s.trim()).filter(s => s);
            let result = '';
            for (let stmt of statements) {
                if (stmt.includes('=')) {
                    // Variable assignment
                    eval(stmt);
                } else {
                    // Expression
                    result = eval(stmt);
                }
            }
            updateDisplay(result.toString());
        } catch (error) {
            updateDisplay('Error');
        }
    }

    // Function to clear program
    function clearProgram() {
        program.value = '';
    }

    // Event listeners
    numberButtons.forEach(button => {
        button.addEventListener('click', () => inputNumber(button.dataset.value));
    });

    operatorButtons.forEach(button => {
        button.addEventListener('click', () => inputOperator(button.dataset.value));
    });

    decimalButton.addEventListener('click', inputDecimal);
    equalsButton.addEventListener('click', calculate);
    clearButton.addEventListener('click', clearDisplay);
    backspaceButton.addEventListener('click', backspace);
    runButton.addEventListener('click', runProgram);
    clearProgramButton.addEventListener('click', clearProgram);
});
