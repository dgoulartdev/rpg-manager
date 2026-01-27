# 🎲 RPG Manager

Sistema completo de gerenciamento de RPG (Role-Playing Game) desenvolvido com NestJS, Prisma, PostgreSQL no backend e Vue 3 + TypeScript + Vite no frontend.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Arquitetura do Projeto](#arquitetura-do-projeto)
- [Modelo de Dados](#modelo-de-dados)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Configuração](#instalação-e-configuração)
- [Como Executar](#como-executar)
- [API Endpoints](#api-endpoints)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Sobre o Projeto

O **RPG Manager** é uma aplicação fullstack para gerenciar campanhas de RPG, personagens, itens, magias e muito mais. O sistema permite:

- ✅ Criar e gerenciar personagens com atributos completos (força, destreza, constituição, etc.)
- ✅ Organizar campanhas com múltiplos jogadores
- ✅ Sistema de classes e raças reutilizáveis
- ✅ Inventário de itens por personagem
- ✅ Grimório de magias com sistema de preparação
- ✅ Relacionamentos complexos entre usuários, campanhas e personagens

---

## 🚀 Tecnologias Utilizadas

### Backend
- **NestJS 11** - Framework Node.js progressivo
- **Prisma 7** - ORM moderno com type-safety
- **PostgreSQL 13** - Banco de dados relacional
- **TypeScript 5.7** - Superset tipado do JavaScript
- **Docker** - Containerização do banco de dados

### Frontend
- **Vue 3** - Framework JavaScript progressivo
- **Vite 7** - Build tool ultra-rápido
- **TypeScript** - Type-safety no frontend
- **Tailwind CSS 3** - Framework CSS utility-first

---

## 🏗️ Arquitetura do Projeto

```
rpg-manager/
├── server/              # Backend NestJS
│   ├── prisma/         # Schema e migrations do Prisma
│   └── src/
│       ├── characters/ # Módulo de personagens (CRUD completo)
│       ├── prisma/     # Serviço global do Prisma
│       └── main.ts     # Entry point da aplicação
│
├── client/             # Frontend Vue 3
│   └── src/
│       ├── components/ # Componentes Vue
│       └── App.vue     # Componente raiz
│
└── docker-compose.yml  # Configuração do PostgreSQL
```

---

## 📊 Modelo de Dados

### Entidades Principais

#### User (Usuário)
- Representa jogadores e mestres
- Pode criar múltiplos personagens
- Pode mestrar múltiplas campanhas

#### Campaign (Campanha)
- Gerenciada por um Dungeon Master (User)
- Contém múltiplos personagens
- Sistema de código de convite para facilitar entrada de jogadores

#### Character (Personagem)
- Pertence a um jogador (User)
- Pode participar de uma campanha
- Possui classe, raça e 6 atributos principais
- Sistema de inventário e grimório

#### Class & Race (Classe & Raça)
- Tabelas de definição reutilizáveis
- Evitam duplicação de dados

#### Item & Spell (Item & Magia)
- Catálogos globais de itens e magias
- Relacionamento N:N com personagens através de tabelas pivô

#### CharacterItem & CharacterSpell
- Tabelas pivô que conectam personagens a itens/magias
- Armazenam dados específicos (quantidade, equipado, preparado)

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (v18 ou superior) - [Download](https://nodejs.org/)
- **npm** (geralmente vem com Node.js)
- **Docker** e **Docker Compose** - [Download](https://www.docker.com/products/docker-desktop)
- **Git** - [Download](https://git-scm.com/)

Para verificar se estão instalados:

```bash
node --version
npm --version
docker --version
docker-compose --version
```

---

## ⚙️ Instalação e Configuração

### 1. Clone o Repositório

```bash
git clone <url-do-repositorio>
cd rpg-manager
```

### 2. Configurar o Backend

#### 2.1. Instalar Dependências

```bash
cd server
npm install
```

#### 2.2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na pasta `server/` baseado no `.env.example`:

```bash
cd server
cp .env.example .env
```

Ou crie manualmente com o seguinte conteúdo:

```env
DATABASE_URL="postgresql://admin:adminpassword@localhost:5432/rpg_db?schema=public"
```

**⚠️ IMPORTANTE - SEGURANÇA:**
- O arquivo `.env` **NÃO deve ser commitado** no Git (já está no `.gitignore`)
- Use o arquivo `.env.example` como template (este sim pode ser commitado)
- As credenciais acima são apenas para desenvolvimento local
- Em produção, use variáveis de ambiente seguras e senhas fortes
- Nunca exponha credenciais reais em repositórios públicos

**Nota:** Essas credenciais correspondem ao `docker-compose.yml`. Se alterar uma, altere a outra também.

#### 2.3. Iniciar o Banco de Dados

Na raiz do projeto:

```bash
docker-compose up -d
```

Isso iniciará um container PostgreSQL na porta 5432.

Para verificar se está rodando:

```bash
docker ps
```

Você deve ver o container `rpg_postgres` com status `Up`.

#### 2.4. Executar Migrations do Prisma

```bash
cd server
npx prisma migrate dev
```

Isso criará todas as tabelas no banco de dados.

#### 2.5. (Opcional) Visualizar o Banco com Prisma Studio

```bash
npx prisma studio
```

Abrirá uma interface web em `http://localhost:5555` para visualizar e editar dados.

### 3. Configurar o Frontend

```bash
cd client
npm install
```

---

## 🎮 Como Executar

### Executar o Backend

```bash
cd server
npm run start:dev
```

O servidor estará disponível em: **http://localhost:3000**

### Executar o Frontend

Em outro terminal:

```bash
cd client
npm run dev
```

O frontend estará disponível em: **http://localhost:5173**

### Executar Tudo com Docker

Se preferir, você pode usar apenas o Docker para o banco:

```bash
# Na raiz do projeto
docker-compose up -d

# Terminal 1 - Backend
cd server
npm run start:dev

# Terminal 2 - Frontend
cd client
npm run dev
```

---

## 🔌 API Endpoints

### Characters (Personagens)

Base URL: `http://localhost:3000/characters`

**⚠️ Pré-requisito:** Antes de criar personagens, você precisa ter:
1. Um usuário criado na tabela `User`
2. Uma classe criada na tabela `Class`
3. Uma raça criada na tabela `Race`
4. (Opcional) Uma campanha criada na tabela `Campaign`

Você pode criar esses dados usando o Prisma Studio (`npx prisma studio`) ou criando endpoints para essas entidades.

#### Criar Personagem
```http
POST /characters
Content-Type: application/json

{
  "name": "Gandalf",
  "playerId": "uuid-do-usuario",
  "classId": "uuid-da-classe",
  "raceId": "uuid-da-raca",
  "level": 5,
  "story": "Um poderoso mago que viaja pelas terras médias...",
  "strength": 10,
  "dexterity": 12,
  "constitution": 14,
  "intelligence": 18,
  "wisdom": 16,
  "charisma": 15,
  "campaignId": "uuid-da-campanha"
}
```

**Campos obrigatórios:**
- `name` - Nome do personagem
- `playerId` - UUID do usuário que criou o personagem
- `classId` - UUID da classe (deve existir na tabela Class)
- `raceId` - UUID da raça (deve existir na tabela Race)

**Campos opcionais:**
- `level` - Nível do personagem (padrão: 1)
- `story` - História/background do personagem
- `strength`, `dexterity`, `constitution`, `intelligence`, `wisdom`, `charisma` - Atributos (padrão: 10)
- `campaignId` - UUID da campanha (se o personagem pertencer a uma)

#### Listar Todos os Personagens
```http
GET /characters
```

#### Buscar Personagem por ID
```http
GET /characters/:id
```

#### Atualizar Personagem
```http
PATCH /characters/:id
Content-Type: application/json

{
  "level": 6,
  "strength": 12,
  "story": "Após derrotar o dragão, Gandalf se tornou ainda mais poderoso..."
}
```

**Nota:** Você pode atualizar qualquer campo do personagem. Todos os campos são opcionais no PATCH.

#### Deletar Personagem
```http
DELETE /characters/:id
```

### Health Check

```http
GET /
```

Retorna: `"Hello World!"`

---

## 📁 Estrutura de Pastas

### Backend (server/)

```
server/
├── prisma/
│   ├── migrations/           # Histórico de migrations
│   ├── schema.prisma         # Definição do modelo de dados
│   └── prisma.config.ts      # Configuração do Prisma 7
│
├── src/
│   ├── characters/
│   │   ├── dto/              # Data Transfer Objects
│   │   │   ├── create-character.dto.ts
│   │   │   └── update-character.dto.ts
│   │   ├── entities/         # Entidades TypeScript
│   │   ├── characters.controller.ts  # Rotas HTTP
│   │   ├── characters.service.ts     # Lógica de negócio
│   │   └── characters.module.ts      # Módulo NestJS
│   │
│   ├── prisma/
│   │   ├── prisma.service.ts # Serviço global do Prisma
│   │   └── prisma.module.ts  # Módulo global do Prisma
│   │
│   ├── app.module.ts         # Módulo raiz
│   ├── app.controller.ts     # Controller raiz
│   ├── app.service.ts        # Service raiz
│   └── main.ts               # Entry point
│
├── .env                      # Variáveis de ambiente
├── package.json              # Dependências do projeto
└── tsconfig.json             # Configuração TypeScript
```

### Frontend (client/)

```
client/
├── src/
│   ├── assets/               # Imagens e recursos estáticos
│   ├── components/           # Componentes Vue reutilizáveis
│   ├── App.vue               # Componente raiz
│   ├── main.ts               # Entry point
│   └── style.css             # Estilos globais
│
├── public/                   # Arquivos públicos
├── index.html                # HTML base
├── vite.config.ts            # Configuração do Vite
├── tailwind.config.js        # Configuração do Tailwind
└── package.json              # Dependências do projeto
```

---

## 🔧 Troubleshooting

### Erro: "PrismaClient needs to be constructed with a non-empty, valid PrismaClientOptions"

**Solução:** Este erro ocorre no Prisma 7. Certifique-se de que o `PrismaService` está configurado corretamente:

```typescript
// server/src/prisma/prisma.service.ts
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

constructor() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  super({ adapter });
}
```

### Erro: "Cannot connect to database"

**Verificações:**
1. Docker está rodando? `docker ps`
2. Container PostgreSQL está ativo? `docker ps | grep rpg_postgres`
3. Porta 5432 está livre? `netstat -an | findstr 5432` (Windows)
4. Variável `DATABASE_URL` está correta no `.env`?

**Reiniciar o banco:**
```bash
docker-compose down
docker-compose up -d
```

### Erro: "Port 3000 already in use"

Outro processo está usando a porta 3000. Opções:

1. Matar o processo:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

2. Ou mudar a porta no `server/src/main.ts`:
```typescript
await app.listen(process.env.PORT ?? 3001);
```

### Erro ao executar migrations

```bash
# Resetar o banco (CUIDADO: apaga todos os dados)
cd server
npx prisma migrate reset

# Ou criar uma nova migration
npx prisma migrate dev --name nome_da_migration
```

### Frontend não conecta com Backend

Verifique se:
1. Backend está rodando em `http://localhost:3000`
2. Não há erro de CORS (adicione configuração no `main.ts` se necessário):

```typescript
// server/src/main.ts
app.enableCors({
  origin: 'http://localhost:5173',
  credentials: true,
});
```

---

## 📝 Scripts Disponíveis

### Backend (server/)

```bash
npm run start          # Inicia em modo produção
npm run start:dev      # Inicia em modo desenvolvimento (watch)
npm run start:debug    # Inicia em modo debug
npm run build          # Compila o projeto
npm run lint           # Executa o linter
npm run format         # Formata o código com Prettier
npm run test           # Executa testes unitários
npm run test:e2e       # Executa testes end-to-end
```

### Frontend (client/)

```bash
npm run dev            # Inicia servidor de desenvolvimento
npm run build          # Compila para produção
npm run preview        # Preview da build de produção
```

### Prisma

```bash
npx prisma studio      # Interface visual do banco
npx prisma generate    # Gera o Prisma Client
npx prisma migrate dev # Cria e aplica migrations
npx prisma migrate deploy # Aplica migrations em produção
npx prisma db push     # Sincroniza schema sem criar migration
npx prisma db seed     # Executa seeds (se configurado)
```

---

## 🎨 Próximos Passos

- [ ] Implementar autenticação JWT
- [ ] Criar módulos para Campaigns, Items, Spells
- [ ] Desenvolver interface completa no Vue
- [ ] Adicionar sistema de dados (rolagem de d20, d6, etc.)
- [ ] Implementar WebSockets para jogo em tempo real
- [ ] Adicionar testes unitários e e2e
- [ ] Deploy em produção (Vercel + Railway/Render)

---

## 📄 Licença

Este projeto é privado e não possui licença pública.

---

## 👨‍💻 Autor

Desenvolvido com ❤️ para facilitar suas aventuras de RPG!

---

## 🆘 Suporte

Se encontrar problemas:

1. Verifique a seção [Troubleshooting](#troubleshooting)
2. Confira os logs do servidor: `npm run start:dev`
3. Verifique os logs do Docker: `docker logs rpg_postgres`
4. Certifique-se de que todas as dependências estão instaladas

**Comandos úteis para debug:**

```bash
# Ver logs do container
docker logs rpg_postgres

# Acessar o PostgreSQL diretamente
docker exec -it rpg_postgres psql -U admin -d rpg_db

# Verificar status do Prisma
cd server
npx prisma validate
npx prisma format
```

---

**Boas aventuras! 🎲⚔️🛡️**
