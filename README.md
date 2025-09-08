# Library Management System

A full-stack web application for managing library books with user authentication and role-based access control.

## Features

### Backend (Node.js/Express)
- RESTful API for book management
- JWT-based authentication
- User roles (Admin, Member)
- MongoDB database integration
- Swagger API documentation

### Frontend (React)
- Responsive web interface
- Book search and filtering
- User authentication (login/register)
- Role-based dashboard
- Admin panel for book management
- Redux for state management

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Swagger for API documentation

### Frontend
- React 18
- Redux Toolkit for state management
- React Router for navigation
- Axios for API calls
- CSS3 for styling

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd library-management-system
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Set up environment variables

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/library-management
JWT_SECRET=your-super-secret-jwt-key
```

5. Start MongoDB service

6. Start the backend server
```bash
cd backend
npm run dev
```

7. Start the frontend development server
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Documentation: http://localhost:5000/api-docs

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Books
- `GET /api/books` - Get all books (with optional search)
- `POST /api/books` - Add new book (Admin only)
- `POST /api/books/:id/borrow` - Borrow a book
- `POST /api/books/:id/return` - Return a book
- `DELETE /api/books/:id` - Delete a book (Admin only)

## Usage

### For Members
1. Register or login to your account
2. Browse available books on the home page
3. Search books by title or author
4. Borrow available books
5. View your borrowed books in the dashboard
6. Return books when done

### For Admins
1. Login with admin credentials
2. Access the admin panel
3. Add new books to the library
4. View all books and their status
5. Delete books from the system

## Project Structure

```
library-management-system/
├── backend/
│   ├── models/
│   │   ├── Book.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── books.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.js
    │   │   └── BookCard.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   └── AdminPanel.js
    │   ├── features/
    │   │   ├── authSlice.js
    │   │   └── booksSlice.js
    │   ├── App.js
    │   ├── index.js
    │   └── store.js
    ├── public/
    │   └── index.html
    └── package.json
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.