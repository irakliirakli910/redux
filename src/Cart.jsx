import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from './cartSlice';

export function Cart() {
  // სთორიდან მოგვაქვს კალათის ნივთები
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // ვანგარიშობთ სრულ ფასს (ფასი გამრავლებული რაოდენობაზე)
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return <div style={{ padding: '20px' }}>🛒 კალათა ცარიელია</div>;
  }

  return (
    <div style={{ padding: '20px', borderTop: '2px solid #000', marginTop: '20px' }}>
      <h2>თქვენი კალათა ({cartItems.length} დასახელება)</h2>
      
      <ul>
        {cartItems.map(item => (
          <li key={item.id} style={{ margin: '10px 0' }}>
            <strong>{item.name}</strong> — {item.price} ლარი x {item.quantity} ცალი 
            <button 
              onClick={() => dispatch(removeFromCart(item.id))} // აქ payload არის მხოლოდ ID
              style={{ marginLeft: '15px', color: 'red' }}
            >
              წაშლა
            </button>
          </li>
        ))}
      </ul>

      <h3>სულ გადასახდელი: {totalPrice} ლარი</h3>
      
      <button onClick={() => dispatch(clearCart())} style={{ background: '#ff4d4d', color: 'white' }}>
        კალათის გასუფთავება
      </button>
    </div>
  );
}