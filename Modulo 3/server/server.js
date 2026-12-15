const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

const recetas = [
  { id: 1, nombre: 'Arroz con verduras', categoria: 'Comida', tiempo: '25 min', descripcion: 'Una opción sencilla, colorida y fácil de preparar.', ingredientes: ['Arroz', 'Zanahoria', 'Calabacita', 'Agua', 'Sal'] },
  { id: 2, nombre: 'Ensalada de atún', categoria: 'Ligera', tiempo: '10 min', descripcion: 'Ensalada fresca con atún y vegetales.', ingredientes: ['Atún', 'Lechuga', 'Jitomate', 'Pepino', 'Limón'] },
  { id: 3, nombre: 'Hotcakes de avena', categoria: 'Desayuno', tiempo: '15 min', descripcion: 'Hotcakes caseros ideales para el desayuno.', ingredientes: ['Avena', 'Huevo', 'Plátano', 'Canela'] },
  { id: 4, nombre: 'Pasta cremosa', categoria: 'Comida', tiempo: '20 min', descripcion: 'Pasta rápida con una salsa cremosa.', ingredientes: ['Pasta', 'Leche', 'Queso', 'Ajo'] },
  { id: 5, nombre: 'Tostadas de aguacate', categoria: 'Desayuno', tiempo: '12 min', descripcion: 'Tostadas crujientes con aguacate y limón.', ingredientes: ['Pan', 'Aguacate', 'Limón'] },
  { id: 6, nombre: 'Bowl de pollo', categoria: 'Comida', tiempo: '30 min', descripcion: 'Un bowl completo con pollo, arroz y verduras.', ingredientes: ['Pollo', 'Arroz', 'Zanahoria', 'Brócoli'] },
  { id: 7, nombre: 'Yogur con fruta', categoria: 'Ligera', tiempo: '5 min', descripcion: 'Una opción fresca para cualquier momento.', ingredientes: ['Yogur', 'Fresas', 'Plátano', 'Granola'] },
  { id: 8, nombre: 'Quesadillas de champiñón', categoria: 'Cena', tiempo: '18 min', descripcion: 'Quesadillas calientes rellenas de champiñones.', ingredientes: ['Tortillas', 'Champiñones', 'Queso'] }
];

// GET /api/recetas?q=atun&categoria=Ligera
app.get('/api/recetas', (req, res) => {
  const q = String(req.query.q || '').trim().toLocaleLowerCase('es');
  const categoria = String(req.query.categoria || '').trim().toLocaleLowerCase('es');
  const resultado = recetas.filter(r => {
    const coincideTexto = !q || [r.nombre, r.categoria, r.descripcion, ...r.ingredientes].join(' ').toLocaleLowerCase('es').includes(q);
    const coincideCategoria = !categoria || r.categoria.toLocaleLowerCase('es') === categoria;
    return coincideTexto && coincideCategoria;
  });
  res.json(resultado);
});
app.get('/health', (_req, res) => res.json({ ok: true, servicio: 'Recetario Connect API' }));
app.listen(PORT, '0.0.0.0', () => console.log(`API disponible en http://localhost:${PORT}`));
