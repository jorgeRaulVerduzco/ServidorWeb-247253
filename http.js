import http from "node:http";

const port = 3002;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  if (req.url !== "/contacto") {
    res.statusCode = 200;
    res.end("<h1>Bienvenido a mi pagina de inicio</h1>");
  }else{
    res.statusCode = 404;
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
