// ---------------- Validation Flags ----------------
let nameValidate = false;
let emailValidate = false;
let contactValidate = false;

// ---------------- Name Validation ----------------
let validateName = (str) => {
    let span = document.getElementById("nmsg");
    nameValidate = false;

    if (str.trim().length > 0) {
        let valid = true;
        for (let i = 0; i < str.length; i++) {
            let code = str.charCodeAt(i);
            if (!(code >= 65 && code <= 90) && !(code >= 97 && code <= 122)) {
                valid = false;
                break;
            }
        }
        if (valid) {
            nameValidate = true;
        }
    }

    if (nameValidate) {
        span.innerHTML = "";
        document.getElementById("h").innerHTML = "";
    } else {
        span.innerHTML = "Invalid name (letters only)";
        span.style.color = "red";
    }
};

// ---------------- Email Validation ----------------
let validateEmail = (str) => {
    let span = document.getElementById("emsg");
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    emailValidate = regex.test(str);

    if (emailValidate) {
        span.innerHTML = "";
    } else {
        span.innerHTML = "Invalid email format";
        span.style.color = "red";
    }
};

// ---------------- Contact Validation ----------------
let validateContact = (str) => {
    let span = document.getElementById("cmsg");
    let regex = /^[0-9]{10}$/;
    contactValidate = regex.test(str);

    if (contactValidate) {
        span.innerHTML = "";
    } else {
        span.innerHTML = "Invalid contact (10 digits required)";
        span.style.color = "red";
    }
};

// ---------------- Final Submit ----------------

let submitForm = () => {
    // Get current input values
    let nameVal = document.getElementById("nId").value;
    let emailVal = document.getElementById("eId").value;
    let contactVal = document.getElementById("cId").value;

    // Run validation functions
    validateName(nameVal);
    validateEmail(emailVal);
    validateContact(contactVal);

    // Check flags
    if (nameValidate && emailValidate && contactValidate) {
        return true; // form will submit
    } else {
        let h = document.getElementById("h");
        h.innerHTML = "Form cannot submit: some fields are invalid";
        h.style.color = "red";
        return false; // prevent submission
    }
};
