const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// Create
router.post('/', async (req,res)=>{
  try{
    // expected: { customer, tour, date, people }
    const r = new Reservation(req.body);
    await r.save();
    res.json(r);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Read all (with populate)
router.get('/', async (req,res)=>{
  try{
    const items = await Reservation.find().populate('customer').populate('tour').sort({createdAt:-1});
    res.json(items);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Read one
router.get('/:id', async (req,res)=>{
  try{
    const item = await Reservation.findById(req.params.id).populate('customer').populate('tour');
    res.json(item);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Update
router.put('/:id', async (req,res)=>{
  try{
    const updated = await Reservation.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(updated);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Delete
router.delete('/:id', async (req,res)=>{
  try{
    await Reservation.findByIdAndDelete(req.params.id);
    res.json({msg:'Eliminado'});
  }catch(err){ res.status(500).json({error:err.message}); }
});

module.exports = router;
