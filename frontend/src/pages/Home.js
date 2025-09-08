import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooks, setSearchTerm } from '../features/booksSlice';
import BookCard from '../components/BookCard';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { books, loading, error, searchTerm } = useSelector((state) => state.books);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  useEffect(() => {
    dispatch(fetchBooks({ search: searchTerm }));
  }, [dispatch, searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(localSearchTerm));
  };

  const handleSearchChange = (e) => {
    setLocalSearchTerm(e.target.value);
  };

  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Library Management System</h1>
        <p>Discover, borrow, and manage books with ease</p>
      </div>

      <div className="search-section">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={localSearchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </div>

      <div className="books-section">
        <h2>Available Books</h2>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading books...</div>
        ) : (
          <div className="books-grid">
            {books.length > 0 ? (
              books.map((book) => (
                <BookCard key={book._id} book={book} />
              ))
            ) : (
              <div className="no-books">
                {searchTerm ? 'No books found matching your search.' : 'No books available.'}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;