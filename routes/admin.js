const express = require('express');
const router = express.Router();
const db = require('../db');

function adminOnly(req,res,next){
  if(!req.session.user || !req.session.user.is_admin) return res.redirect('/auth/login');
  next();
}

router.get('/', adminOnly, async (req,res)=>{
  const users = await db.query('SELECT id,email,name,is_admin FROM users');
  const orders = await db.query('SELECT o.*, p.name as plan_name, u.email as user_email FROM orders o JOIN plans p ON p.id=o.plan_id JOIN users u ON u.id=o.user_id');
  res.render('admin/index',{ users, orders });
});

router.post('/orders/:id/activate', adminOnly, async (req,res)=>{
  const id = req.params.id;
  await db.query('UPDATE orders SET status = ? WHERE id = ?', ['active', id]);
  // generate invoice would be triggered here if needed
  res.redirect('/admin');
});

module.exports = router;
