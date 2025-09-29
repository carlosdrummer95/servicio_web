// server.js
// Entrada principal: configura Express, Mongoose y rutas de autenticación.

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

// middleware para parsear JSON
app.use(express.json());

// rutas
app.use('/api/auth', authRoutes);

// conectar a MongoDB Atlas
const uri = process.env.MONGO_URI;
mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ Conectado a MongoDB Atlas');
  app.listen(PORT, () => console.log(`🚀 Servidor escuchando en puerto ${PORT}`));
})
.catch(err => {
  console.error('❌ Error conectando a MongoDB:', err.message);
});
