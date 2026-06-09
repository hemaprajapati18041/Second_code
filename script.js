function printError(id, msq) {
    document.getElementById(id).innerHTML = msq
}

function validateContactForm() {
    var name = document.contactForm.name.value;
    var email = document.contactForm.email.value;
    var mobile = document.contactForm.mobile.value;
    var message = document.contactForm.message.value;

    var nameErr = emailErr = mobileErr = messageErr = true;

    if (name == "") {
        printError("nameErr", "Please enter your name");
    } else {
        printError("nameErr", "");
        nameErr = false;
    }

    if (mobile == "") {
        printError("mobileErr", "Please enter your mobile");
    } else {
        printError("mobileErr", "");
        mobileErr = false;
    }

    if (email == "") {
        printError("emailErr", "Pleaser your email");
    } else {
        printError("emailErr", "");
        emailErr = false;

    }
    if ((nameErr || emailErr || mobileErr || messageErr) == true) {
        return false;
    }
    else {
        alert("Contact Data Successfully Send"); //  You can remove this if redirecting
        return true; //  Allow form to submit
    }
}