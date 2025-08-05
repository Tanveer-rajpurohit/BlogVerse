# BlogVerse: Full-Stack MERN Blog Platform

BlogVerse is a complete, feature-rich blog platform built with the MERN stack (MongoDB, Express.js, React, Node.js) and TypeScript. It provides a seamless and modern experience for users to create, share, and engage with blog content.

This project demonstrates a full-stack application architecture, including user authentication with JWT, RESTful API design, file uploads, and a dynamic frontend built with React and Tailwind CSS.

![BlogVerse Screenshot]([https://placehold.co/800x400/6366f1/ffffff?text=BlogVerse+UI+Screenshot](https://raw.githubusercontent.com/Tanveer-rajpurohit/BlogVerse/refs/heads/main/screenshot/home1.png))

---

## ✨ Key Features

-   **User Authentication**: Secure user registration and login using JWT (JSON Web Tokens) for session management and `bcryptjs` for password hashing.
-   **User Profiles**: Each user has a public profile with their name, bio, social media links, and a gallery of their posts.
-   **Profile Picture Uploads**: Users can upload a profile picture during signup, handled via a `multipart/form-data` endpoint using `multer`.
-   **Full CRUD for Posts**: Authenticated users can Create, Read, Update, and Delete their own blog posts.
-   **Rich Text Editor**: A modern writing experience using **Editor.js**, allowing for formatted text, headings, lists, and embedded content.
-   **Post Cover Images**: Users can upload a cover image for each blog post.
-   **RESTful API**: A well-structured backend API built with Express.js and Mongoose for interacting with the MongoDB database.
-   **Responsive Frontend**: A clean and fully responsive user interface built with React, Vite, and styled with Tailwind CSS.

---

## 🛠️ Tech Stack

| Category      | Technology                                                                                             |
| :------------ | :----------------------------------------------------------------------------------------------------- |
| **Frontend** | **React**, **Vite**, **TypeScript**, **Tailwind CSS**, Axios, React Router, Editor.js                    |
| **Backend** | **Node.js**, **Express.js**, **TypeScript**, Mongoose                                                  |
| **Database** | **MongoDB** (with Mongoose ODM)                                                                        |
| **Auth** | **JWT (JSON Web Tokens)**, **bcryptjs** |
| **File Uploads** | **Multer** |

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

-   Node.js (v18.x or later)
-   npm
-   MongoDB (You can use a local instance or a free cloud instance from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/your-username/blog-platform.git](https://github.com/your-username/blog-platform.git)
    cd blog-platform
    ```

2.  **Setup the Backend:**
    Navigate to the backend directory and follow its setup instructions.
    ```sh
    cd backend
    npm install
    ```
    Create a `.env` file and set up your environment variables (see `backend/README.md` for details).
    ```sh
    npm run dev
    ```
    The backend server will start on `http://localhost:5000`.

3.  **Setup the Frontend:**
    Open a new terminal, navigate to the frontend directory, and follow its setup instructions.
    ```sh
    cd frontend
    npm install
    npm run dev
    ```
    The frontend development server will start on `http://localhost:5173`.

4.  **Open the application:**
    Open your browser and navigate to `http://localhost:5173` to see the application in action!

---

## 📂 Project Structure


/blog-platform
├── /backend        # Express.js + Node.js Backend
│   ├── /src
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── /frontend       # React + Vite Frontend
├── /src
├── package.json
└── README.md


For more detailed information, please see the `README.md` files inside the `frontend` and `backend` directories.
