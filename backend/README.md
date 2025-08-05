# BlogVerse API - Backend

This directory contains the backend server for the BlogVerse application. It is built with Node.js, Express.js, and TypeScript, and it exposes a RESTful API for all frontend operations.

---

## ▶️ How to Run

1.  **Install dependencies:**
    ```sh
    npm install
    ```

2.  **Set up Environment Variables:**
    Create a `.env` file in this directory by copying the example:
    ```sh
    cp .env.example .env
    ```
    Now, open the `.env` file and add your configuration values:
    -   `MONGO_URI`: Your MongoDB connection string.
    -   `JWT_SECRET`: A long, random, and secret string for signing JWTs.
    -   `PORT`: The port for the server to run on (defaults to `5000`).

3.  **Run the development server:**
    This command uses `nodemon` and `ts-node` to automatically restart the server on file changes.
    ```sh
    npm run dev
    ```

4.  **Build for production:**
    This command compiles the TypeScript code to JavaScript in the `/dist` folder.
    ```sh
    npm run build
    ```

---

## 📝 API Endpoints

All endpoints are prefixed with `/api`.

### Auth Routes (`/api/auth`)

-   `POST /signup`: Register a new user. Expects `multipart/form-data` with `name`, `email`, `password`, and an optional `profilePicture` file.
-   `POST /login`: Authenticate a user. Expects `email` and `password`.

### Post Routes (`/api/posts`)

-   `GET /`: Get all posts from all users.
-   `POST /`: Create a new post (Protected). Expects `multipart/form-data` with `title`, `content` (JSON string), and an optional `coverImage` file.
-   `GET /:id`: Get a single post by its ID.
-   `PUT /:id`: Update a post by its ID (Protected, Author only).
-   `DELETE /:id`: Delete a post by its ID (Protected, Author only).

### User Routes (`/api/users`)

-   `GET /profile/:id`: Get a user's public profile and all their posts.
-   `PUT /profile`: Update the logged-in user's profile (Protected).

---

## 📦 Key Packages Used

-   **express**: Web framework for Node.js.
-   **mongoose**: Elegant MongoDB object modeling.
-   **typescript**: Superset of JavaScript for strong typing.
-   **jsonwebtoken**: For generating and verifying JWTs.
-   **bcryptjs**: For hashing passwords.
-   **multer**: Middleware for handling `multipart/form-data` (file uploads).
-   **cors**: For enabling Cross-Origin Resource Sharing.
-   **dotenv**: For loading environment variables from a `.env` file.
