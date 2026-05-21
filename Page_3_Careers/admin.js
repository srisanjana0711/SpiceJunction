// TEST LOGIN

// Email: spice@junction.com
// Password: 123456

import { auth, db } from "./firebase-config.js";

import {

    signInWithEmailAndPassword,

    signOut,

    onAuthStateChanged

}
from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

import {

    collection,

    getDocs,

    query,

    orderBy

}
from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// DOM ELEMENTS

const loginContainer =
    document.getElementById("login-container");

const dashboardContainer =
    document.getElementById("dashboard-container");

const loginForm =
    document.getElementById("login-form");

const loginError =
    document.getElementById("login-error");

const logoutBtn =
    document.getElementById("logout-btn");

const tableBody =
    document.getElementById("table-body");

const loadingText =
    document.getElementById("loading-text");

const emptyText =
    document.getElementById("empty-text");

// LOGIN

loginForm.addEventListener("submit", async (e)=>{

    e.preventDefault();

    const email =
        document.getElementById("admin-email").value;

    const password =
        document.getElementById("admin-password").value;

    loginError.style.display = "none";

    try{

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

    }

    catch(error){

        loginError.style.display = "block";

        loginError.innerText =
            "Invalid email or password";
    }
});

// AUTH STATE

onAuthStateChanged(auth,(user)=>{

    if(user){

        loginContainer.style.display = "none";

        dashboardContainer.style.display = "block";

        fetchApplications();
    }

    else{

        loginContainer.style.display = "block";

        dashboardContainer.style.display = "none";
    }
});

// FETCH APPLICATIONS

async function fetchApplications(){

    loadingText.style.display = "block";

    emptyText.style.display = "none";

    tableBody.innerHTML = "";

    try{

        const q = query(

            collection(db,"applications"),

            orderBy("submittedAt","desc")
        );

        const querySnapshot =
            await getDocs(q);

        loadingText.style.display = "none";

        if(querySnapshot.empty){

            emptyText.style.display = "block";

            return;
        }

        let count = 1;

        querySnapshot.forEach((doc)=>{

            const data = doc.data();

            const row = document.createElement("tr");

            row.innerHTML = `

                <td>${count++}</td>

                <td>${data.name}</td>

                <td>${data.email}</td>

                <td>${data.phone}</td>

                <td>${data.position}</td>

                <td>${data.experience}</td>

                <td>${data.reason}</td>

                <td>
                    ${
                        data.submittedAt
                        ?
                        data.submittedAt
                            .toDate()
                            .toLocaleString()
                        :
                        "N/A"
                    }
                </td>
            `;

            tableBody.appendChild(row);
        });

    }

    catch(error){

        loadingText.innerText =
            "Failed to load applications";
    }
}

// LOGOUT

logoutBtn.addEventListener("click", async ()=>{

    await signOut(auth);
});