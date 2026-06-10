import React from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from './authSlice';

export default function LoginBox() {
  const dispatch = useDispatch();

  const handleLogin = () => {
    // ვითომ ბაზიდან წამოვიდა ეს იუზერი
    const User = { id: 1, name: "გიორგი", email: "gio@example.com" };
    
    // ვინახავთ Redux-ში
    dispatch(loginSuccess(User));
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '20px' }}>
      <h3>სისტემაში შესვლა</h3>
      <button onClick={handleLogin}>შესვლა</button>
    </div>
  );
}