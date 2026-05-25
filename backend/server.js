require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());



mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log('MongoDB connecté');
})
.catch((err) => {
  console.log(err);
});



app.get('/api/test', (req, res) => {
  res.json({
    message: 'API fonctionne correctement'
  });
});



app.get('/api/dbtest', (req, res) => {

  const state = mongoose.connection.readyState;

  if(state === 1) {
    res.json({
      message: 'MongoDB connecté'
    });
  } else {
    res.json({
      message: 'MongoDB non connecté'
    });
  }

});



app.use(
  express.static(
    path.join(__dirname, '../frontend/build')
  )
);



app.get(/.*/, (req, res) => {
  res.sendFile(
    path.join(__dirname, '../frontend/build/index.html')
  );
});



const PORT = process.env.PORT || 5000;



app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});