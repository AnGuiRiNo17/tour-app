import React, {useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({name:'', email:'', password:''});
  const navigate = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{
      await api.post('/api/auth/register', form);
      alert('Usuario creado. Haz login.');
      navigate('/login');
    }catch(err){
      alert(err.response?.data?.msg || 'Error');
    }
  };
  return (
    <div style={{maxWidth:400, margin:'auto'}}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input required placeholder="Nombre" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <br/>
        <input required placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <br/>
        <input type="password" required placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
        <br/>
        <button type="submit">Crear cuenta</button>
      </form>
    </div>
  );
}
