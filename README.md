# WhatsApp-Style AI Messaging App (MERN + PostgreSQL)
Overview

This project is a full-stack messaging application built as part of the Relatim Build Challenge – Technical Assignment.
It replicates a WhatsApp-style UI and demonstrates an end-to-end MERN stack application (MongoDB replaced with PostgreSQL).

✅ Features:

Left Sidebar → Tabs for Chat and Contacts

Topbar → Switch between Message and Dashboard

Chat Window → WhatsApp-style message bubbles (sender = right, receiver = left) with timestamps

Contacts Tab → List of saved contacts (click to open chat)

Dashboard → Simple statistics (total messages, total contacts, etc.)

🛠️ Tech Stack

Frontend → React.js (with hooks, functional components)

Backend → Node.js + Express.js

Database → PostgreSQL (via pg Node driver)

Styling → Custom CSS

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/mayank123hangsh00/WhatsappStyleTask.git
cd WhatsappStyleTask

2️⃣ Backend Setup
cd backend
npm install


Create PostgreSQL database:

CREATE DATABASE messaging_app;


Run schema file:

psql -U postgres -d messaging_app -f schema.sql


Configure database connection → backend/db.js

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'messaging_app',
  password: 'your_password', // 🔑 change to your Postgres password
  port: 5432,
});


Start backend:

npm start


👉 Runs at http://localhost:5000

3️⃣ Frontend Setup
cd ../frontend
npm install
npm start


👉 Runs at http://localhost:3000

📊 Architecture Notes

Frontend (React)

App.js manages global state: active tab (chat / contacts) and active view (message / dashboard).

Sidebar.js → navigation for Chat / Contacts.

Topbar.js → navigation for Message / Dashboard.

ChatWindow.js → renders conversation thread with bubbles (sender right, receiver left).

Contacts.js → displays saved contacts list, clickable to open chat.

Dashboard.js → simple statistics dashboard (message + contact counts).

Backend (Express + PostgreSQL)

Routes: /api/chats, /api/contacts, /api/users

Controllers: Handle DB queries

Models: SQL queries for each entity (Chats, Contacts, Users)

Database: PostgreSQL with schema (users, contacts, chats tables).

📷 Screenshots
<img width="1418" height="678" alt="Screenshot 2025-09-13 224843" src="https://github.com/user-attachments/assets/10e3581a-b9ae-4a54-8901-ee32f2f9c371" />
<img width="1829" height="697" alt="Screenshot 2025-09-13 224915" src="https://github.com/user-attachments/assets/5a88217a-a4c0-4589-bf99-80d00b6fb77f" />
<img width="671" height="381" alt="Screenshot 2025-09-13 232921" src="https://github.com/user-attachments/assets/4ab5595c-1d80-4b90-81de-5ac51d689031" />


Contacts list sidebar

Dashboard with statistics


👨‍💻 Author

Mayank Hangshoo

GitHub: mayank123hangsh00

