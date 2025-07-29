import React from 'react'
import './Home.css'
import Product from './Product'
function Home() {
  return (
    <div className='home'>
        <div className='home__container'>
            <img className='home__image' src='https://images-eu.ssl-images-amazon.com/images/G/31/INSLGW/PD25/af_2x._CB788708155_.jpg' />           
            <div className='home__row'>
                <Product 
                id = '1'
                title='Fujifilm X-M5 26.1MP APS-C X-Trans CMOS 4 with 15-45 f/3.5-5.6 Lens'
                price={799.00}
                image = 'https://m.media-amazon.com/images/I/71g-a2u+--L._SX679_.jpg'
                rating ={5} />
                <Product 
                id = '2'
                title='Rode Wireless Go II Dual Channel Wireless Microphone System'
                price={299.99}
                image = 'https://m.media-amazon.com/images/I/519TvRDJyYL._SX679_.jpg'
                rating ={4} />
            </div>
            <div className='home__row'>
                <Product 
                id = '3'
                title='Apple MacBook Air Laptop: Apple M1 chip, 13.3-inch/33.74 cm Retina Display, 8GB RAM, 256GB SSD Storage'
                price={599.99}
                image = 'https://m.media-amazon.com/images/I/71jG+e7roXL._SX679_.jpg'
                rating ={5} />
                <Product 
                id = '4'
                title='SunScoop Hydrating Face & Body Fluid Sunscreen Spray SPF 60 PA++++ '
                price={4.99}
                image = 'https://m.media-amazon.com/images/I/51d+hqxiKvL._SX679_.jpg'
                rating ={3} />
                <Product 
                id = '5'
                title='A Court of Thorns and Roses Paperback Box Set'
                price={59.99}
                image = 'https://m.media-amazon.com/images/I/81kUu9Cs+PL._SY342_.jpg'
                rating ={4} />

            </div>
            <div className='home__row'>
                <Product 
                id = '6'
                title='Qubo Car Dashcam Pro X by Hero Group | 3MP 1296P FHD+ Camera'
                price={49.99}
                image = 'https://m.media-amazon.com/images/I/51fxwQ9ZztL._SX679_.jpg'
                rating ={4} />
            </div>
        </div>

    </div>
  )
}

export default Home
