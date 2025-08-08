const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

router.post('/register', async (req,res)=>{
  try{
    const {name,email,password} = req.body;
    if(!email || !password || !name) return res.status(400).json({msg:'Faltan datos'});
    const exists = await User.findOne({email});
    if(exists) return res.status(400).json({msg:'Usuario ya existe'});
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const user = new User({name, email, password: hash});
    await user.save();
    res.json({msg:'Usuario creado'});
  }catch(err){ res.status(500).json({error:err.message}); }
});

router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    if(!email || !password) return res.status(400).json({msg:'Faltan datos'});
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Credenciales inválidas'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({msg:'Credenciales inválidas'});
    const token = jwt.sign({id:user._id, email:user.email}, process.env.JWT_SECRET, {expiresIn:'8h'});
    res.json({token, user:{id:user._id, name:user.name, email:user.email}});
  }catch(err){ res.status(500).json({error:err.message}); }
});

module.exports = router;
