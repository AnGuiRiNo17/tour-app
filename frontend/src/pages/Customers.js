import React, {useEffect, useState} from 'react';
import api from '../api';

export default function Customers(){
  const [list, setList] = useState([]);
  const [form, setForm] = useState({name:'',email:'',phone:'',notes:''});
  const [editingId, setEditingId] = useState(null);

  useEffect(()=>{ fetchAll(); },[]);
  const fetchAll = async ()=> {
    const res = await api.get('/api/customers');
    setList(res.data);
  };

  const submit = async (e)=>{
    e.preventDefault();
    if(editingId){
      await api.put('/api/customers/'+editingId, form);
      setEditingId(null);
    } else {
      await api.post('/api/customers', form);
    }
    setForm({name:'',email:'',phone:'',notes:''});
    fetchAll();
  };

  const edit = (c) => { setForm({name:c.name,email:c.email,phone:c.phone,notes:c.notes}); setEditingId(c._id); };
  const del = async (id)=> { if(!window.confirm('Eliminar cliente?')) return; await api.delete('/api/customers/'+id); fetchAll(); };

  return (
    <div>
      <h2>Clientes</h2>
      <form onSubmit={submit}>
        <input required placeholder="Nombre" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input required placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <input placeholder="Tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
        <input placeholder="Notas" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/>
        <button>{editingId ? 'Guardar' : 'Crear'}</button>
      </form>

      <ul>
        {list.map(c=>(
          <li key={c._id}>
            <strong>{c.name}</strong> — {c.email} — {c.phone}
            <div>
              <button onClick={()=>edit(c)}>Editar</button>
              <button onClick={()=>del(c._id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
