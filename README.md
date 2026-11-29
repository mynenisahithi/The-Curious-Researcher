# The Curious Researcher

**Question. Investigate. Discover.**

The Curious Researcher is a personal research management web application designed to provide a centralized digital space to store, organize, and access articles and academic research papers.

It is also being developed to allow readers to explore the content selected for sharing.

## Features

### Administrator Module
- Secure administrator login
- Admin dashboard
- Add, edit, and delete articles
- Upload and manage research papers
- Manage publication content

### Reader Module
- Reader registration and login
- Password reset functionality
- Browse available articles
- Explore research papers
- View and download PDF documents

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router

**Backend**
- Node.js
- Express.js
- REST API
- JSON Web Token (JWT)

**Database**
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Git and GitHub
- Postman

## Project Structure

```text
the-curious-researcher/
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── public/
│
├── src/
│   ├── admin/
│   ├── assets/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/mynenisahithi/The-Curious-Researcher.git
cd The-Curious-Researcher
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables.

Never upload your `.env` file or expose database credentials, passwords, or secret keys.

Start the backend using the start script configured in `backend/package.json`.

### 3. Frontend setup

Open another terminal in the project root:

```bash
npm install
npm run dev
```

The frontend development server runs locally at:

`http://localhost:5173/`

## Project Objective

To build a personal digital repository that makes it easier to preserve, organize, and retrieve articles and research papers while providing an option to share selected content with readers.

## Future Enhancements
- Research categories and filtering
- Advanced search functionality
- Improved analytics dashboard
- Cloud-based document storage
- Additional reader features

## Developer

**Sahithi Myneni**

*The Curious Researcher — Question. Investigate. Discover.*
 