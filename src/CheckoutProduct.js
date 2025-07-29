import React from 'react'
import './CheckoutProduct.css'
import { useStateValue } from './StateProvider'
function CheckoutProduct({id, title, image, price, rating, hideButton}) {
    const [{basket}, dispatch] = useStateValue();
    const removeFromBasket = () => {
        dispatch({
            type:'REMOVE_FROM_BASKET',
            id: id,
        })
    }
  return (
    <div className='checkoutProduct'>
      <img className='checkoutProductImage' src={image} />
      <div className='checkoutProduct__info'>
        <p className='checkoutProduct__title'>{title}</p>
        <p className='checkoutProduct__price'>
            <small>$</small>
            <strong>{price}</strong>
        </p>
        <div className='rating'>
            {Array(rating).fill().map((_,i) => (<p>⭐</p>))}
        </div>
        {!hideButton && (<button onClick={removeFromBasket}>Remove from Basket</button>)}
      </div>
    </div>
  )
}

export default CheckoutProduct
