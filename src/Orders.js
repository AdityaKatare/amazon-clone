import React, { useEffect, useState } from 'react'
import './Orders.css'
import { db } from './firebase'
import {useStateValue} from './StateProvider'
import Order from './Order'
import { collection, doc, onSnapshot, orderBy, query } from 'firebase/firestore';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [{basket, user}, dispatch] = useStateValue();
  useEffect(() => {
    if (user){
      const ordersRef = collection(doc(collection(db, 'user'), user?.uid), 'orders');
      const q = query(ordersRef, orderBy('created', 'desc'));

      const unsubscribe = onSnapshot(q, (snapshot) => {
        setOrders(snapshot.docs.map((doc) => ({
          id: doc.id,
          data: doc.data(),
        })));
      });

      return () => unsubscribe();
    }
    else{
      setOrders([])
    }
  }, [user])
  return (
    <div className='orders'>
      <h1>Your Orders</h1>
      <div className='orders__order'>
        {orders?.map(order => (
          <Order order={order}/>
        ))}
      </div>
    </div>
  )
}

export default Orders
