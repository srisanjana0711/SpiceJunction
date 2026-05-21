import { db } from "./firebase-config.js";

import {

    collection,

    addDoc,

    serverTimestamp

}
from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// DOM ELEMENTS

const form =
    document.getElementById("application-form");

const submitBtn =
    document.getElementById("submit-btn");

const successMessage =
    document.getElementById("success-message");

const errorMessage =
    document.getElementById("error-message");

// FORM SUBMIT

form.addEventListener("submit", async (e)=>{

    e.preventDefault();

    clearErrors();

    // GET VALUES

    const name =
        document.getElementById("name")
        .value
        .trim();

    const email =
        document.getElementById("email")
        .value
        .trim();

    const phone =
        document.getElementById("phone")
        .value
        .trim();

    const position =
        document.getElementById("position")
        .value;

    const experience =
        document.getElementById("experience")
        .value;

    const reason =
        document.getElementById("reason")
        .value
        .trim();

    let isValid = true;

    // VALIDATIONS

    if(name === ""){

        showFieldError(
            "name-error",
            "Name is required"
        );

        isValid = false;
    }

    if(email === ""){

        showFieldError(
            "email-error",
            "Email is required"
        );

        isValid = false;
    }

    if(phone === ""){

        showFieldError(
            "phone-error",
            "Phone number is required"
        );

        isValid = false;
    }

    if(position === ""){

        showFieldError(
            "position-error",
            "Please select a position"
        );

        isValid = false;
    }

    if(reason.length < 20){

        showFieldError(
            "reason-error",
            "Minimum 20 characters required"
        );

        isValid = false;
    }

    if(!isValid){
        return;
    }

    // FIREBASE WRITE

    try{

        submitBtn.disabled = true;

        submitBtn.innerText =
            "Submitting...";

        await addDoc(
            collection(db,"applications"),
            {

                name,
                email,
                phone,
                position,
                experience,
                reason,

                submittedAt:
                    serverTimestamp()
            }
        );

        successMessage.style.display =
            "block";

        successMessage.innerText =
            "Application submitted successfully!";

        form.reset();
    }

    catch(error){

        errorMessage.style.display =
            "block";

        errorMessage.innerText =
            "Failed to submit application";
    }

    finally{

        submitBtn.disabled = false;

        submitBtn.innerText =
            "Submit Application";
    }
});

// SHOW FIELD ERROR

function showFieldError(id,message){

    document.getElementById(id)
        .innerText = message;
}

// CLEAR ERRORS

function clearErrors(){

    document
        .querySelectorAll(".field-error")
        .forEach((error)=>{

            error.innerText = "";
        });

    successMessage.style.display = "none";

    errorMessage.style.display = "none";
}