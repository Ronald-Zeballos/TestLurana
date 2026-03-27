const express = require('express');
const app = express();

app.use(express.json());

const productos = [
  {
    id_producto: 1,
    codigo_producto: 'PRD-001',
    nombre_producto: 'Oxigeno Medicinal 10m3',
    descripcion: 'Cilindro de oxigeno medicinal de 10 metros cubicos',
    unidad_medida: 'Unidad',
    stock_actual: 3,
    stock_minimo: 10,
    costo_referencial: 450.00,
    nombre_area: 'Almacen',
    id_encargado: 1,
    encargado_nombre: 'Carlos Mendoza',
    encargado_chat_id: '111111111',
    encargado_email: 'carlos@empresa.com',
    id_jefe: 2,
    jefe_nombre: 'Ana Rodriguez',
    jefe_chat_id: '222222222',
    jefe_email: 'ana@empresa.com'
  },
  {
    id_producto: 3,
    codigo_producto: 'PRD-003',
    nombre_producto: 'CO2 Industrial 6m3',
    descripcion: 'Cilindro de dioxido de carbono industrial',
    unidad_medida: 'Unidad',
    stock_actual: 5,
    stock_minimo: 8,
    costo_referencial: 320.00,
    nombre_area: 'Almacen',
    id_encargado: 3,
    encargado_nombre: 'Luis Fernandez',
    encargado_chat_id: '333333333',
    encargado_email: 'luis@empresa.com',
    id_jefe: 4,
    jefe_nombre: 'Maria Gutierrez',
    jefe_chat_id: '444444444',
    jefe_email: 'maria@empresa.com'
  }
];

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'API de stock funcionando' });
});

app.get('/api/producto-bajo-stock', (req, res) => {
  const producto = productos.find(p => p.stock_actual < p.stock_minimo);

  if (!producto) {
    return res.status(404).json({
      ok: false,
      message: 'No hay productos con bajo stock'
    });
  }

  res.json({
    ok: true,
    data: producto
  });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API corriendo en puerto ${PORT}`);
});