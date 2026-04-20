import { useEffect, useState } from 'react';
import BookItem from '../BookItem';
import Header from '../Header';

import './index.css';

const BookList = () => {
  const [bookList, setBookList] = useState([]);

  useEffect(() => {
    const getBookList = async () => {
      const apiUrl = '';
      const responce = await fetch(apiUrl);
      const fet;
    };
  });
  return (
    <div className="book-list-page">
      <Header />
      <div className="book-list-content">
        <div className="search-section">
          <input
            type="search"
            className="search-input"
            placeholder="Search for your next read"
          />
        </div>
        <ul className="book-list">
          <li className="book-info">
            <BookItem />
          </li>
          <li className="book-info">
            <BookItem />
          </li>
        </ul>
      </div>
    </div>
  );
};

export default BookList;
