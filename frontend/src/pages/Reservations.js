import React, {useEffect, useState} from 'react';
import api from '../api';

export default function Reservations(){
  const [list, setList] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [tours, setTours] = useState([]);
  const [form, setForm] = useState({customer:'', tour:'', date:'', people:1});
  const [editingId, setEditingId] = useState(null);

  useEffect(()=>{ fetchAll(); fetchData(); },[]);
  const fetchAll = async ()=> {
    const res = await api.get('/api/reservations');
    setList(res.data);
  };
  const fetchData = async ()=>{
    const c = await api.get('/api/customers');
    setCustomers(c.data);
    const t = await api.get('/api/tours');
    setTours(t.data);
  };

  const submit = async (e)=>{
    e.preventDefault();
    const body = {
      customer: form.customer,
      tour: form.tour,
      date: new Date(form.date),
      people: Number(form.people)
    };
    if(editingId){
      await api.put('/api/reservations/'+editingId, body);
      setEditingId(null);
    } else {
      await api.post('/api/reservations', body);
    }
    setForm({customer:'', tour:'', date:'', people:1});
    fetchAll();
  };

  const edit = (r) => {
    setForm({customer:r.customer._id, tour:r.tour._id, date:new Date(r.date).toISOString().slice(0,10), people:r.people});
    setEditingId(r._id);
  };
  const del = async (id)=> { if(!window.confirm('Eliminar reserva?')) return; await api.delete('/api/reservations/'+id); fetchAll(); };

  return (
    <div>
      <h2>Reservas</h2>
      <form onSubmit={submit}>
        <select required value={form.customer} onChange={e=>setForm({...form,customer:e.target.value})}>
          <option value="">Selecciona cliente</option>
          {customers.map(c=> <option key={c._id} value={c._id}>{c.name} — {c.email}</option>)}
        </select>
        <select required value={form.tour} onChange={e=>setForm({...form,tour:e.target.value})}>
          <option value="">Selecciona tour</option>
          {tours.map(t=> <option key={t._id} value={t._id}>{t.name} — ${t.price}</option>)}
        </select>
        <input type="date" required value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
        <input type="number" min="1" value={form.people} onChange={e=>setForm({...form,people:e.target.value})}/>
        <button>{editingId ? 'Guardar' : 'Crear'}</button>
      </form>

      <ul>
        {list.map(r=>(
          <li key={r._id}>
            <strong>{r.customer?.name}</strong> — {r.tour?.name} — {new Date(r.date).toLocaleDateString()} — {r.people} personas
            <div>
              <button onClick={()=>edit(r)}>Editar</button>
              <button onClick={()=>del(r._id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
