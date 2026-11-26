

const tour = document.getElementById("tour");
const travellers = document.getElementById("travellers");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

const totalPrice = document.getElementById("totalPrice");
const bookingForm = document.getElementById("bookingForm");

const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");



function calculatePrice() {

    let price = Number(tour.value);
    let count = Number(travellers.value);

    let total = price * count;


    if (count >= 5) {
        total = total * 0.9;
    }

    totalPrice.textContent =
        "Total: " + count + " × " + price +
        " USD = " + total.toFixed(2) + " USD";
}



tour.addEventListener("change", calculatePrice);



travellers.addEventListener("input", calculatePrice);



bookingForm.addEventListener("submit", function(event) {


    event.preventDefault();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();

    let errors = [];


    nameInput.classList.remove("error-field");
    emailInput.classList.remove("error-field");


    errorMessage.textContent = "";
    successMessage.textContent = "";

  
    if (name === "") {
        errors.push("Name is required!");
        nameInput.classList.add("error-field");
    }


    if (!email.includes("@")) {
        errors.push("Email must contain @!");
        emailInput.classList.add("error-field");
    }

  
    if (errors.length > 0) {

        errorMessage.innerHTML = errors.join("<br>");

    } else {

        let price = Number(tour.value);
        let count = Number(travellers.value);

        let total = price * count;

        if (count >= 5) {
            total = total * 0.9;
        }

        successMessage.textContent =
            "Booking confirmed for " + name +
            "! Total price: " + total.toFixed(2) + " USD.";
    }

});



calculatePrice();
