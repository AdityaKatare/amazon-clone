# 🚀 Firebase Cloud Functions for Amazon Clone

This folder contains the backend serverless functions for your Amazon Clone project, powered by [Firebase Cloud Functions](https://firebase.google.com/docs/functions) and [Express.js](https://expressjs.com/).

---

## 📦 Features

- **Express.js API**: Easily extendable REST API for backend logic.
- **Stripe Integration**: Secure payment processing with Stripe.
- **CORS Enabled**: Ready for cross-origin requests from your frontend.
- **Scalable**: Configured for multiple instances for high availability.

---

## 🛠️ Getting Started

1. **Install dependencies**
   ```sh
   cd functions
   npm install
   ```

2. **Run locally with Firebase Emulator**
   ```sh
   npm run serve
   ```

3. **Lint your code**
   ```sh
   npm run lint
   ```

---

## 🚚 Deployment

Deploy your functions to Firebase with:
```sh
firebase deploy --only functions
```

---

## 📁 Folder Structure

- `index.js` – Main entry point for all HTTP functions and API routes.
- `.eslintrc.js` – Linting configuration.
- `.gitignore` – Ignore node_modules and sensitive files.
- `package.json` – Dependencies and scripts.

---

## 🔑 Environment Variables

Sensitive data like Stripe secret keys should be set in your environment or Firebase config, **never committed to source control**.

---
