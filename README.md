# Simple To-Do List Application

This is a simple but full-featured to-do list application that includes user authentication. It allows multiple users to register and maintain their own separate to-do lists.

## Features

- **User Authentication**: Secure signup and login system.
- **Personal Lists**: Each user has their own private to-do list.
- **CRUD Functionality**:
  - **Create**: Add new tasks.
  - **Read**: View your list of tasks.
  - **Update**: Mark tasks as complete or edit the task text by double-clicking.
  - **Delete**: Remove tasks from your list.
- **Data Persistence**: User credentials are saved on the server, and each user's to-do list is saved in the browser's local storage.

## Tech Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: A simple `users.json` file is used to store user credentials for demonstration purposes.

---

## Prerequisites

Before you begin, ensure you have Node.js installed on your system, as it's required to run the backend server.

---

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### 1. Backend Setup

The backend server handles user registration and login requests.

1.  **Open a terminal** and navigate to the project's root directory:
    ```bash
    cd c:\Users\Ujwal\Desktop\todo-list
    ```

2.  **Install dependencies**: The server requires `express` and `cors`. Run the following command to install them:
    ```bash
    npm install express cors
    ```

3.  **Start the server**: Run the following command to start the backend server.
    ```bash
    node server.js
    ```
    You should see the message `Backend server running on http://localhost:3000` in your terminal. Keep this terminal window open and running.

### 2. Frontend Usage

The frontend is what you will interact with in your browser.

1.  Navigate to the project folder (`c:\Users\Ujwal\Desktop\todo-list`) in your file explorer.
2.  **Double-click the `index.html` file**. This will open the login page in your default web browser.
3.  You can now **create an account** and **log in** to start using the to-do list!