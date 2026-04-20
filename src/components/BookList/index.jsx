import { useEffect, useState } from 'react';
import BookItem from '../BookItem';
import Header from '../Header';

import './index.css';

const BookList = () => {
  const [bookList, setBookList] = useState([]);

  useEffect(() => {
    const getBookList = async () => {
      const apiUrl = 'https://www.jsonkeeper.com/b/L7NKO';
      const response = await fetch(apiUrl);
      const data = await response.json();
      setBookList(data);
    };

    getBookList();
  }, []);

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
          {bookList.map(eachBook => (
            <li className="book-info" key={eachBook.uniqueId}>
              <BookItem bookObj={eachBook} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BookList;
