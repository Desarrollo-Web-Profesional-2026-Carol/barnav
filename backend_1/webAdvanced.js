import { createServer } from "node:http";
import { readFile, appendFile } from "node:fs/promises";

const server = createServer(async (req, res) => {
  // Logger
  const logEntry = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  await appendFile('access.log', logEntry);
  
  // Rutas
  if (req.method === 'GET' && req.url === '/users') {
    try {
      const data = await readFile('usuarios.json', 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(data);
    } catch {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: "Archivo no encontrado" }));
    }
  } else if (req.method === 'POST') {
    res.writeHead(405, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: "Todavía no aceptamos datos, solo lectura" }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: "Ruta no encontrada" }));
  }
});

server.listen(3000, () => console.log("Servidor Pro en el puerto 3000"));