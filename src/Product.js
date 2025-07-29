import React, { useState } from 'react'
import './Product.css'
import { useStateValue } from './StateProvider';

function Product({ id, title, image, price, rating }) {
  const [{basket}, dispatch] = useStateValue();
  const [animate, setAnimate] = useState(false);

  const addToBasket = () => {
    setAnimate(true);
    setTimeout(() => {
      setAnimate(false);
      dispatch({
        type: 'ADD_TO_BASKET',
        item: {
          id : id,
          title : title,
          image : image,
          price : price, 
          rating : rating
        }
      })
    }, 300); // Match the animation duration
  }
  return (
    <div className={`product ${animate ? 'animate' : ''}`}>
      <div className='product__info'>
        <p>{title}</p>
        <p className='product__price'>
            <small>$</small>
            <strong>{price}</strong>
        </p>
        <div className='product__rating'>
            {Array(rating).fill().map((_,i) => (<p key={i}>⭐</p>))}
        </div>
      </div>
      <img src={image} alt='product'/>
      <button onClick={addToBasket}>Add to Basket</button>
    </div>
  ); 
}

export default Product
