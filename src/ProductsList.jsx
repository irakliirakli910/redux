import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from './cartSlice';

const products = [
  { id: 1, name: "iPhone 16", price: 2199 },
  { id: 2, name: "AirPods 4", price: 549 },
  { id: 3, name: "MacBook Air M3", price: 3249 },
  { id: 4, name: "Galaxy S24 Ultra", price: 2999 },
  { id: 5, name: "Sony Headphones", price: 899 },
  { id: 6, name: "PlayStation 5", price: 1349 },
  { id: 7, name: "JBL Speaker", price: 429 },
  { id: 8, name: "Apple Watch 10", price: 1299 }
];

export function ProductsList() {
  const dispatch = useDispatch();

  return (
    <div style={{ padding: '20px' }}>
      <h2>პროდუქტები</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        {products.map(prod => (
          <div key={prod.id} style={{ border: '1px solid #ccc', padding: '15px' }}>
            <h4>{prod.name}</h4>
            <p>ფასი: {prod.price} ლარი</p>
         
            <button onClick={() => dispatch(addToCart(prod))}>
              კალათაში დამატება
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}