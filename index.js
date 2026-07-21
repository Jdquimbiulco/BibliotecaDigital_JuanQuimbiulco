const express = require('express');
const { calculateFine, isValidBookCode } = require('./book');

const app = express();
const PORT = process.env.PORT || 3000;

const studentProfile = {
  mensaje: 'Biblioteca Digital ESPE',
  estudiante: 'Juan QUimbiulco',
  nrc: '30730',
  correo: 'juan.quimbiulco@espe.edu.ec',
};

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json(studentProfile);
});

app.get('/book/:code', (req, res) => {
  const { code } = req.params;

  if (!isValidBookCode(code)) {
    return res.status(400).json({ error: 'Código de libro inválido ingresar un codigo valido' });
  }

  return res.status(200).json({
    code,
    title: `Libro ${code}`,
    available: true,
  });
});

app.get('/fine', (req, res) => {
  const daysLate = Number(req.query.daysLate);

  if (!Number.isFinite(daysLate) || daysLate < 0) {
    return res.status(400).json({ error: 'daysLate debe ser un número mayor o igual a 0' });
  }

  return res.status(200).json({
    daysLate,
    fine: calculateFine(daysLate),
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en: http://localhost:${PORT}`);
  });
}

module.exports = app;