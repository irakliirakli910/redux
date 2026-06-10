import { useState } from 'react'
import './App.css'
import { useSelector, useDispatch } from 'react-redux';
import { gazdra, shemcireba } from './counterSlice';
import { Navbar } from './Navbar';
import LoginBox from "./LoginBox"


import { ProductsList } from './ProductsList'; 
import { Cart } from './Cart';

function App() {
  const counter = useSelector(s => s.counter.value);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dis = useDispatch();

  return (
    <>
      
      <div style={{ textAlign: 'center', margin: '10px 0' }}>
        <button onClick={() => dis(shemcireba())}> - </button>
        <b style={{ margin: '0 10px' }}>{counter}</b>
        <button onClick={() => dis(gazdra())}> + </button>
      </div>

      <div>
        <Navbar />
        
        <main style={{ padding: '5px', textAlign: 'center' }}>
          <h2>კეთილი იყოს თქვენი მობრძანება ჩვენს პლატფორმაზე</h2>
          
          {!isAuthenticated ? (
            <LoginBox />
          ) : (
            // 2. აქ, როცა იუზერი ავტორიზებულია, მწვანე ტექსტის გარდა ვუჩვენებთ მაღაზიასაც
            <div style={{ marginTop: '5px' }}>
              <div style={{ color: 'green', fontWeight: 'bold', marginBottom: '15px' }}>
                თქვენ წარმატებით გაიარეთ ავტორიზაცია!
              </div>
              
              {/* პროდუქტები და კალათა */}
              <ProductsList />
              <Cart />
            </div>
          )}
        </main>
      </div>
    </>
  )
}

export default App;