# CredWise — Gerenciador de Crédito e Financiamento

O **CredWise** é uma aplicação web demonstrativa para simulação e organização de operações de crédito e financiamento. O sistema permite calcular cenários de pagamento, comparar modalidades e acompanhar propostas em uma interface única.

## Proposta do projeto

O projeto tem como objetivo apresentar, de forma clara e acessível, estimativas de parcelas, juros e custo total de diferentes operações financeiras. Também oferece recursos para registrar e acompanhar propostas simuladas, visualizar indicadores e comparar alternativas.

O CredWise é um projeto educacional e demonstrativo. Os resultados são estimativas calculadas a partir dos dados informados e não representam oferta, aprovação ou contratação real de crédito.

## Funcionalidades

- Simulação de crédito pessoal, financiamento veicular e financiamento imobiliário.
- Cálculos pelos sistemas de amortização **Price** e **SAC**.
- Exibição de parcelas, total pago, juros e tabela de amortização.
- Comparação de modalidades e cenários de financiamento.
- Cadastro, consulta, edição, atualização de status e exclusão de propostas.
- Visão geral com indicadores e gráficos.
- Validação dos dados de entrada e formatação de valores.
- Armazenamento local no navegador e persistência complementar em arquivo JSON pelo backend.
- Continuidade das operações de propostas no modo local quando a API não estiver disponível, com sincronização de propostas pendentes quando a conexão for restabelecida.

## Tecnologias utilizadas

### Frontend
- React 19
- React DOM
- React Router
- Vite
- JavaScript (ES Modules)
- CSS
- Vitest

### Backend
- Node.js
- Express
- CORS
- Nodemon

### Armazenamento
- LocalStorage do navegador
- Arquivo JSON (`backend/data/propostas.json`)

O projeto não utiliza banco de dados relacional ou NoSQL. O arquivo JSON é utilizado pelo servidor para persistir as propostas localmente.

## Estrutura do projeto

```text
CredWise/
├── backend/
│   ├── calculos/          # Cálculos de amortização utilizados pela API
│   ├── controllers/       # Tratamento das requisições
│   ├── data/              # Arquivo JSON com as propostas
│   ├── routes/             # Rotas HTTP
│   ├── services/           # Regras de negócio e persistência
│   ├── server.js           # Inicialização do Express
│   └── package.json
├── frontend/
│   ├── public/             # Logo e favicon
│   ├── src/
│   │   ├── api/            # Comunicação com API e LocalStorage
│   │   ├── calculos/       # Fórmulas e indicadores financeiros
│   │   ├── components/     # Componentes reutilizáveis da interface
│   │   ├── config/         # Modalidades, limites e status
│   │   ├── hooks/          # Hooks de simulação e propostas
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── services/       # Serviços e regras de aplicação
│   │   ├── styles/         # Estilos globais
│   │   ├── tests/          # Testes automatizados
│   │   └── utils/          # Formatação, datas e validações
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Como executar no computador

### Pré-requisitos

Instale:
- [Node.js](https://nodejs.org/) (versão 20.19+ ou 22.12+ recomendada, compatível com Vite 7).
- npm, instalado junto com o Node.js.

### 1. Baixar o projeto

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/Danilog07j/CredWise-Gerenciador-de-Credito-e-Financiamento.git
cd CredWise-Gerenciador-de-Credito-e-Financiamento
```

### 2. Instalar as dependências do backend

```bash
cd backend
npm install
```

### 3. Iniciar o backend

Ainda na pasta `backend`, execute:

```bash
npm run dev
```

O servidor Express será iniciado em:

```text
http://localhost:3000
```

A rota `http://localhost:3000/api/saude` pode ser acessada para verificar se o servidor está ativo.

Mantenha esse terminal aberto.

### 4. Instalar as dependências do frontend

Abra outro terminal na pasta raiz do projeto e execute:

```bash
cd frontend
npm install
```

### 5. Iniciar o frontend

Na pasta `frontend`, execute:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local da aplicação, normalmente:

```text
http://localhost:5173
```

Abra esse endereço no navegador. Para utilizar todas as funções integradas, mantenha os servidores do frontend e do backend em execução simultaneamente.

### Configuração opcional da API

O frontend utiliza por padrão `http://localhost:3000/api` como endereço da API. Para alterar esse endereço, crie um arquivo `.env` dentro de `frontend/`, utilizando `frontend/.env.example` como referência:

```env
VITE_API_URL=http://localhost:3000/api
```

Após alterar variáveis `VITE_*`, reinicie o servidor do frontend.

## Testes

Na pasta `frontend`, execute:

```bash
npm test
```

Para executar os testes uma única vez, sem modo de observação:

```bash
npm test -- --run
```

Na pasta `backend`, execute os testes automatizados com:

```bash
npm test
```

## Observações sobre o armazenamento

As propostas são mantidas no LocalStorage do navegador e, quando o backend está disponível, também são persistidas no arquivo `backend/data/propostas.json`. O frontend utiliza a API para operações online e mantém uma cópia local para permitir a consulta e a continuidade de operações básicas quando o servidor estiver indisponível.

Os dados armazenados no navegador pertencem ao perfil e ao navegador utilizados. Limpar os dados do site no navegador remove essa cópia local. O arquivo JSON do backend permanece no computador em que o servidor está sendo executado.

## Identidade visual

A interface utiliza uma paleta baseada em verde e azul-petróleo, com tipografia Plus Jakarta Sans e Inter. O layout foi desenvolvido para apresentar os dados financeiros, simulações, tabelas e indicadores de maneira organizada em telas de diferentes tamanhos.
