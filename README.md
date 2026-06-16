# Booking Application API

This repository contains the backend RESTful API for a booking application, built with Node.js, Express, and MongoDB. It features a complete authentication system with email verification, role-based access control, and secure JWT handling using HttpOnly cookies.

## Features

-   **User Authentication**: Secure user registration, login, and profile management using JSON Web Tokens (JWT).
-   **Email Verification**: New users receive a verification email to activate their accounts.
-   **Secure Cookie-Based Sessions**: JWTs are stored in `HttpOnly` cookies to mitigate XSS attacks.
-   **Role-Based Access Control (RBAC)**: Differentiates between `user` and `admin` roles, laying the groundwork for protected routes.
-   **Room Management**: CRUD operations for administrators to manage hotel rooms.
-   **Booking System**: Users can create, view, and cancel their bookings. The system includes logic to prevent double-booking.
-   **Structured API Design**: Follows a modular structure with routes, controllers, models, and services.

## Technology Stack

-   **Backend**: Node.js, Express.js
-   **Database**: MongoDB with Mongoose ODM
-   **Authentication**: JSON Web Tokens (JWT), bcrypt
-   **Middleware**: `cookie-parser` for handling cookies, `cors` for cross-origin requests, `morgan` for logging.
-   **Email Service**: Nodemailer for sending verification emails.
-   **Validation**: `validator.js` for input validation.

## Getting Started

Follow these instructions to get the project running on your local machine.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later)
-   [MongoDB](https://www.mongodb.com/try/download/community) instance (local or cloud-based)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/saifChebli/booking-api.git
    cd booking-api
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory and add the following configuration. Replace the placeholder values with your actual data.

    ```env
    # Server Configuration
    PORT=5001
    NODE_ENV=development
    CLIENT_URL=http://localhost:5173

    # MongoDB Connection
    MONGO_URI=your_mongodb_connection_string

    # JWT Configuration
    JWT_SECRET=your_jwt_secret_key

    # Nodemailer Configuration (using Gmail)
    EMAIL_USER=your_email@gmail.com
    EMAIL_PASS=your_gmail_app_password
    ```
    > **Note**: For `EMAIL_PASS`, you need to use a Google App Password, not your regular Gmail password.

4.  **Start the development server:**
    ```sh
    npm run dev
    ```
    The server will start on the port specified in your `.env` file (e.g., `http://localhost:5001`).

## Authentication Flow

The API implements a secure authentication workflow:

1.  **Registration**: A user signs up with their full name, email, and password. The account is created with `isVerified: false`.
2.  **Email Verification**: An email with a unique verification link is sent to the user.
3.  **Account Activation**: The user clicks the link, hits the verification endpoint, and the API updates their account to `isVerified: true`.
4.  **Login**: The user logs in with their credentials. Upon success, the API sets a secure, `HttpOnly` cookie named `accessToken` containing the JWT.
5.  **Authenticated Requests**: The `accessToken` cookie is automatically included in all subsequent requests to protected endpoints, where it is validated by the authentication middleware.

## API Endpoints

The API provides the following endpoints. Protected routes require a valid `accessToken` cookie.

### Health Check

| Method | Endpoint      | Description           |
| :----- | :------------ | :-------------------- |
| `GET`  | `/api/health` | Checks if the API is running. |

### Auth Endpoints

| Method | Endpoint                    | Description                                  |
| :----- | :-------------------------- | :------------------------------------------- |
| `POST`   | `/users`                    | Register a new user account.                 |
| `GET`    | `/users/:verificationToken` | Verify a user's account via the email link.  |
| `POST`   | `/`                         | Log in a user and set the `accessToken` cookie. |

### User Endpoints

| Method | Endpoint | Protection | Description                            |
| :----- | :------- | :--------- | :------------------------------------- |
| `GET`  | `/me`    | `User`     | Get the profile of the authenticated user. |

### Room Endpoints

| Method   | Endpoint        | Protection | Description                                |
| :------- | :-------------- | :--------- | :----------------------------------------- |
| `POST`   | `/rooms`        | `Admin`    | Create a new room.                         |
| `GET`    | `/rooms`        | `Public`   | Get a list of all available rooms.         |
| `GET`    | `/rooms/:roomId`  | `Public`   | Get details for a single room by its ID.   |
| `PUT`    | `/rooms/:roomId`  | `Admin`    | Update an existing room's details.         |
| `DELETE` | `/rooms/:roomId`  | `Admin`    | Delete a room.                             |

### Booking Endpoints

| Method | Endpoint             | Protection | Description                                                            |
| :----- | :------------------- | :--------- | :--------------------------------------------------------------------- |
| `POST` | `/bookings`          | `User`     | Create a new booking for a room.                                       |
| `GET`  | `/bookings`          | `User`/`Admin` | Get a list of all bookings in the system.                              |
| `PUT`  | `/bookings/:bookingId` | `User`     | Cancel a booking. The booking status is changed to `cancelled`.        |
| `PUT`  | `/bookings/:bookingId` | `Admin`    | Update the status of a booking (e.g., "confirmed", "completed"). _(Controller exists but is not routed)_ |
