import React, {useEffect, useState} from 'react';
import './Payment.css';
import { useStateValue } from './StateProvider';
import CheckoutProduct from './CheckoutProduct';
import axios from './axios'
import { Link, replace, useNavigate } from 'react-router-dom';
import { CardElement } from '@stripe/react-stripe-js';
import CurrencyFormat from 'react-currency-format';
import { getBasketTotal } from './reducer';
import { useStripe, useElements } from '@stripe/react-stripe-js';
import { db } from './firebase'
import { doc, setDoc } from 'firebase/firestore'; 

function Payment() {
    const [{ basket, user }, dispatch] = useStateValue();
    const [error, setError] = useState(null);
    const [disabled, setDisabled] = useState(null);
    const [succeeded, setSucceeded] = useState(false);
    const [processing, setProcessing] = useState('');
    const [clientSecret, setClientSecret] = useState(true);
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();



    useEffect(() => {
        console.log('Basket contents:', basket);
        const getClientSecret = async () => {
            const total = getBasketTotal(basket) * 100;
            console.log('Total being sent:', total);
            const response = await axios({
                method: 'post',
                url: `/payments/create?total=${total}`
            });
            setClientSecret(response.data.clientSecret);
        };
        getClientSecret();
    }, [basket])

    console.log('Secret key is ', clientSecret);
    const handleSubmit = async (event) => {
        event.preventDefault();
        setProcessing(true);
        const payload = await stripe.confirmCardPayment(clientSecret, {
            payment_method : {
                card : elements.getElement(CardElement)
            }
        }).then(({paymentIntent}) => {
            setDoc(doc(db, 'users', user?.uid, 'orders', paymentIntent.id), {
                basket: basket, 
                amount: paymentIntent.amount,
                created: paymentIntent.created
            });


            setSucceeded(true);
            setError(null);
            setProcessing(false);
            dispatch({
                type : 'EMPTY_BASKET'
            })
            navigate('/orders', {replace : true})
        })
    }

    const handleChange = e => {
        setDisabled(e.empty);
        setError(e.error? e.error.message : '');
    }
    return (
        <div className='payment'>
            <div className='payment__container'>
                <h1>Checkout <Link to='/checkout'>{basket?.length} items</Link></h1>
                <div className='payment__section'>
                    <div className='payment__title'>
                        <h3>Delivery Address</h3>
                    </div>
                    <div className='payment__address'>
                        <p>{user?.email}</p>
                        <p>C/10/07</p>
                        <p>Platinum City</p>
                        <p>Bangalore, KA</p>
                    </div>
                </div>

                <div className='payment__section'>
                    <div className='payment__title'>
                        <h3>Review items and Delivery</h3>
                    </div>
                    <div className='payment__items'>
                        {basket?.map(item => (
                            <CheckoutProduct
                                id={item.id}
                                title={item.title}
                                image={item.image}
                                price={item.price}
                                rating={item.rating}
                                hideButton
                            />
                        ))}
                    </div>
                </div>

                <div className='payment__section'>
                    <div className='payment__title'>
                        <h3>Payment Method</h3>
                    </div>
                    <div className='payment__details'>
                        <form onSubmit={handleSubmit}>
                            <CardElement onChange={handleChange} />
                            <div className='payment__priceContainer'>
                                <CurrencyFormat
                                    renderText = {(value) => (
                                        <>
                                        <h3>Order Total: {value}</h3>
                                        </>
                                    )}
                                    decimalScale={2}
                                    value={getBasketTotal(basket)}
                                    displayType={'text'}
                                    thousandSeparator={true}
                                    prefix={'$'}
                                />
                                <button disabled={processing || disabled || succeeded}>
                                    <span>
                                        {processing ? <p>Processing</p> : 
                                        'Buy Now'}
                                    </span>
                                </button>
                            </div>
                            {error && <div>{error}</div>}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Payment;