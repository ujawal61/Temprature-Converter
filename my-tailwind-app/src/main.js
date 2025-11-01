import './style.css';


/*Selectors */

const input = document.getElementById('inputValue');
const radioBtn1 = document.getElementById('toFarren');
const radioBtn2 = document.getElementById('toCelcius');

const submit = document.getElementById('submit');
const result = document.getElementById('result');

let temp;

// Function declairation...

submit.onclick = () => {
    temp = Number(input.value);
    if (radioBtn1.checked) {
        temp = ((temp * 9/5) + 32).toFixed(2);
        result.textContent = `${temp} °F`;


        // console.log('Celcius → Fahreneit');
    }
    else if (radioBtn2.checked) {
        temp = ((temp - 32) * 5/9).toFixed(2);
        result.textContent = `${temp} °C`;


        // console.log('Fahreneit → Celcius');
    }
    else{
        result.textContent = `please select an unit`
        
        
    }
    
};