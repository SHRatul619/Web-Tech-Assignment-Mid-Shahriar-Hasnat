let passAttempts = 0;

document.getElementById('clubForm').addEventListener('submit', function(event) {
    
    event.preventDefault(); 

    let msgBox = document.getElementById('msg-box');
    msgBox.innerHTML = ""; 
    msgBox.style.color = "red";

    let fName = document.getElementById('fName').value.trim();
    let lName = document.getElementById('lName').value.trim();
    let email = document.getElementById('email').value.trim();
    let passwordInput = document.getElementById('password');
    let category = document.getElementById('category').value;
    let reason = document.getElementById('reason').value.trim();

    let nameRegex = /^[a-zA-Z]+$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fName === "" || !nameRegex.test(fName)) {
        msgBox.innerHTML = "Error: First Name must contain only alphabets.";
        return;
    }

    if (lName === "" || !nameRegex.test(lName)) {
        msgBox.innerHTML = "Error: Last Name must contain only alphabets.";
        return;
    }

    if (email === "" || !emailRegex.test(email)) {
        msgBox.innerHTML = "Error: Please enter a valid email format.";
        return;
    }

    if (passwordInput.disabled) {
        msgBox.innerHTML = "Account Locked: You entered the wrong password 3 times.";
        return;
    }

    if (passwordInput.value.length < 6) {
        passAttempts++;
        if (passAttempts >= 3) {
            passwordInput.disabled = true; // Lock the field
            msgBox.innerHTML = "Error: Password field is now locked for too many attempts.";
        } else {
            msgBox.innerHTML = "Error: Invalid Password (Min 6 chars). Attempts left: " + (3 - passAttempts);
        }
        return;
    }

    let genders = document.querySelectorAll('input[name="gender"]');
    let isGenderChecked = false;
    
    for (let i = 0; i < genders.length; i++) {
        if (genders[i].checked) {
            isGenderChecked = true;
            break;
        }
    }
    
    if (!isGenderChecked) {
        msgBox.innerHTML = "Error: Please select your gender.";
        return;
    }

    let clubs = document.querySelectorAll('input[name="club"]');
    let isClubChecked = false;

    for (let i = 0; i < clubs.length; i++) {
        if (clubs[i].checked) {
            isClubChecked = true;
            break;
        }
    }

    if (!isClubChecked) {
        msgBox.innerHTML = "Error: Please select at least one club to join.";
        return;
    }

    if (category === "default") {
        msgBox.innerHTML = "Error: Please choose a valid club category.";
        return;
    }

    if (reason.length < 20) {
        msgBox.innerHTML = "Error: Reason to join must be at least 20 characters long.";
        return;
    }

    msgBox.style.color = "green";
    msgBox.innerHTML = "Registration Successful! Welcome to the club.";
});