# Juice Shop Style Login Form

This project is a simple HTML, CSS, JavaScript, and Node.js login form that visually mimics the OWASP Juice Shop login page. It was created for Homework 3 Part 2 and demonstrates both client-side and server-side validation.

## Features

- Email input field
- Password input field
- Client-side validation
  - Prevents empty fields
  - Checks whether email contains "@"
  - Checks whether password is at least 8 characters
- Server-side validation
  - Re-checks required fields
  - Validates email format
  - Validates password length
- Simple Juice Shop inspired design

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express

## Project Structure

```text
juice-shop-login-form/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## How to Run

### 1. Install dependencies

```bash
npm install
```

### 2. Install dependencies

```bash
npm start
```

### 3. Open in browser

Visit

```bash
http://localhost:3000
```

## Validation Logic

### Client-side validation

The browser checks:

- Email is not empty
- Password is not empty
- Email contains "@"
- Password has at least 8 characters

### Server-side validation

The server checks:

- Email and password are present
- Email format is valid
- Password is at least 8 characters

## Why both validations matter

Client-side validation improves user experience by catching simple mistakes immediately. Server-side validation is still required because attackers can bypass browser checks and send malicious requests directly to the server.
