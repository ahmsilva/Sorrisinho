# 📂 Estrutura Completa do Projeto - O Sorrisinho

Este documento detalha a estrutura completa de arquivos e pastas do projeto.

## 🌳 Árvore de Diretórios

```
Sorrisinho 2.0/
│
├── 📄 README.md                    # Documentação principal do projeto
├── 📄 INSTALACAO.md                # Guia completo de instalação
├── 📄 CONTRIBUTING.md              # Guia de contribuição
├── 📄 ESTRUTURA_PROJETO.md         # Este arquivo
├── 📄 .gitignore                   # Arquivos ignorados pelo Git
│
├── 📁 database/                    # Scripts do Banco de Dados
│   └── 📄 schema.sql               # Schema completo MySQL (CREATE, SEED, VIEWS, PROCEDURES)
│
├── 📁 server/                      # Backend Node.js + Express
│   │
│   ├── 📄 package.json             # Dependências do backend
│   ├── 📄 .gitignore               # Ignora node_modules, .env, etc
│   ├── 📄 .env.example             # Template de variáveis de ambiente
│   ├── 📄 server.js                # Arquivo principal do servidor
│   │
│   ├── 📁 config/
│   │   └── 📄 database.js          # Configuração pool MySQL
│   │
│   ├── 📁 middleware/
│   │   ├── 📄 auth.js              # Middleware JWT (authenticate, authorizeRole)
│   │   └── 📄 errorHandler.js      # Middleware de tratamento de erros
│   │
│   ├── 📁 controllers/             # Lógica de negócio
│   │   ├── 📄 authController.js    # Login, registro, getMe
│   │   ├── 📄 clinicController.js  # CRUD de clínicas
│   │   ├── 📄 patientController.js # CRUD de pacientes
│   │   └── 📄 appointmentController.js  # CRUD de agendamentos + ANTI-DUPLICAÇÃO
│   │
│   └── 📁 routes/                  # Definição de rotas
│       ├── 📄 authRoutes.js        # Rotas de autenticação
│       ├── 📄 clinicRoutes.js      # Rotas de clínicas
│       ├── 📄 patientRoutes.js     # Rotas de pacientes
│       └── 📄 appointmentRoutes.js # Rotas de agendamentos
│
└── 📁 client/                      # Frontend React + Vite
    │
    ├── 📄 package.json             # Dependências do frontend
    ├── 📄 vite.config.js           # Configuração Vite
    ├── 📄 index.html               # HTML principal
    ├── 📄 .gitignore               # Ignora node_modules, dist, etc
    ├── 📄 .env.example             # Template de variáveis de ambiente
    │
    └── 📁 src/
        │
        ├── 📄 main.jsx             # Entry point React
        ├── 📄 App.jsx              # Componente raiz + rotas
        ├── 📄 index.css            # Estilos globais + variáveis CSS
        │
        ├── 📁 context/             # Contextos React
        │   └── 📄 AuthContext.jsx  # Contexto de autenticação
        │
        ├── 📁 services/            # Serviços de comunicação com API
        │   └── 📄 api.js           # Configuração Axios + endpoints
        │
        ├── 📁 components/          # Componentes reutilizáveis
        │   ├── 📄 Layout.jsx       # Layout principal (Header, Nav, Footer)
        │   └── 📄 Layout.css       # Estilos do Layout
        │
        └── 📁 pages/               # Páginas da aplicação
            │
            ├── 📄 Login.jsx        # Página de login
            ├── 📄 Register.jsx     # Página de cadastro
            ├── 📄 Auth.css         # Estilos compartilhados login/registro
            │
            ├── 📄 Dashboard.jsx    # Dashboard principal
            ├── 📄 Dashboard.css    # Estilos do dashboard
            │
            ├── 📄 Appointments.jsx # Lista de agendamentos
            ├── 📄 Appointments.css # Estilos da lista
            │
            ├── 📄 CreateAppointment.jsx  # TELA DE AGENDAMENTO ⭐
            ├── 📄 CreateAppointment.css  # Estilos do agendamento
            │
            ├── 📄 Patients.jsx     # Gerenciamento de pacientes
            └── 📄 Patients.css     # Estilos de pacientes
```

---

## 📦 Arquivos Principais

### Backend (server/)

#### **server.js** - Servidor Principal
- Configuração Express
- Middlewares (CORS, JSON, Morgan)
- Rotas da API
- Tratamento de erros
- Inicialização do servidor

#### **config/database.js** - Conexão MySQL
- Pool de conexões MySQL
- Promise wrapper
- Teste de conexão

#### **controllers/appointmentController.js** - ⭐ DESTAQUE
- **checkAppointmentConflict()** - Lógica anti-duplicação
- **checkAvailability()** - Validação de disponibilidade
- **createAppointment()** - Criação com validações
- **getAvailableSlots()** - Busca horários livres

#### **middleware/auth.js** - Autenticação
- **authenticate()** - Verifica token JWT
- **authorizeRole()** - Verifica permissões

---

### Frontend (client/src/)

#### **App.jsx** - Aplicação Principal
- Configuração de rotas React Router
- Rotas públicas: /login, /register
- Rotas privadas: /, /appointments, /patients
- Provider de autenticação

#### **context/AuthContext.jsx** - Gerenciamento de Estado
- Estado global de autenticação
- Funções: login(), register(), logout()
- Persistência em localStorage

#### **services/api.js** - Comunicação com Backend
- Configuração Axios
- Interceptors (token, erros)
- Serviços organizados:
  - authService
  - clinicService
  - patientService
  - appointmentService

