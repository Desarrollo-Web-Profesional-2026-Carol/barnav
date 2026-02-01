import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";

const server = createServer((req, res) => {
  if (req.url === '/') {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Bienvenido al servidor\n");
  } else if (req.url === '/users') {
    if (existsSync('usuarios.json')) {
      const usersData = readFileSync('usuarios.json');
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(usersData);
    } else {
      res.statusCode = 404;
      res.end("Archivo no encontrado\n");
    }
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("Ruta no encontrada\n");
  }
});

server.listen(3000, () => console.log("Servidor en puerto 3000"));