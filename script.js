/* ==========================================
   CALCULADORA DE EMISSÃO DE CO2 - SCRIPT
   ========================================== */

// ========== INFORMAÇÕES IMPORTANTES ==========
// Esta aplicação usa a API OpenRouteService para:
// 1. Geocoding: Converter nomes de cidades em coordenadas (latitude/longitude)
// 2. Roteamento: Calcular a distância real entre origem e destino
//
// API KEY: 5b3ce3597851c96deb2b4ef88bff0ca5
// Free tier: 40 requisições/minuto, até 2.500 requisições/dia
//
// Documentação: https://openrouteservice.org/dev/#/api-docs
// ==========================================

// ========== CONFIGURAÇÃO DA API ==========
const API_KEY = "5b3ce3597851c96deb2b4ef88bff0ca5"; // OpenRouteService API Key
const API_BASE_URL = "https://api.openrouteservice.org";

// ===============================
// FATORES REAIS DE EMISSÃO (kg CO2 por km)
// ===============================
const fatores = {
  bicycle: 0,
  car: 0.192,
  bus: 0.105,
  truck: 0.3
};

// ===============================
// SELEÇÃO DE TRANSPORTE
// ===============================
let transporteSelecionado = "bicycle";

document.querySelectorAll(".transport-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".transport-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    transporteSelecionado = card.dataset.transport;
  });
});

// ===============================
// BOTÃO CALCULAR
// ===============================
document.getElementById("calculate-btn").addEventListener("click", async () => {
  const origem = document.getElementById("origin").value;
  const destino = document.getElementById("destination").value;
  const manual = document.getElementById("manual-distance").checked;

  let distancia = 0;

  if (!origem || !destino) {
    alert("Preencha origem e destino");
    return;
  }

  try {
    // ===============================
    // DISTÂNCIA AUTOMÁTICA (API)
    // ===============================
    if (!manual) {
      const response = await fetch("http://localhost:3000/rota", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ origem, destino })
      });

      const data = await response.json();
      distancia = data.distancia;

      document.getElementById("distance").value = distancia.toFixed(2);
    } else {
      // ===============================
      // DISTÂNCIA MANUAL
      // ===============================
      distancia = parseFloat(document.getElementById("distance").value);

      if (!distancia || distancia <= 0) {
        alert("Digite uma distância válida");
        return;
      }
    }

    // ===============================
    // CÁLCULO DE CO2
    // ===============================
    const emissao = distancia * fatores[transporteSelecionado];

    // ===============================
    // ATUALIZA RESULTADOS
    // ===============================
    document.getElementById("result-route").innerText = `${origem} → ${destino}`;
    document.getElementById("result-distance").innerText = `${distancia.toFixed(2)} km`;

    const nomes = {
      bicycle: "Bicicleta",
      car: "Carro",
      bus: "Ônibus",
      truck: "Caminhão"
    };

    document.getElementById("result-transport").innerText = nomes[transporteSelecionado];
    document.getElementById("result-emissions").innerText = emissao.toFixed(2);

    // ===============================
    // MOSTRAR SEÇÕES
    // ===============================
    document.getElementById("result-section").style.display = "block";
    document.getElementById("comparison-section").style.display = "block";
    document.getElementById("tip-section").style.display = "block";
    document.getElementById("carbon-section").style.display = "block";

    // ===============================
    // COMPARAÇÃO DINÂMICA
    // ===============================
    const baseCarro = distancia * fatores.car;

    document.querySelectorAll(".comparison-item").forEach(item => {
      const tipo = item.dataset.transport;
      const valor = distancia * fatores[tipo];

      const porcentagem = baseCarro === 0 ? 0 : (valor / baseCarro) * 100;

      item.querySelector(".comparison-emission").innerText = `${valor.toFixed(2)} kg CO2`;
      item.querySelector(".comparison-percentage").innerText =
        tipo === "car" ? "100% (referência)" : `${porcentagem.toFixed(0)}% do carro`;

      item.querySelector(".comparison-bar-fill").style.width = `${porcentagem}%`;

      item.classList.remove("highlighted");
      if (tipo === transporteSelecionado) {
        item.classList.add("highlighted");
      }
    });

    // ===============================
    // CRÉDITOS DE CARBONO
    // ===============================
    const toneladas = emissao / 1000;
    const precoPorTon = 50; // R$ (média)
    const total = toneladas * precoPorTon;

    document.getElementById("credits-needed").innerText = toneladas.toFixed(3);
    document.getElementById("credits-total").innerText = `R$ ${total.toFixed(2)}`;

  } catch (error) {
    console.error(error);
    alert("Erro ao calcular rota");
  }
});

// ===============================
// CHECKBOX DISTÂNCIA MANUAL
// ===============================
document.getElementById("manual-distance").addEventListener("change", (e) => {
  const campo = document.getElementById("distance");
  campo.disabled = !e.target.checked;

  if (!e.target.checked) {
    campo.value = "";
  }
});