#### **pages/CreateAppointment.jsx** - ⭐ DESTAQUE
- Formulário multi-step
- Seleção de paciente
- Escolha de clínica e data
- **Visualização de horários disponíveis em tempo real**
- Seleção de tipo de serviço e pagamento
- Resumo do agendamento
- Validações completas

---

### Banco de Dados (database/)

#### **schema.sql** - Schema Completo
- **CREATE DATABASE** o_sorrisinho
- **Tabelas principais**:
  - users (autenticação)
  - patients (pacientes)
  - clinics (clínicas)
  - availability (disponibilidade)
  - appointments (agendamentos) ← **UNIQUE KEY anti-duplicação**
  - appointment_history (histórico)
- **VIEWS**:
  - v_appointments_detailed
  - v_availability_schedule
- **STORED PROCEDURES**:
  - sp_check_appointment_conflict
- **TRIGGERS**:
  - trg_appointment_status_history
- **DADOS INICIAIS**:
  - Admin padrão
  - 3 clínicas de exemplo
  - Disponibilidades cadastradas

---

## 🔑 Funcionalidades por Arquivo

### Autenticação

| Arquivo | Funcionalidade |
|---------|---------------|
| `server/controllers/authController.js` | Login, registro, hash de senha, JWT |
| `server/middleware/auth.js` | Verificação de token e roles |
| `client/src/context/AuthContext.jsx` | Estado global de autenticação |
| `client/src/pages/Login.jsx` | Interface de login |
| `client/src/pages/Register.jsx` | Interface de cadastro |

### Pacientes

| Arquivo | Funcionalidade |
|---------|---------------|
| `server/controllers/patientController.js` | CRUD completo de pacientes |
| `client/src/pages/Patients.jsx` | Interface com modal de cadastro/edição |

### Clínicas

| Arquivo | Funcionalidade |
|---------|---------------|
| `server/controllers/clinicController.js` | Listagem e disponibilidade |
| `client/src/pages/CreateAppointment.jsx` | Seleção de clínica |

### Agendamentos ⭐

| Arquivo | Funcionalidade |
|---------|---------------|
| `server/controllers/appointmentController.js` | **Lógica anti-duplicação**, CRUD, slots disponíveis |
| `client/src/pages/CreateAppointment.jsx` | **Interface de agendamento completa** |
| `client/src/pages/Appointments.jsx` | Listagem e gerenciamento |
| `client/src/pages/Dashboard.jsx` | Visão geral dos agendamentos |

---

## 📊 Fluxo de Dados

### Criar Agendamento

```
1. Frontend (CreateAppointment.jsx)
   ↓ Usuário preenche formulário
   
2. Frontend chama appointmentService.create(data)
   ↓ Axios POST /api/appointments
   
3. Backend (appointmentRoutes.js)
   ↓ Middleware authenticate()
   
4. Backend (appointmentController.js → createAppointment)
   ├─ Valida campos obrigatórios
   ├─ Verifica se paciente pertence ao usuário
   ├─ Calcula data_hora_fim
   ├─ checkAvailability() - Verifica se dentista está disponível
   ├─ checkAppointmentConflict() - ⚠️ VALIDA DUPLICAÇÃO
   └─ INSERT no banco se tudo OK
   
5. Banco de Dados (MySQL)
   ├─ UNIQUE KEY (dentist_id, data_hora) - Garante não duplicar
   └─ TRIGGER registra no histórico
   
6. Backend retorna resposta (success/error)
   ↓
   
7. Frontend exibe notificação e redireciona
```

---

## 🔐 Segurança Implementada

### Backend
- ✅ Hash de senhas com bcrypt (salt rounds 10)
- ✅ JWT com expiração configurável
- ✅ Validação de entrada em todos os endpoints
- ✅ Prepared statements (proteção SQL Injection)
- ✅ CORS configurado
- ✅ Middleware de autenticação
- ✅ Middleware de autorização por role

### Frontend
- ✅ Token JWT em header Authorization
- ✅ Rota privada com verificação de autenticação
- ✅ Logout automático em token inválido
- ✅ Persistência segura em localStorage
- ✅ Validação de formulários

### Banco de Dados
- ✅ Constraints de integridade referencial
- ✅ UNIQUE KEY para evitar duplicação
- ✅ Triggers automáticos
- ✅ Views para consultas seguras

---

## 🎯 Próximas Adições Sugeridas

Ao expandir o projeto, considere adicionar:

```
server/
├── models/              # Models Sequelize/Prisma
├── utils/               # Funções utilitárias
├── validators/          # Validators com express-validator
└── tests/              # Testes unitários e integração

client/src/
├── hooks/              # Custom React hooks
├── utils/              # Funções auxiliares
├── constants/          # Constantes da aplicação
└── __tests__/         # Testes Jest
```

---

## 📌 Observações Importantes

### Arquivos .env
- ⚠️ **NUNCA commite arquivos .env**
- Use `.env.example` como template
- Cada desenvolvedor deve criar seu próprio `.env`

### node_modules/
- ⚠️ **NUNCA commite a pasta node_modules**
- Sempre execute `npm install` em ambiente novo
- Já está no `.gitignore`

### Banco de Dados
- O arquivo `schema.sql` pode ser executado múltiplas vezes
- Use `DROP DATABASE IF EXISTS` para resetar

---

**🦷 O Sorrisinho - Estrutura Completa Documentada! 😊**

Este documento serve como referência rápida para navegar pelo projeto.

