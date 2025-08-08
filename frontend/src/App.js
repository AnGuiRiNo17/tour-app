import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import Login from './pages/Login';
import Register from './pages/Register';
import Customers from './pages/Customers';
import Tours from './pages/Tours';
import Reservations from './pages/Reservations';

function App(){
  const token = localStorage.getItem('token');
  return (
    <BrowserRouter>
      <NavBar />
      <div style={{padding:20}}>
        <Routes>
          <Route path="/" element={<Navigate to={token ? "/customers" : "/login"} />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/customers" element={<Customers/>} />
          <Route path="/tours" element={<Tours/>} />
          <Route path="/reservations" element={<Reservations/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
