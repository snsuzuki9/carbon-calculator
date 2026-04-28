import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.ORS_API_KEY;

console.log("API KEY:", process.env.ORS_API_KEY);
// 🔎 Buscar coordenadas
async function buscarCoordenadas(cidade) {
  const url = `https://api.openrouteservice.org/geocode/search?api_key=${API_KEY}&text=${cidade}`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.features.length) {
    throw new Error("Local não encontrado");
  }

  return data.features[0].geometry.coordinates;
}

// 📍 Calcular rota
app.post("/rota", async (req, res) => {
  try {
    const { origem, destino } = req.body;

    console.log("Origem:", origem);
    console.log("Destino:", destino);

    const coordOrigem = await buscarCoordenadas(origem);
    const coordDestino = await buscarCoordenadas(destino);

    console.log("Coords Origem:", coordOrigem);
    console.log("Coords Destino:", coordDestino);

    const response = await fetch("https://api.openrouteservice.org/v2/directions/driving-car", {
      method: "POST",
      headers: {
        "Authorization": API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        coordinates: [coordOrigem, coordDestino]
      })
    });

    const data = await response.json();

    console.log("Resposta da API:", data); // 👈 ESSENCIAL

    const metros = data.routes[0].summary.distance;

    res.json({ distancia: metros / 1000 });

  } catch (error) {
    console.error("ERRO REAL:", error);
    res.status(500).json({ erro: "Erro ao calcular rota" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});