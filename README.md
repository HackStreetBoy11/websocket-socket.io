# 💬 Real-Time Chat App with Rooms (Socket.io + Express)

Welcome to **ChatSphere** — a real-time chat application built using **WebSockets (Socket.io)** and **Express.js**!  
This project demonstrates how users can join custom chat rooms and exchange messages instantly. ⚡

---

## 🚀 Features

- 🔹 Real-time communication between users  
- 🔹 Join or create custom chat rooms dynamically  
- 🔹 Send and receive messages instantly  
- 🔹 Lightweight Express backend with Socket.io  
- 🔹 Fully responsive frontend  
- 🔹 Uses WebSocket technology for instant updates  

---

## 🧠 Tech Stack

| Layer | Technology Used |
|:------|:----------------|
| **Frontend** | HTML, CSS, JavaScript |
| **Backend** | Node.js + Express |
| **Real-time Communication** | Socket.io |
| **Runtime Environment** | WebSocket Protocol |

---

## ⚙️ Installation & Setup

Follow these simple steps to run the project locally 👇

```bash
# 1️⃣ Clone this repository
git clone https://github.com/your-username/chatapp.git

# 2️⃣ Move inside the folder
cd chatapp

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start the server
node server.js

```
🖼️ Project Demonstration (Images)

Below are screenshots showing how the app works step-by-step 👇

🧩 1️⃣ Chat App Overview
![Chat App Overview](public/images/img1.png)


This shows the main interface of the chat app where users can join or create rooms.

🏠 2️⃣ Creating Room (room_1)
![Chat App Overview](public/images/img2.png)


A user creates or joins a room named room_1 to start chatting.

💬 3️⃣ Page 1 sends "Hello" to Page 2
![Chat App Overview](public/images/img3.png)

The first user in room_1 sends a message “Hello” that is instantly delivered to Page 2.

🙏 4️⃣ Page 2 replies "Namaste"
![Chat App Overview](public/images/img4.png)

The second user replies “Namaste” from the same room (room_1).

🔁 5️⃣ Page 1 sends "Hello again"
![Chat App Overview](public/images/img5.png)

The first user sends “Hello again” back to Page 2, completing the real-time message loop!
