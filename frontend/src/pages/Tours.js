import React, {useEffect, useState} from 'react';
import api from '../api';

export default function Tours(){
  const [list, setList] = useState([]);
  const [form, setForm] = useState({name:'',description:'',duration:'',price:'',availableDates:''});
  const [editingId, setEditingId] = useState(null);

  useEffect(()=>{ fetchAll(); },[]);
  const fetchAll = async ()=> {
    const res = await api.get('/api/tours');
    setList(res.data);
  };

  const submit = async (e)=>{
    e.preventDefault();
    const body = {
      name: form.name,
      description: form.description,
      duration: form.duration,
      price: Number(form.price) || 0,
      // split dates by comma
      availableDates: form.availableDates ? form.availableDates.split(',').map(d=>new Date(d.trim())) : []
    };
    if(editingId){
      await api.put('/api/tours/'+editingId, body);
      setEditingId(null);
    } else {
      await api.post('/api/tours', body);
    }
    setForm({name:'',description:'',duration:'',price:'',availableDates:''});
    fetchAll();
  };

  const edit = (t) => {
    setForm({name:t.name,description:t.description,duration:t.duration,price:t.price,availableDates:(t.availableDates||[]).map(d=>new Date(d).toISOString().slice(0,10)).join(',')});
    setEditingId(t._id);
  };
  const del = async (id)=> { if(!window.confirm('Eliminar tour?')) return; await api.delete('/api/tours/'+id); fetchAll(); };

  return (
    <div>
      <h2>Tours</h2>
      <form onSubmit={submit}>
        <input required placeholder="Nombre" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input placeholder="Descripción" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
        <input placeholder="Duración" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})}/>
        <input placeholder="Precio" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/>
        <input placeholder="Fechas (YYYY-MM-DD, separadas por coma)" value={form.availableDates} onChange={e=>setForm({...form,availableDates:e.target.value})}/>
        <button>{editingId ? 'Guardar' : 'Crear'}</button>
      </form>

      <ul>
        {list.map(t=>(
          <li key={t._id}>
            <strong>{t.name}</strong> — ${t.price} — {t.duration}
            <div>
              <button onClick={()=>edit(t)}>Editar</button>
              <button onClick={()=>del(t._id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
