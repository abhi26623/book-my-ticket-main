# Book My Ticket

A secure and dynamic seat booking application. 
This project uses Node.js, Express, and PostgreSQL to provide a robust API backend, alongside a natively served frontend (`index.html`) to deliver seamless seat selection, authentication, and booking functionality down to the database layer.

## Overview & Flow

1. **Authentication:** 
   Users can register and log in via the `/api/auth` endpoints. Passwords are securely hashed using `bcrypt` and sessions are maintained using JWT (JSON Web Tokens). A dynamic modal or button on the frontend gracefully handles user login vs registration states.
2. **Seat Management:** 
   Once authenticated, users can view available seats and book them using the `/api/seats` endpoints. Explicit user confirmation is captured prior to booking. The backend manages concurrent bookings securely with database transactions ensuring accurate, real-time availability.
3. **Frontend Integration:** 
   The frontend is delivered directly via the express engine natively (`index.html`) and leverages vanilla JavaScript, standard REST patterns, and dynamic UI states using interactions like `confirm()` dialogue flows.

## Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** PostgreSQL
* **Security:** JWT (jsonwebtoken), Bcrypt
* **Request Validation/Handling:** Joi, express-cors

## Project Structure

```bash
├── package.json
├── server.js              # Application Entry Point
├── index.html             # Main View UI
├── .env.example           # Environment configurations template
└── src/
    ├── app.js             # Express app setup and middleware wrapping
    ├── common/            # Database config, custom error handlers 
    └── module/            
        ├── auth/          # Auth routes, controllers, services
        └── seats/         # Seat booking routes, controllers, services
```

## Setup & Run Instructions

### 1. Prerequisites
Ensure you have Node.js and PostgreSQL installed on your system.

### 2. Install dependencies
```bash
npm install
```

### 3. Database Configuration
1. Check the local `Hackathon_Postgres_Guide.md` (if available for detailed schema setup) to create the respective database and tables within Postgres.
2. Ensure you have the `Seat` and `User` related schemas built as expected by the routes.

### 4. Environment Variables
Create a root level `.env` file referencing `.env.example` as a template. Include essential parameters such as your PostgreSQL credentials, port configurations, and JWT secrets. 

```env
PORT=8080
PG_USER=your_postgres_user
PG_PASSWORD=your_password
PG_HOST=localhost
PG_PORT=5432
PG_DATABASE=book_my_ticket
JWT_SECRET=your_jwt_secret
```

### 5. Running the API Locally
Depending on your need:
To start normally:
```bash
npm start
```

To run with auto-reload (development mode):
```bash
npm run dev
```

### 6. Usage
Once running, navigate to `http://localhost:8080` (or whatever port you specified in your `.env`) in your web browser. You'll be served the `index.html` application interface to register and start booking seats!
