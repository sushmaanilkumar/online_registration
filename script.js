// Wait until the document is fully loaded
$(document).ready(function () {

    // Form submission validation
    $("#registrationForm").submit(function (event) {

        // Get input values
        let name = $("#fullname").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let dob = $("#dob").val();
        let gender = $("#gender").val();
        let address = $("#address").val().trim();
        let course = $("#course").val();

        // Name validation
        if (name.length < 3) {
            alert("Please enter a valid name (minimum 3 characters).");
            event.preventDefault();
            return;
        }

        // Email validation
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            event.preventDefault();
            return;
        }

        // Phone number validation
        let phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            event.preventDefault();
            return;
        }

        // Date of birth validation
        if (dob === "") {
            alert("Please select your date of birth.");
            event.preventDefault();
            return;
        }

        // Gender validation
        if (gender === "") {
            alert("Please select your gender.");
            event.preventDefault();
            return;
        }

        // Address validation
        if (address.length < 5) {
            alert("Please enter a valid address.");
            event.preventDefault();
            return;
        }

        // Course validation
        if (course === "") {
            alert("Please select a course.");
            event.preventDefault();
            return;
        }

        // If all validations are successful
        alert("Validation successful! Submitting your registration.");

    });

});