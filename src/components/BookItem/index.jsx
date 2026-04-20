import { FaRegEye, FaStarHalfStroke } from 'react-icons/fa6';
import { FaStar } from 'react-icons/fa';
import { MdOutlineFavoriteBorder, MdOutlineShuffle } from 'react-icons/md';

import './index.css';

const BookItem = ({ bookObj }) => {
  const { title, price, rating, description, imageUrl } = bookObj;

  return (
    <article className="card">
      <img src={imageUrl} className="book-img" alt="book_imgs" />
      <div className="card-text">
        <h1>{title}</h1>
        <h3>₹ {price}</h3>
        <div className="rating-row">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStarHalfStroke />
          <span>{rating}</span>
        </div>
        <p className="card-para">{description}</p>
        <div className="button-icons-row">
          <button className="add-to-cart-btn">Add to cart</button>
          <span className="icons-cont">
            <span className="icons-bg">
              <MdOutlineFavoriteBorder className="icon" />
            </span>
            <span className="icons-bg">
              <MdOutlineShuffle className="icon" />
            </span>
            <span className="icons-bg">
              <FaRegEye className="icon" />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
};

export default BookItem;
