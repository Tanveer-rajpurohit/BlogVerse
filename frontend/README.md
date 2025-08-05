# BlogVerse UI - Frontend

This directory contains the frontend for the BlogVerse application, built with React, Vite, and TypeScript.

---

## ▶️ How to Run

1.  **Install dependencies:**
    ```sh
    npm install
    ```

2.  **Run the development server:**
    This command starts the Vite development server, which provides Hot Module Replacement (HMR) for a fast development experience.
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or the next available port).

3.  **Build for production:**
    This command bundles the application for production into the `/dist` directory.
    ```sh
    npm run build
    ```

---

## ✨ Features & Pages

-   **Home Page (`/`)**: A dashboard displaying the latest posts from all users.
-   **Signup Page (`/signup`)**: User registration form.
-   **Login Page (`/login`)**: User login form.
-   **Post Detail Page (`/post/:id`)**: Displays a single blog post in full.
-   **Profile Page (`/profile/:id`)**: Displays a user's profile, bio, social links, and their posts.
-   **Create Post Page (`/create-post`)**: A protected route with a rich text editor for writing new posts.
-   **Edit Post Page (`/post/edit/:id`)**: A protected route for authors to edit their existing posts.
-   **Edit Profile Page (`/edit-profile`)**: A protected route for users to update their profile information.

---

## 📦 Key Libraries Used

-   **React**: A JavaScript library for building user interfaces.
-   **Vite**: A next-generation frontend tooling that provides a fast development experience.
-   **TypeScript**: For static typing and improved code quality.
-   **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
-   **React Router**: For declarative routing in the application.
-   **Axios**: For making HTTP requests to the backend API.
-   **Editor.js**: A block-style editor for creating rich media content.
-   **react-hot-toast**: For clean and simple notifications.
-   **react-icons**: For including popular icons in the project.
