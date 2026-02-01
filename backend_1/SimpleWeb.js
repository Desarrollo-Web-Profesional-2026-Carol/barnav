import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hola a todos\n");
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Ejecutando servidor en http://localhost:${PORT}/`);
});