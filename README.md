 # The Curious Researcher
**Developed by: Sahithi Myneni**

### Question. Investigate. Discover.

The Curious Researcher is a web-based research and publication platform designed to make research articles and academic papers accessible through a simple and user-friendly interface.

The platform provides separate access for administrators and readers, allowing administrators to manage publications while readers can explore articles and research papers.

## Features

### Admin Module
- Secure administrator login.
- Admin dashboard.
- Add, edit, and delete research articles.
- Upload and manage research papers in PDF format.
- View publication statistics.
- Manage published content.

### Reader Module
- Reader registration and login.
- Email verification.
- Password reset functionality.
- Browse and read research articles.
- Explore research papers.
- View and download PDF documents.
- Protected access to uploaded research paper PDFs.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router

### Backend
- Node.js
- Express.js
- REST API
- JSON Web Token (JWT)
- bcrypt

### Database
- MongoDB
- Mongoose

### Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## Project Structure

```text
the-curious-researcher/
│
├── frontend/
│   ├── src/
│   │   ├── admin/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

*Note: Adjust the folder structure above if your actual project uses different folder names.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_SETUP_KEY=your_admin_setup_key
```

Add any additional email or password-reset environment variables required by your backend.

Start the backend:

```bash
npm start
```

Backend runs locally at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs locally at:

```text
http://localhost:5173
```

## Environment Variables

Never upload your `.env` file or expose passwords, database credentials, JWT secrets, or email credentials publicly.

Configure environment variables securely in your deployment platforms.

## Deployment

The application can be deployed using:

- **GitHub:** Source code management.
- **MongoDB Atlas:** Cloud database hosting.
- **Render:** Backend hosting.
- **Vercel:** Frontend hosting.

The frontend communicates with the backend through REST API endpoints.

## Security

- JWT-based authentication.
- Password hashing.
- Role-based access control.
- Protected research paper PDF access.
- Environment-based secret management.

## Future Enhancements

- Advanced research paper search.
- Research categories and filtering.
- User profile management.
- Research recommendations.
- Improved analytics dashboard.
- Cloud-based PDF storage.

## Project Objective

The objective of The Curious Researcher is to provide a centralized digital platform for managing, discovering, and accessing research articles and academic publications.

---

**The Curious Researcher**

*Question. Investigate. Discover.*
