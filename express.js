import express from "express";

const app = express();
const port = 3002;

app.use(express.json());
app.use(express.static("./public"));

app.get("/contacto", (req, res) => {
  res.send("<h1>HOLA DESDE EL GET DE MI SERVIDOR</h1>");
});

app.post("/algo", (req, res) => {
  res.send("<h1>HOLA DESDE EL POST DE MI SERVIDOR</h1>");
});

app.put("/algo", (req, res) => {
  console.log(req.body);
  res.send("<h1>HOLA DESDE EL PUT DE MI SERVIDOR</h1>");
});

app.delete("/algo", (req, res) => {
  res.send("<h1>HOLA DESDE EL DELETE DE MI SERVIDOR</h1>");
});
app.use((req, res) => {
  res.status(404).send("<h1>Recurso no encontrado </h1>");
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});