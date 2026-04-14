import { FaCartShopping } from 'react-icons/fa6';
import './index.css';
import { Link } from 'react-router';
import { MdOutlineFavoriteBorder } from 'react-icons/md';

const Header = () => {
  return (
    <header>
      <nav>
        <div className="logo-container">
          <img src="https://i.pinimg.com/1200x/e5/4d/e2/e54de290faea1a1a87922481fa858fa6.jpg" />
          <p className="logo-text"> Bookie </p>
        </div>
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/books" className="nav-link">
              Shop
            </Link>
          </li>
          <li>
            <Link to="/cart" className="nav-link">
              Cart
            </Link>
          </li>
        </ul>
        <div className="icons-container">
          <div className="icon-bg">
            <FaCartShopping />
          </div>
          <div className="icon-bg">
            <MdOutlineFavoriteBorder />
          </div>
        </div>
      </nav>
    </header>
  );
};
export default Header;
