# 🌿 Calculadora de Emissão de CO2

Uma aplicação web completa para calcular a emissão de dióxido de carbono em viagens, comparar diferentes meios de transporte e calcular créditos de carbono necessários para compensação.

## ✨ Características

- **Cálculo Automático de Distância**: Integração com API OpenRouteService para calcular distância real entre origem e destino
- **Múltiplos Meios de Transporte**: Bicicleta, Carro, Ônibus e Caminhão
- **Comparação Visual**: Compare emissões entre diferentes transportes
- **Créditos de Carbono**: Calcule automaticamente o custo de compensação
- **Design Moderno**: Interface limpa e profissional (estilo SaaS)
- **Responsividade**: Funciona perfeitamente em desktop, tablet e mobile
- **Sem Dependências**: JavaScript puro, sem bibliotecas externas

## 📁 Estrutura do Projeto

```
Carbon-calculator/
├── index.html         # Aplicação principal
├── styles.css         # Estilos profissionais
├── script.js          # Lógica e integração com API
├── README.md          # Documentação (este arquivo)
├── EXEMPLOS.html      # Exemplos de uso detalhados
└── .gitignore         # Arquivos a ignorar no git
```

**Arquivo de Exemplos**: Abra `EXEMPLOS.html` no navegador para ver casos de uso práticos e tutoriais passo a passo.

## 🔄 Como Funciona a API

A aplicação usa a **API OpenRouteService** em dois cenários:

### ✅ Modo Automático (Padrão)
- O sistema **busca as coordenadas** das cidades (Geocoding)
- **Calcula a distância real** entre elas (usando a rota de carro como referência)
- Usa essa distância para calcular emissões

### ✅ Modo Manual
- Você **digita a distância manualmente**
- O sistema **não faz chamadas à API**
- Mais rápido e não usa requisições da quota gratuita

## 🚀 Como Usar

### Modo Automático (Padrão)
1. Digite a **origem** (ex: "São Paulo")
2. Digite o **destino** (ex: "Rio de Janeiro")
3. **Desmarque** o checkbox "Inserir distância manualmente" (ou deixe desmarcado)
4. Selecione o meio de transporte
5. Clique em "Calcular Emissão"
6. O sistema calculará a distância automaticamente e mostrará os resultados

### Modo Manual
1. Digite a **origem** e **destino**
2. **Marque** o checkbox "Inserir distância manualmente"
3. Digite a distância em km
4. Selecione o meio de transporte
5. Clique em "Calcular Emissão"

## 📊 Fatores de Emissão (kg CO2/km)

| Transporte | Emissão |
|-----------|---------|
| 🚴 Bicicleta | 0 kg |
| 🚌 Ônibus | 0.105 kg |
| 🚗 Carro | 0.192 kg |
| 🚚 Caminhão | 0.768 kg |

## 🔧 Configuração da API

### OpenRouteService

A aplicação usa a **API OpenRouteService** para:
- **Geocoding**: Converter cidades em coordenadas
- **Roteamento**: Calcular distância real entre pontos

**API Key**: `5b3ce3597851c96deb2b4ef88bff0ca5`

**Limites de Free Tier**:
- 40 requisições/minuto
- 2.500 requisições/dia

### Mudar a API Key

Para usar sua própria API key:

1. Acesse [openrouteservice.org](https://openrouteservice.org/)
2. Crie uma conta gratuita
3. Obtenha sua API key
4. Edite `script.js` e atualize a constante:

```javascript
const API_KEY = "SUA_API_KEY_AQUI";
```

## 🧪 Debug e Testes

No console do navegador (F12), você pode acessar:

```javascript
// Ver estado da aplicação
window.carbonCalculator.state

// Calcular distância entre cidades
window.carbonCalculator.calculateDistance("São Paulo", "Rio de Janeiro")

// Obter coordenadas de uma cidade
window.carbonCalculator.getCoordinates("Brasília")

// Calcular emissão manualmente
window.carbonCalculator.calculate(100, 'car')

// Formatar valores
window.carbonCalculator.formatCurrency(150.50)
window.carbonCalculator.formatNumber(1234.567)

// Ver último cálculo realizado
window.carbonCalculator.getLastCalculation()

// Informações da API
window.carbonCalculator.apiKey
window.carbonCalculator.apiBaseUrl
```

## 💰 Cálculo de Créditos de Carbono

- **1 Crédito de Carbono** = 1 tonelada de CO2
- **Preço Médio** = R$ 100 por tonelada

Exemplo:
- Emissão: 192 kg CO2
- Créditos: 0,192 toneladas
- Custo: R$ 19,20

## ✅ Validações

A aplicação valida:
- ✅ Origem não pode estar vazia
- ✅ Destino não pode estar vazio
- ✅ Distância deve ser > 0 km
- ✅ Distância não pode ser > 50.000 km
- ✅ Transporte deve estar selecionado

## ⚠️ Erros Comuns

### "Local não encontrado"
- Verifique o nome da cidade (acentuação, espaços)
- Tente com um nome mais completo (ex: "São Paulo, Brasil")

### "Nenhuma rota encontrada"
- As cidades podem não ter rota disponível
- Tente o modo manual

### API retorna erro 401
- API Key pode estar inválida
- Verifique se tem requisições disponíveis no seu plano

## 🎨 Customização

### Cores
Edite `styles.css` para mudar as cores principais:

```css
:root {
    --color-primary: #2d7a3e;      /* Verde principal */
    --color-primary-dark: #1b4d1e;  /* Verde escuro */
    --color-primary-light: #4a9d5a; /* Verde claro */
}
```

### Preço de Créditos
Edite `script.js`:

```javascript
const CARBON_PRICE_PER_TONNE = 100; // R$ por tonelada
```

### Fatores de Emissão
Edite `script.js`:

```javascript
const EMISSION_FACTORS = {
    bicycle: 0,
    car: 0.192,    // Altere este valor
    bus: 0.105,
    truck: 0.768
};
```

## 📱 Responsividade

- **Desktop**: Layout full com 4 colunas
- **Tablet (≤768px)**: Layout com 2 colunas
- **Mobile (≤480px)**: Layout com 1 coluna

## 🔐 Segurança

- API Key é visível no código (públicas/free tier)
- Para produção, use um backend para proteger a chave
- Implemente rate limiting no servidor

## 📈 Melhorias Futuras

- [ ] Salvar histórico de cálculos (localStorage)
- [ ] Gráficos de emissão por transporte
- [ ] Modo escuro
- [ ] Relatório PDF para download
- [ ] Integração com login de usuário
- [ ] Histórico cloud com sincronização
- [ ] Notificações em tempo real
- [ ] Suporte a mais idiomas

## 📄 Licença

Este projeto é de código aberto e pode ser usado livremente.

## 👨‍💻 Desenvolvimento

Desenvolvido com:
- HTML5 semântico
- CSS3 (CSS Variables, Grid, Flexbox)
- JavaScript ES6+ (Async/Await, Fetch API)
- API OpenRouteService

## 📞 Suporte

Para problemas ou dúvidas:
1. Verifique o console do navegador (F12)
2. Veja se há logs úteis
3. Use `window.carbonCalculator` para debug
4. Verifique a documentação da API OpenRouteService

---

**Desenvolvido com ❤️ para um planeta mais sustentável** 🌍
