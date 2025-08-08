import React, {useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({email:'', password:''});
  const navigate = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await api.post('/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/customers');
    }catch(err){
      alert(err.response?.data?.msg || 'Error en login');
    }
  };
  return (
    <div style={{maxWidth:400, margin:'auto'}}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input required placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <br/>
        <input type="password" required placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <br/>
        <button type="submit">Entrar</button>
      </form>
      <p>Si no tienes cuenta, regístrate.</p>
    </div>
  );
}
