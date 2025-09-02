# Dunamis Agro NestJS Backend

Backend NestJS para o sistema Dunamis Agro - Sistema de gerenciamento agrícola.

## 🚀 Tecnologias

- **NestJS** - Framework Node.js progressivo
- **TypeScript** - Linguagem tipada
- **Supabase** - Backend as a Service (Database + Auth)
- **JWT** - Autenticação via tokens
- **Passport** - Middleware de autenticação
- **Class Validator** - Validação de dados
- **Helmet** - Segurança HTTP

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env
```

## ⚙️ Configuração

Edite o arquivo `.env` com suas configurações:

```env
NODE_ENV=development
PORT=3001
JWT_SECRET=seu-jwt-secret-super-seguro
SUPABASE_URL=sua-url-do-supabase
SUPABASE_ANON_KEY=sua-chave-anonima-do-supabase
```

## 🏃‍♂️ Executando

```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run build
npm run start:prod

# Debug
npm run start:debug
```

## 📚 API Endpoints

### Autenticação
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Registro

### Usuários
- `GET /api/users` - Listar usuários
- `GET /api/users/profile` - Perfil do usuário logado
- `GET /api/users/:id` - Buscar usuário
- `PATCH /api/users/:id` - Atualizar usuário
- `DELETE /api/users/:id` - Deletar usuário

### Plantios
- `GET /api/plantings` - Listar plantios
- `POST /api/plantings` - Criar plantio
- `GET /api/plantings/:id` - Buscar plantio
- `PATCH /api/plantings/:id` - Atualizar plantio
- `DELETE /api/plantings/:id` - Deletar plantio

### Tipos de Vegetais
- `GET /api/vegetable-types` - Listar tipos
- `POST /api/vegetable-types` - Criar tipo
- `GET /api/vegetable-types/:id` - Buscar tipo
- `PATCH /api/vegetable-types/:id` - Atualizar tipo
- `DELETE /api/vegetable-types/:id` - Deletar tipo

### Canteiros
- `GET /api/beds` - Listar canteiros
- `POST /api/beds` - Criar canteiro
- `GET /api/beds/:id` - Buscar canteiro
- `PATCH /api/beds/:id` - Atualizar canteiro
- `DELETE /api/beds/:id` - Deletar canteiro

### Health Check
- `GET /api/health` - Status da API

## 🔒 Autenticação

Todas as rotas (exceto auth e health) requerem autenticação JWT. 

Inclua o token no header:
```
Authorization: Bearer seu-jwt-token
```

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes e2e
npm run test:e2e

# Coverage
npm run test:cov
```

## 📁 Estrutura do Projeto

```
src/
├── auth/           # Módulo de autenticação
├── users/          # Módulo de usuários
├── plantings/      # Módulo de plantios
├── vegetable-types/# Módulo de tipos de vegetais
├── beds/           # Módulo de canteiros
├── supabase/       # Serviço do Supabase
├── health/         # Health check
├── app.module.ts   # Módulo principal
└── main.ts         # Arquivo de entrada
```

## 🔄 Migração do Express

Este backend substitui o anterior em Express.js, mantendo a mesma funcionalidade com as vantagens do NestJS:

- ✅ Arquitetura modular
- ✅ Decorators e injeção de dependência
- ✅ Validação automática
- ✅ Documentação automática
- ✅ Melhor organização de código
- ✅ TypeScript nativo
