const express = require('express');
const router = express.Router();
const Tour = require('../models/Tour');

// Create
router.post('/', async (req,res)=>{
  try{
    const t = new Tour(req.body);
    await t.save();
    res.json(t);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Read all
router.get('/', async (req,res)=>{
  try{
    const items = await Tour.find().sort({createdAt:-1});
    res.json(items);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Read one
router.get('/:id', async (req,res)=>{
  try{
    const item = await Tour.findById(req.params.id);
    res.json(item);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Update
router.put('/:id', async (req,res)=>{
  try{
    const updated = await Tour.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(updated);
  }catch(err){ res.status(500).json({error:err.message}); }
});

// Delete
router.delete('/:id', async (req,res)=>{
  try{
    await Tour.findByIdAndDelete(req.params.id);
    res.json({msg:'Eliminado'});
  }catch(err){ res.status(500).json({error:err.message}); }
});

module.exports = router;
