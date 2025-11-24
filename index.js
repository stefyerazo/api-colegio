require('dotenv').config(); // 1ro siempre
console.log("ENV:", process.env.DB_HOST, process.env.DB_PORT, process.env.DB_USER, process.env.DB_NAME);

const express = require('express');
const app = express();

app.use(express.json());

app.use('/estudiante', require('./routes/estudiante'));
app.use('/curso', require('./routes/curso'));
app.use('/matricula', require('./routes/matricula'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Escuchando en el puerto ${PORT}`));
