const form = document.querySelector("#bmi-form");

const heightInput = document.querySelector("#height");
const weightInput = document.querySelector("#weight");

const results = document.querySelector("#results");

const resetButton = document.querySelector("#reset-btn");


form.addEventListener("submit", function (event) {

    event.preventDefault();

    results.innerHTML = "";


    const height = Number(heightInput.value);
    const weight = Number(weightInput.value);


    // Check height
    if (heightInput.value === "") {

        showError("Please enter your height.");

        heightInput.focus();

        return;
    }


    if (height < 50 || height > 300) {

        showError(
            "Please enter height between 50 cm and 300 cm."
        );

        heightInput.focus();

        return;
    }


    // Check weight
    if (weightInput.value === "") {

        showError("Please enter your weight.");

        weightInput.focus();

        return;
    }


    if (weight < 10 || weight > 500) {

        showError(
            "Please enter weight between 10 kg and 500 kg."
        );

        weightInput.focus();

        return;
    }


    // Convert height from cm to meters
    const heightInMeters = height / 100;


    // Calculate BMI
    const bmi =
        weight /
        (heightInMeters * heightInMeters);


    const bmiValue = bmi.toFixed(1);

    let category;
    let message;
    let categoryClass;


    if (bmi < 18.5) {

        category = "Underweight";

        message =
            "Consider maintaining a balanced and nutritious diet.";

        categoryClass = "underweight";

    }

    else if (bmi < 25) {

        category = "Normal Weight";

        message =
            "Great! Your BMI is within the normal range.";

        categoryClass = "normal";

    }

    else if (bmi < 30) {

        category = "Overweight";

        message =
            "Regular exercise and a balanced diet may help.";

        categoryClass = "overweight";

    }

    else {

        category = "Obese";

        message =
            "Consider discussing your health with a healthcare professional.";

        categoryClass = "obese";
    }


    // Show result
    results.innerHTML = `
        <div class="result-box ${categoryClass}">

            <div class="bmi-label">
                Your BMI
            </div>

            <span class="bmi-value">
                ${bmiValue}
            </span>

            <div class="category">
                ${category}
            </div>

            <div class="message">
                ${message}
            </div>

        </div>
    `;
});


function showError(message) {

    results.innerHTML = `
        <div class="error">
            ${message}
        </div>
    `;
}


resetButton.addEventListener("click", function () {

    form.reset();

    results.innerHTML = "";

    heightInput.focus();

});