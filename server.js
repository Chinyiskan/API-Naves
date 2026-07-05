const express = require("express");
const app = express();
 
// Esta línea permite que Express lea el "body" (el JSON) que llega en
// peticiones POST y PUT. Sin ella, req.body llegaría undefined.
// La vamos a explicar a fondo en la Misión 24 — por ahora solo hay que
// saber que sin esto, POST y PUT no funcionan.
app.use(express.json());
 
// Importamos el array de naves desde data/navesData.js
// Nota narrativa: esto es exactamente lo mismo que hicieron en su
// proyecto GoalAPI con "../data/registros"
const naves = require("./data/navesData");
 
// ═══════════════════════════════════════════
// C — CREATE
// ═══════════════════════════════════════════
// Un cliente manda POST /naves con un body como:
// { "nombre": "Vanguardia", "clase": "Crucero", "integridad": 100 }

app.post("/naves", (req, res) => {
  let nuevaNave = { id: naves.length + 1, ...req.body };
  naves.push(nuevaNave);
 
  // 201 = "Created" — le confirma al cliente que SÍ se creó algo nuevo
  res.status(201).json({ mensaje: "Nave registrada", nave: nuevaNave });
});
 
// ═══════════════════════════════════════════
// R — READ (todas)
// ═══════════════════════════════════════════
app.get("/naves", (req, res) => {
  res.json(naves);
});
 
// ═══════════════════════════════════════════
// R — READ (una sola, por id)
// ═══════════════════════════════════════════
app.get("/naves/:id", (req, res) => {
  let id = parseInt(req.params.id);
  let nave = naves.find(n => n.id === id);
 
  // Demo en vivo sugerida: pedir /naves/99 y mostrar el 404 en Rest Client
  if (!nave) {
    return res.status(404).json({ error: "Nave no encontrada" });
  }
 
  res.json(nave);
});
 
// ═══════════════════════════════════════════
// U — UPDATE
// ═══════════════════════════════════════════
app.put("/naves/:id", (req, res) => {
  let id = parseInt(req.params.id);
  let indice = naves.findIndex(n => n.id === id);
 
  if (indice === -1) {
    return res.status(404).json({ error: "Nave no encontrada" });
  }
 
  naves[indice] = { id: id, ...req.body };
  res.json({ mensaje: "Nave actualizada", nave: naves[indice] });
});
 
// ═══════════════════════════════════════════
// D — DELETE
// ═══════════════════════════════════════════
app.delete("/naves/:id", (req, res) => {
  let id = parseInt(req.params.id);
  let indice = naves.findIndex(n => n.id === id);
 
  if (indice === -1) {
    return res.status(404).json({ error: "Nave no encontrada" });
  }
 
  // splice() modifica el array ORIGINAL y devuelve un array con lo
  // que se eliminó — por eso el [0] al final, para tomar solo la nave
  let naveEliminada = naves.splice(indice, 1);
  res.json({ mensaje: "Nave eliminada", nave: naveEliminada[0] });
});
 
app.listen(3000, () => {
  console.log("API corriendo en http://localhost:3000");
});