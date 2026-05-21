# README.md

````md id="2e6i90"
# Spice Junction Restaurant Website

A responsive multi-page restaurant website built using HTML, CSS, JavaScript, and Firebase.

This project was created as part of a frontend + Firebase hackathon.

---

# Features

## Page 1 — Menu Page

- Dynamic restaurant menu cards
- Category filter buttons
- Add to cart functionality
- Sticky cart summary bar
- Responsive grid layout
- Veg / Non-Veg indicators

---

## Page 2 — About Page

- Hero section
- Restaurant story section
- Specialities section
- Visit Us section
- Responsive navigation bar
- Footer with social links

---

## Page 3 — Careers + Admin Panel

### Careers Page

- Job application form
- Client-side validation
- Firebase Firestore integration
- Success and error messages
- Responsive design

### Admin Dashboard

- Firebase Authentication login
- View all submitted applications
- Applications table
- Logout functionality
- Auth persistence using onAuthStateChanged

---

# Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Firebase Firestore
- Firebase Authentication

---

# Folder Structure

```text
Srisanjana_Hackathon/
│
├── Page_1_Menu/
│   ├── index.html
│   ├── menu.css
│   └── menu.js
│
├── Page_2_About/
│   ├── index.html
│   └── style.css
│
├── Page_3_Careers/
│   ├── careers.html
│   ├── careers.css
│   ├── careers.js
│   ├── admin.html
│   ├── admin.css
│   ├── admin.js
│   └── firebase-config.js
│
└── README.md
````

---

# Firebase Setup

## Step 1 — Create Firebase Project

Go to Firebase Console:

[https://console.firebase.google.com](https://console.firebase.google.com)

Create a new project.

---

## Step 2 — Enable Firestore Database

* Go to Firestore Database
* Click "Create Database"
* Start in Test Mode
* Choose region

---

## Step 3 — Enable Authentication

* Go to Authentication
* Click "Get Started"
* Enable Email/Password Sign-In

---

## Step 4 — Create Admin User

Example Admin Credentials:

```text
Email:
spice@junction.com

Password:
123456
```

---

# Firestore Rules

Replace Firestore rules with:

```javascript
rules_version = '2';

service cloud.firestore {

  match /databases/{database}/documents {

    match /applications/{document=**} {

      allow create: if true;

      allow read: if request.auth != null;
    }
  }
}
```

---

# How to Run Project

IMPORTANT:

Do NOT open HTML files directly.

Use VS Code Live Server Extension.

## Steps

1. Install Live Server Extension
2. Right click on HTML file
3. Click "Open with Live Server"

---

# Admin Login

```text
Email:
spice@junction.com

Password:
123456

```

---

# Hosted link 

============

---

---

# Author

Srisanjana

---

# Project Status

Completed Hackathon Submission

```
```
