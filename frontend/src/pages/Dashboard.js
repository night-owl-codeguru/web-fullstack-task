import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getProfile } from '../features/authSlice';
import { fetchBooks } from '../features/booksSlice';
import BookCard from '../components/BookCard';
import './Dashboard.css';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useSelector((state) => state.auth);
  const { books, loading: booksLoading, error } = useSelector((state) => state.books);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    dispatch(getProfile());
    dispatch(fetchBooks());
  }, [dispatch, user, navigate]);

  if (authLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  const borrowedBooks = books.filter(book => !book.available && book.borrowedBy?._id === user._id);
  const availableBooks = books.filter(book => book.available);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="user-info">
          <h2>Welcome, {user.username}!</h2>
          <p>Role: {user.role}</p>
        </div>
      </div>

      <div className="dashboard-content">
        <section className="borrowed-books">
          <h2>Your Borrowed Books ({borrowedBooks.length})</h2>
          {borrowedBooks.length > 0 ? (
            <div className="books-grid">
              {borrowedBooks.map((book) => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>
          ) : (
            <p>You haven't borrowed any books yet.</p>
          )}
        </section>

        <section className="available-books">
          <h2>Available Books</h2>
          {booksLoading ? (
            <div className="loading">Loading books...</div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : (
            <div className="books-grid">
              {availableBooks.map((book) => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;