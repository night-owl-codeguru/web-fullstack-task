import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { borrowBook, returnBook } from '../features/booksSlice';
import './BookCard.css';

const BookCard = ({ book }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { loading } = useSelector((state) => state.books);

  const handleBorrow = async () => {
    if (book.available) {
      await dispatch(borrowBook(book._id));
    }
  };

  const handleReturn = async () => {
    if (!book.available && book.borrowedBy?._id === user?._id) {
      await dispatch(returnBook(book._id));
    }
  };

  return (
    <div className={`book-card ${!book.available ? 'borrowed' : ''}`}>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-isbn">ISBN: {book.isbn}</p>
        <div className="book-status">
          <span className={`status ${book.available ? 'available' : 'unavailable'}`}>
            {book.available ? 'Available' : 'Borrowed'}
          </span>
          {!book.available && book.borrowedBy && (
            <span className="borrowed-by">
              by {book.borrowedBy.username}
            </span>
          )}
        </div>
      </div>

      <div className="book-actions">
        {user && (
          <>
            {book.available ? (
              <button
                onClick={handleBorrow}
                disabled={loading}
                className="btn btn-primary"
              >
                {loading ? 'Borrowing...' : 'Borrow'}
              </button>
            ) : (
              book.borrowedBy?._id === user._id && (
                <button
                  onClick={handleReturn}
                  disabled={loading}
                  className="btn btn-secondary"
                >
                  {loading ? 'Returning...' : 'Return'}
                </button>
              )
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BookCard;