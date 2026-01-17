// Tab Switching Logic
document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');

        // Update buttons
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.getElementById(tabId).classList.add('active');
    });
});

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme
if (localStorage.getItem('theme') === 'dark') {
    body.setAttribute('data-theme', 'dark');
}

themeToggle.addEventListener('click', () => {
    if (body.hasAttribute('data-theme')) {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
});

// Percentage Calculator
function calculatePercentage() {
    const num1 = parseFloat(document.getElementById('perc-num1').value);
    const num2 = parseFloat(document.getElementById('perc-num2').value);
    const resultArea = document.getElementById('perc-result-area');
    const resultText = document.getElementById('perc-result-text');

    if (isNaN(num1) || isNaN(num2)) {
        alert('Please enter valid numbers');
        return;
    }

    const result = (num1 / 100) * num2;
    resultText.textContent = `${num1}% of ${num2} is ${result.toFixed(2)}`;
    resultArea.classList.add('visible');
}

// BMI Calculator
let bmiMode = 'metric';

function setBMIMode(mode) {
    bmiMode = mode;
    const metricBtn = document.getElementById('bmi-metric-btn');
    const imperialBtn = document.getElementById('bmi-imperial-btn');
    const inputContainer = document.getElementById('bmi-inputs');

    if (mode === 'metric') {
        metricBtn.classList.add('active');
        imperialBtn.classList.remove('active');
        inputContainer.innerHTML = `
            <div class="input-row">
                <label>Weight (kg)</label>
                <input type="number" id="bmi-weight" placeholder="70">
            </div>
            <div class="input-row">
                <label>Height (cm)</label>
                <input type="number" id="bmi-height" placeholder="175">
            </div>
        `;
    } else {
        imperialBtn.classList.add('active');
        metricBtn.classList.remove('active');
        inputContainer.innerHTML = `
            <div class="input-row">
                <label>Weight (lbs)</label>
                <input type="number" id="bmi-weight" placeholder="154">
            </div>
            <div class="input-row">
                <label>Height (ft)</label>
                <input type="number" id="bmi-ft" placeholder="5">
                <label>in</label>
                <input type="number" id="bmi-in" placeholder="9">
            </div>
        `;
    }
}

function calculateBMI() {
    let weight, height;
    const resultArea = document.getElementById('bmi-result-area');
    const resultText = document.getElementById('bmi-result-text');
    const categoryText = document.getElementById('bmi-category-text');

    if (bmiMode === 'metric') {
        weight = parseFloat(document.getElementById('bmi-weight').value);
        height = parseFloat(document.getElementById('bmi-height').value) / 100;
    } else {
        weight = parseFloat(document.getElementById('bmi-weight').value) * 0.453592;
        const ft = parseFloat(document.getElementById('bmi-ft').value) || 0;
        const inches = parseFloat(document.getElementById('bmi-in').value) || 0;
        height = (ft * 12 + inches) * 0.0254;
    }

    if (!weight || !height) {
        alert('Please enter valid height and weight');
        return;
    }

    const bmi = weight / (height * height);
    let category = '';

    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25) category = 'Normal';
    else if (bmi < 30) category = 'Overweight';
    else category = 'Obese';

    resultText.textContent = `Your BMI is ${bmi.toFixed(1)}`;
    categoryText.textContent = `Category: ${category}`;
    resultArea.classList.add('visible');
}

// Unit Converter Logic
const units = {
    length: {
        cm: 1, m: 100, km: 100000, inch: 2.54, foot: 30.48, mile: 160934.4
    },
    weight: {
        g: 1, kg: 1000, lb: 453.592, oz: 28.3495
    },
    temperature: {
        Celsius: 'c', Fahrenheit: 'f', Kelvin: 'k'
    }
};

function updateUnits() {
    const category = document.getElementById('unit-category').value;
    const fromSelect = document.getElementById('unit-from-type');
    const toSelect = document.getElementById('unit-to-type');

    fromSelect.innerHTML = '';
    toSelect.innerHTML = '';

    Object.keys(units[category]).forEach(unit => {
        const opt1 = new Option(unit, unit);
        const opt2 = new Option(unit, unit);
        fromSelect.add(opt1);
        toSelect.add(opt2);
    });

    if (category === 'length') toSelect.value = 'm';
    if (category === 'weight') toSelect.value = 'kg';
    if (category === 'temperature') toSelect.value = 'Fahrenheit';

    convertUnits();
}

function convertUnits() {
    const category = document.getElementById('unit-category').value;
    const val = parseFloat(document.getElementById('unit-from-val').value);
    const fromType = document.getElementById('unit-from-type').value;
    const toType = document.getElementById('unit-to-type').value;
    const toInput = document.getElementById('unit-to-val');

    if (isNaN(val)) {
        toInput.value = '';
        return;
    }

    if (category === 'temperature') {
        let celsius;
        if (fromType === 'Celsius') celsius = val;
        else if (fromType === 'Fahrenheit') celsius = (val - 32) * 5/9;
        else celsius = val - 273.15;

        let result;
        if (toType === 'Celsius') result = celsius;
        else if (toType === 'Fahrenheit') result = (celsius * 9/5) + 32;
        else result = celsius + 273.15;

        toInput.value = result.toFixed(2);
    } else {
        const baseValue = val * units[category][fromType];
        const result = baseValue / units[category][toType];
        toInput.value = result.toFixed(4);
    }
}

// Copy Utilities
function copyResult(elementId) {
    const text = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert('Result copied to clipboard!');
    });
}

function copyUnitResult() {
    const fromVal = document.getElementById('unit-from-val').value;
    const fromType = document.getElementById('unit-from-type').value;
    const toVal = document.getElementById('unit-to-val').value;
    const toType = document.getElementById('unit-to-type').value;
    const text = `${fromVal} ${fromType} = ${toVal} ${toType}`;
    navigator.clipboard.writeText(text).then(() => {
        alert('Conversion copied to clipboard!');
    });
}

// Initialize
setBMIMode('metric');
updateUnits();