const express = require('express');
const router = express.Router();
const db = require('../db');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

router.get('/download/:orderId', async (req,res)=>{
  const rows = await db.query('SELECT o.*, p.name as plan_name, p.price FROM orders o JOIN plans p ON p.id=o.plan_id WHERE o.id = ?', [req.params.orderId]);
  const order = rows[0];
  if(!order) return res.status(404).send('Order not found');
  // create pdf
  if(!fs.existsSync(path.join(__dirname,'..','data'))) fs.mkdirSync(path.join(__dirname,'..','data'));
  const doc = new PDFDocument();
  const filename = `invoice_order_${order.id}.pdf`;
  const filepath = path.join(__dirname,'..','data',filename);
  doc.pipe(fs.createWriteStream(filepath));
  doc.fontSize(20).text('Invoice', {align:'center'});
  doc.moveDown();
  doc.text('Order ID: ' + order.id);
  doc.text('Plan: ' + order.plan_name);
  doc.text('Amount: ₹' + order.price);
  doc.end();
  // save invoice record
  await db.query('INSERT INTO invoices (order_id, amount, file_path) VALUES (?,?,?)', [order.id, order.price, filepath]);
  res.download(filepath);
});

module.exports = router;
