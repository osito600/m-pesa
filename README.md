# M-Pesa Style Investment Platform

A web application that connects investors with business owners, facilitating investment in various business ideas. This platform is inspired by the M-Pesa mobile money system, aiming to provide a seamless and secure way to manage investments and funds.

## ✨ Features

*   **User Authentication:** Secure registration and login for investors and business owners.
*   **Dual Roles:** Users can sign up as either an 'Investor' or a 'Business Owner'.
*   **Wallet System:** Each user gets a digital wallet upon registration to manage their funds.
*   **(Planned)** Browse and list business proposals.
*   **(Planned)** Invest in business proposals.
*   **(Planned)** Dashboard for tracking investments and earnings.

## 🚀 Tech Stack

*   **Frontend:**
    *   [React](https://reactjs.org/)
    *   [Vite](https://vitejs.dev/)
    *   [TypeScript](https://www.typescriptlang.org/)
    *   [React Router](https://reactrouter.com/)
*   **Backend:**
    *   [Node.js](https://nodejs.org/)
    *   [Express](https://expressjs.com/)
    *   [TypeScript](https://www.typescriptlang.org/)
    *   [PostgreSQL](https://www.postgresql.org/)
    *   [JWT](https://jwt.io/) for authentication
    *   [Bcrypt](https://www.npmjs.com/package/bcrypt) for password hashing

## 🏁 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   [Node.js](https://nodejs.org/en/download/) (v18 or later recommended)
*   [npm](https://www.npmjs.com/get-npm)
*   [PostgreSQL](https://www.postgresql.org/download/) running on your machine.

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/osito600/m-pesa.git
    cd m-pesa
    ```

2.  **Install root dependencies:**
    ```sh
    npm install
    ```

3.  **Install frontend dependencies:**
    ```sh
    npm install --prefix frontend
    ```

4.  **Install backend dependencies:**
    ```sh
    npm install --prefix backend
    ```

5.  **Setup Backend Environment:**
    *   Navigate to the `backend` directory.
    *   Create a `.env` file by copying the example: `cp .env.example .env`
    *   Edit the `.env` file with your PostgreSQL database credentials and a strong JWT secret.

6.  **Setup Database:**
    *   Connect to your PostgreSQL instance.
    *   Create a new database for the project.
    *   Run the SQL script located in `docs/DATABASE_SCHEMA.md` (or similar file) to create the necessary tables.

### Running the Application

Once the setup is complete, you can run the application from the root directory:

```sh
npm run dev
```

This will start both the backend server and the frontend development server concurrently.
*   Frontend will be available at `http://localhost:5173` (or another port if 5173 is busy).
*   Backend API will be running on `http://localhost:3000` (or as configured).

## 📂 Project Structure

```
m-pesa/
├── backend/         # Express.js backend
│   ├── src/
│   └── ...
├── frontend/        # React frontend
│   ├── src/
│   └── ...
├── docs/            # Documentation
└── package.json     # Root package for running both servers
```
