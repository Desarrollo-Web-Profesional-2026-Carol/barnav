const { createServer } = require("http");
const { MongoClient } = require("mongodb");

// Configuración de conexión a MongoDB
const url = "mongodb://localhost:27017/";
const dbName = "test";
const client = new MongoClient(url);

// Variable para mantener la conexión
let db;

// Conectar a MongoDB
async function connectDB() {
  try {
    await client.connect();
    db = client.db(dbName);
    console.log(" Se ha conectado a la base de datos MongoDB!");
    
    // Crear colección si no existe
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);
    
    if (!collectionNames.includes('usuarios')) {
      await db.createCollection('usuarios');
      console.log(" Colección 'usuarios' creada");
    }
    
  } catch (err) {
    console.error(" Error de conexión a la base de datos:", err);
    process.exit(1);
  }
}

// Iniciar conexión
connectDB();

// Crear servidor HTTP
const server = createServer(async (req, res) => {
  // Configurar CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Manejar preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    const usuariosCollection = db.collection("usuarios");
    
    if (req.method === 'GET' && req.url === '/users') {
      // Obtener todos los usuarios
      const usersList = await usuariosCollection.find().toArray();
      
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        count: usersList.length,
        data: usersList
      }));
      
    } else if (req.method === 'POST' && req.url === '/users') {
      // Leer body de la petición
      let body = '';
      req.on('data', chunk => {
        body += chunk.toString();
      });
      
      req.on('end', async () => {
        try {
          const userData = JSON.parse(body);
          
          // Insertar nuevo usuario
          const result = await usuariosCollection.insertOne(userData);
          
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            message: 'Usuario creado exitosamente',
            id: result.insertedId,
            data: userData
          }));
          
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Datos JSON inválidos'
          }));
        }
      });
      
    } else {
      // Ruta no encontrada
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        error: 'Ruta no encontrada',
        availableRoutes: ['GET /users', 'POST /users']
      }));
    }
    
  } catch (error) {
    console.error('Error en el servidor:', error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: 'Error interno del servidor'
    }));
  }
});

// Iniciar el servidor
const host = 'localhost';
const port = 3000;
server.listen(port, host, () => {
  console.log(` Servidor escuchando en http://${host}:${port}`);
  console.log(' Endpoints disponibles:');
  console.log('   GET  http://localhost:3000/users');
  console.log('   POST http://localhost:3000/users');
});

// Manejar cierre elegante
process.on('SIGINT', async () => {
  console.log('\n Cerrando conexiones...');
  await client.close();
  console.log(' Conexión a MongoDB cerrada');
  process.exit(0);
});