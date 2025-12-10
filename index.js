const express = require('express');
// Necesario para manejar las cabeceras CORS
const cors = require('cors'); 
const app = express();

// Puerto y host asignados por AlwaysData
const PORT = process.env.PORT || 3008;
const HOST = process.env.IP || '::';

// Importar rutas
const empleadoRoute = require('./routes/empleado'); 
const platoRoute = require('./routes/plato');
const tipoplatoRoute = require('./routes/tipoplato');
const localRoute = require('./routes/local');
const platos_paginacionRoute = require('./routes/platos_paginacion'); 
const locales_ordenarRoute = require('./routes/locales_ordenar'); 
const empleadosinsertRoute = require('./routes/empleadosinsert');
const empleadosdeleteRoute = require('./routes/empleadosdelete');
const empleadosupdateRoute = require('./routes/empleadosupdate');

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/empleado', empleadoRoute); 
app.use('/api/plato', platoRoute);
app.use('/api/tipoplato', tipoplatoRoute);
app.use('/api/local', localRoute);
app.use('/api/platos_paginacion', platos_paginacionRoute);
app.use('/api/locales_ordenar', locales_ordenarRoute);
app.use('/api/empleadosinsert', empleadosinsertRoute);
app.use('/api/empleadosdelete', empleadosdeleteRoute);
app.use('/api/empleadosupdate', empleadosupdateRoute);

// Levantar servidor
app.listen(PORT, HOST, () => {
    console.log(`Servidor Node.js corriendo en http://${HOST}:${PORT}`);
});
