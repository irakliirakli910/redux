import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logoutSuccess } from './authSlice';

export function Navbar() {
  // სთორიდან ვიღებთ იუზერის სტატუსს და მონაცემებს
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#eee' }}>
      <h2>ჩემი საიტი</h2>
      <div>
        {isAuthenticated ? (
          <>
            <span>მოგესალმები, {user.name}! </span>
            <button onClick={() => dispatch(logoutSuccess())} style={{ marginLeft: '10px' }}>
              გასვლა
            </button>
          </>
        ) : (
          <span>გთხოვთ გაიაროთ ავტორიზაცია</span>
        )}
      </div>
    </nav>
  );
}