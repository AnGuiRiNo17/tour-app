const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

// Create
router.post('/', async (req,res)=>{
  try {
    const c = new Customer(req.body);
    await c.save();
    res.json(c);
  } catch(err){ res.status(500).json({error:err.message}); }
});

// Read all
router.get('/', async (req,res)=>{
  try{
    const items = await Customer.find().sort({createdAt:-1});
    res.json(items);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Read one
router.get('/:id', async (req,res)=> {
  try{
    const item = await Customer.findById(req.params.id);
    res.json(item);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Update
router.put('/:id', async (req,res)=>{
  try{
    const updated = await Customer.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(updated);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Delete
router.delete('/:id', async (req,res)=>{
  try{
    await Customer.findByIdAndDelete(req.params.id);
    res.json({msg:'Eliminado'});
  }catch(err){ res.status(500).json({error:err.message}); }
});

module.exports = router;
