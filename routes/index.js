const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  const plans = await db.query('SELECT * FROM plans');
  res.render('index', { plans });
});

router.get('/dashboard', async (req, res) => {
  if(!req.session.user) return res.redirect('/auth/login');
  const orders = await db.query('SELECT o.*, p.name as plan_name FROM orders o JOIN plans p ON p.id = o.plan_id WHERE o.user_id = ?', [req.session.user.id]);
  res.render('dashboard',{ orders });
});

router.get('/buy/:planId', async (req, res) => {
  if(!req.session.user) return res.redirect('/auth/login');
  const plan = (await db.query('SELECT * FROM plans WHERE id = ?', [req.params.planId]))[0];
  if(!plan){ req.flash('error','Plan not found'); return res.redirect('/'); }
  res.render('buy',{ plan });
});

router.post('/buy/:planId', async (req, res) => {
  if(!req.session.user) return res.redirect('/auth/login');
  const plan = (await db.query('SELECT * FROM plans WHERE id = ?', [req.params.planId]))[0];
  if(!plan){ req.flash('error','Plan not found'); return res.redirect('/'); }
  await db.query('INSERT INTO orders (user_id,plan_id,status) VALUES (?,?,?)', [req.session.user.id, plan.id, 'pending']);
  req.flash('success','Order created. Proceed to payment (demo).');
  res.redirect('/dashboard');
});

module.exports = router;
