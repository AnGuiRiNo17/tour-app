import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar(){
  const navigate = useNavigate();
  function logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }
  return (
    <nav style={{display:'flex',gap:10,padding:10,background:'#eee'}}>
      <Link to="/customers">Clientes</Link>
      <Link to="/tours">Tours</Link>
      <Link to="/reservations">Reservas</Link>
      <div style={{marginLeft:'auto'}}>
        <button onClick={logout}>Salir</button>
      </div>
    </nav>
  );
}
