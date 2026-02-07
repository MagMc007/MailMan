# MailMan 📧

MailMan is a web-based email application built with **Django** and enhanced with **JavaScript-driven interactivity**. The project replicates core email functionality such as composing messages, viewing inboxes, and archiving conversations in a smooth, single-page–like experience.

The application bridges the gap between a robust Django backend and a dynamic frontend, ensuring asynchronous updates and a clean UI.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | Django (Python) |
| **Frontend** | JavaScript (ES6+), HTML5, CSS3 |
| **Templating** | Django Templates, Jinja and JavaScript|
| **API** | JSON-based Internal API |

---

## ✨ Key Features

### 🔐 User Authentication
Secure login, logout, and registration using Django’s built-in authentication system to ensure private communication.

### 📥 Inbox & State Tracking
* **Real-time Views:** Displays all received emails.
* **Read/Unread Status:** Emails change appearance based on their read state, tracked via the backend.

### 📝 Compose & Sent Mail
* **Compose:** A dedicated interface to draft and send emails to other registered users.
* **Sent Folder:** A complete history of all messages sent by the authenticated user.

### 🗄️ Archive & Unarchive
Users can manage their inbox clutter by moving emails to an Archive folder and restoring them as needed without permanent deletion.

### ⚡ Dynamic Interface (JavaScript)
The core of MailMan is its "Single-Page Application" (SPA) behavior:
* **Dynamic Loading:** Mailboxes are fetched and rendered without a full page refresh.
* **State Updates:** Archiving or marking as read happens instantly in the background.
* **View Toggling:** Seamlessly switch between Inbox, Compose, and Sent views.

---

## 🏗️ Project Structure
* **API Endpoints:** Django views that return JSON data rather than HTML.
* **Vanilla JS:** Handles all DOM manipulation and fetch requests.
* **Relational Database:** Stores emails with foreign key relationships to users for sender/recipient logic.