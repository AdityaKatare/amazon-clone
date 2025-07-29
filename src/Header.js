import React from 'react';
import './Header.css';
import SearchIcon from '@mui/icons-material/Search';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import { Link } from 'react-router-dom';
import { useStateValue } from './StateProvider';
import { auth } from './firebase';

function Header() {
  const [{ basket, user }, dispatch] = useStateValue();
  const handleAuthentication = () => {
    if (user) {
      auth.signOut();
    }
  };

  return (
    <div className='headerContainer'>
      <div className='header'>
        <Link to='/'>
          <img className='header__logo' src='https://pngimg.com/uploads/amazon/amazon_PNG11.png' alt='Amazon Logo' />
        </Link>
        <div className='header__search'>
          <input className='header__seachfield' type='text' placeholder='Search Amazon' />
          <SearchIcon className='header__searchIcon' />
        </div>
        <div className='header__nav'>
          <Link to={!user && '/login'}>
            <div onClick={handleAuthentication} className='header__option'>
              <span className='header__optionlineOne'>Hello, {!user ? 'Guest' : user.email}</span>
              <span className='header__optionlineTwo'>{user ? 'Sign out' : 'Sign in'}</span>
            </div>
          </Link>
          <Link to='orders'>
          <div className='header__option'>
            <span className='header__optionlineOne'>Returns</span>
            <span className='header__optionlineTwo'>Orders</span>
          </div>
          </Link>
          <div className='header__option'>
            <span className='header__optionlineOne'>Your</span>
            <span className='header__optionlineTwo'>Subscription</span>
          </div>
          <Link to='/Checkout'>
            <div className='header__optionBasket'>
              <LocalMallIcon />
              <span className='header__optionlineTwo header__optionBasketCount'>{basket?.length}</span>
            </div>
          </Link>
        </div>
      </div>
      <div className='header2'>
        <span><LocationPinIcon /><h6>Delivering to Bangalore</h6></span>
        <span><h6>Today's Deals</h6></span>
        <span><h6>Best Sellers</h6></span>
        <span><h6>New Releases</h6></span>
      </div>
    </div>
  );
}

export default Header;
