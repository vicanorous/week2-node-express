require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT;

app.use(express.json());
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  console.log(`
    Method: ${req.method}
    URL: ${req.url}
    Date - ${new Date()}`);
  next();
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/topic', (req, res) => {
  res.send('My Week 2 API');
});

app.post('/input', (req, res) => {
  const {name, email} = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Missing data' });
  res.status(201).json({message: `Hello ${name}`});
});

app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  res.send('user[id]profile');
  console.log(id);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});