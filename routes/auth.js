const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');

router.get('/login',(req,res)=> res.render('login'));
router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const rows = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  const user = rows[0];
  if(!user){ req.flash('error','Invalid'); return res.redirect('/auth/login'); }
  const match = await bcrypt.compare(password, user.password);
  if(!match){ req.flash('error','Invalid'); return res.redirect('/auth/login'); }
  req.session.user = { id: user.id, email: user.email, name: user.name, is_admin: user.is_admin };
  if(user.is_admin) return res.redirect('/admin');
  res.redirect('/dashboard');
});

router.get('/register',(req,res)=> res.render('register'));
router.post('/register', async (req,res)=>{
  const { name, email, password } = req.body;
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  try {
    await db.query('INSERT INTO users (email,password,name) VALUES (?,?,?)', [email,hash,name]);
    req.flash('success','Registered. Please login.');
    res.redirect('/auth/login');
  } catch(e){
    req.flash('error','Email exists or error.');
    res.redirect('/auth/register');
  }
});

router.get('/logout',(req,res)=>{ req.session.destroy(()=>res.redirect('/')); });

module.exports = router;
