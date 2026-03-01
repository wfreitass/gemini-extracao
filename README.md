# Lumi - Processador de Faturas de Energia ⚡

Este projeto é uma aplicação **NestJS** robusta projetada para automatizar o processamento de faturas de energia elétrica. Ela utiliza a inteligência artificial do **Google Gemini** para extrair dados estruturados de arquivos PDF e armazena-os em um banco de dados **SQLite** via **Prisma ORM**.

---

## 🚀 Funcionalidades

-   **Extração Inteligente**: Utiliza IA para identificar Nº do Cliente, Mês de Referência, Consumo (kWh) e Valores Financeiros.
-   **Dashboard Consolidado**: Endpoints para visualização de resultados de energia e financeiros.
-   **Listagem com Filtros**: Consulta de faturas processadas por cliente ou período.
-   **Processamento de Upload**: Sistema de upload seguro que aceita apenas PDFs e gera identificadores únicos.

---

## 🛠️ Stack Tecnológica

-   **Framework**: [NestJS](https://nestjs.com/) (v11)
-   **IA**: [Google Generative AI](https://ai.google.dev/) (Gemini 1.5 Flash)
-   **ORM**: [Prisma](https://www.prisma.io/)
-   **Banco de Dados**: SQLite
-   **Linguagem**: TypeScript
-   **Testes**: Jest

---

## 🏗️ Arquitetura e Boas Práticas

O projeto foi construído seguindo princípios de **Clean Code** e **SOLID**:

-   **Repository Pattern**: Camada de abstração de dados separada da lógica de negócio.
-   **DTOs (Data Transfer Objects)**: Validação rigorosa de entrada de dados usando `class-validator`.
-   **Injeção de Dependência**: Uso extensivo do motor de DI do NestJS para testabilidade.
-   **Observabilidade**: Implementação de `Logger` em pontos críticos do sistema.
-   **Tipagem Forte**: Interfaces dedicadas para resultados de extração e métricas.

---

## ⚙️ Configuração (Ambiente WSL/Linux)

### 1. Pré-requisitos
Certifique-se de ter o **Node.js** instalado no seu ambiente WSL.

### 2. Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto (use o `.env.copy` como base):

```env
PORT=3000
API_KEY_GEMINI=sua_chave_aqui
GEMINI_MODEL=gemini-1.5-flash
```

### 3. Instalação e Banco de Dados
Para lidar com dependências nativas (`better-sqlite3`) e o Prisma no WSL, execute:

```bash
# Instala com dependências de peer legadas (necessário para NestJS 11)
npm install --legacy-peer-deps

# Gera o cliente Prisma
npx prisma generate

# Executa as migrações e cria o banco dev.db
npx prisma migrate dev --name init
```

---

## 🏃 Como Rodar

```bash
# Modo de desenvolvimento (com hot-reload)
npm run start:dev

# Produção
npm run build
npm run start:prod
```

O servidor estará disponível em `http://localhost:3000`.

---

## 📍 Endpoints Principais

### Faturas (Processing)
-   `POST /processing/upload`: Faz o upload de um PDF e processa os dados.
-   `GET /processing`: Lista faturas com filtros opcionais (`num_cliente`, `mes_referencia`).

### Dashboard
-   `GET /dashboard/energy`: Retorna kWh consumidos vs compensados.
-   `GET /dashboard/financial`: Retorna valores totais sem GD vs economia GD.

---

## 🧪 Testes

A aplicação conta com uma suíte de testes unitários cobrindo serviços e controllers:

```bash
npm test
```

---

## 📝 Licença
Este projeto está sob a licença [MIT](LICENSE).
