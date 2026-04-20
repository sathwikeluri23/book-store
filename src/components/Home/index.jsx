import Header from '../Header';
import './index.css';
import { useNavigate } from 'react-router';

const Home = () => {
  const navigate = useNavigate();

  const handleExploreMore = () => {
    navigate('/books');
  };
  return (
    <div className="home-bg">
      <Header />
      <div className="banner">
        <div className="banner-txt">
          <h1>Discover Your Next Literary Adventure!</h1>
          <p>
            Explore our curated collection of books spanning fiction,
            non-fiction, and everything in between. Whether you're seeking
            thrilling mysteries, insightful biographies, or timeless classics,
            our online bookstore offers a seamless shopping experience with fast
            delivery and personalized recommendations to fuel your reading
            passion.
          </p>
          <button onClick={handleExploreMore}>Explore More</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
