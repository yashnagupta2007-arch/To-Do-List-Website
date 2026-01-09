# 📝 Full Stack To-Do List Application

A clean, modern, full-stack To-Do List app built with **React + Vite** on the frontend and **Node.js + Express + SQLite** on the backend.

This project supports:

- Add / Edit / Delete notes

- Priority levels (High / Medium / Low)

- Persistent storage (data survives refresh)

- Modal-based UI

- Clean project structure

---
## 📁 Project Structure
```
TO_DO_LIST/
├── Backend/
│   ├── server.cjs
│   ├── package.json
│   ├── package-lock.json
│   └── data.db (created automatically)
│
├── Frontend/
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

---
## ⚠️ Prerequisites (READ FIRST):
This project requires Node.js to run.Install Node.js: Download and install the LTS version from https://nodejs.org. Verify Installation: Open your terminal or command prompt and type in Bash: node -v npm -v

Note: If both commands return a version number, you’re ready to go!

---
## 🚀 How to Run the Project

1️⃣ Clone the RepositoryBashgit clone <your-repo-url>
cd TO_DO_LIST
🧠 IMPORTANT: Running Two Servers- this project uses a "Split" architecture. You must keep two separate terminal windows open at the same time for the app to work.

🔹 Step 2: Start the Backend Server In Terminal 1 In Bash:

cd Backend

npm install

node server.cjs

Expected Output: Backend running on http://localhost:5000

🔹 Step 3: Start the Frontend ServerIn Terminal 2 (Open a new window/tab) In Bash: 

cd Frontend

npm install

npm run dev

Expected Output: Local: http://localhost:5173🧭 How to Use the AppOpen the Browser: Navigate to http://localhost:5173.Add a Task: Click the + Add Task button.

You can assign a title, content, and a priority level.
Edit: Simply click on an existing note to open the edit modal.
Complete/Delete: Click the toggle circle or the trash icon.
A confirmation modal will appear to prevent accidental deletions.

---
## 🛠 Tech Stack:

Frontend-React, Vite

Backend-Node.js, Express

Database-SQLite

Styling-CSS3

---
## ❓Common Issues & Solutions
"npm is not recognized" ==> Ensure Node.js is installed correctly and you have restarted your terminal.

"Port 5000 shows nothing/error" ==> This is normal! Port 5000 is the API (the brain). You should interact with the website via Port 5173. Data doesn't save on refreshEnsure the Backend terminal is still running and hasn't crashed.

--- 
## Built with ❤️ for learning full-stack development.
