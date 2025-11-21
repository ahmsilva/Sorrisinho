# 🦷 O Sorrisinho - Sistema de Gestão de Consultas Odontopediátricas

## 📋 Sobre o Projeto

**O Sorrisinho** é uma aplicação web moderna e intuitiva para gestão e monitoramento de consultas odontopediátricas. O sistema centraliza a agenda de dentistas que trabalham em múltiplas clínicas, permitindo que pais agendem consultas diretamente, eliminando conflitos de horário e dependência de recepcionistas.

## ✨ Funcionalidades Principais

### Para Responsáveis (Pais)
- ✅ **Cadastro e Login** seguro
- 👶 **Cadastro de Pacientes** (filhos)
- 📅 **Agendamento Online** de consultas
- 🏥 **Seleção de Clínicas** e horários disponíveis
- 💳 **Escolha de Forma de Pagamento**
- 📊 **Visualização de Histórico** de consultas
- 🔔 **Gestão de Agendamentos** (remarcação e cancelamento)

### Para Dentista (Admin)
- 📆 **Agenda Centralizada** com visão de todas as clínicas
- 🏢 **Cadastro de Clínicas** e locais de atendimento
- ⏰ **Gerenciamento de Disponibilidade** por clínica
- 📈 **Visualização de Relatórios** de fluxo de pacientes
- 👥 **Gestão Completa** de pacientes e consultas

### Funcionalidades Críticas
- 🚫 **Anti-Duplicação de Agendamentos**: Sistema inteligente que impede conflitos de horário
- 🔒 **Autenticação JWT**: Segurança robusta com tokens
- 📱 **Interface Responsiva**: Design adaptável para todos os dispositivos
- ⚡ **Performance Otimizada**: Carregamento rápido e experiência fluida

## 🛠️ Stack Tecnológico

### Frontend
- **React** 18 - Biblioteca JavaScript para UI
- **Vite** - Build tool moderna e rápida
- **React Router** - Navegação SPA
- **Axios** - Cliente HTTP para consumo de API
- **React Toastify** - Notificações elegantes
- **CSS3** - Estilização customizada e responsiva

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web minimalista
- **MySQL** - Banco de dados relacional
- **MySQL2** - Driver MySQL com suporte a Promises
- **JWT** - Autenticação via tokens
- **bcryptjs** - Hash de senhas
- **CORS** - Controle de acesso entre origens

## 📁 Estrutura do Projeto

```
Sorrisinho 2.0/
├── client/                      # Frontend React
│   ├── src/
│   │   ├── components/          # Componentes reutilizáveis
│   │   │   ├── Layout.jsx
│   │   │   └── Layout.css
│   │   ├── context/             # Contextos React
│   │   │   └── AuthContext.jsx
│   │   ├── pages/               # Páginas da aplicação
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Appointments.jsx
│   │   │   ├── CreateAppointment.jsx
│   │   │   ├── Patients.jsx
│   │   │   └── *.css
│   │   ├── services/            # Serviços de API
│   │   │   └── api.js
│   │   ├── App.jsx              # Componente raiz
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Estilos globais
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                      # Backend Node.js
│   ├── config/
│   │   └── database.js          # Configuração MySQL
│   ├── controllers/             # Lógica de negócio
│   │   ├── authController.js
│   │   ├── clinicController.js
│   │   ├── patientController.js
│   │   └── appointmentController.js
│   ├── middleware/              # Middlewares
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── routes/                  # Definição de rotas
│   │   ├── authRoutes.js
│   │   ├── clinicRoutes.js
│   │   ├── patientRoutes.js
│   │   └── appointmentRoutes.js
│   ├── server.js                # Arquivo principal do servidor
│   └── package.json
│
└── database/                    # Scripts do banco de dados
    └── schema.sql               # Schema completo do banco

```

## 🗄️ Modelo de Dados

### Entidades Principais

#### **users** - Usuários do Sistema
- `id`: INT (PK)
- `nome`: VARCHAR(100)
- `email`: VARCHAR(100) UNIQUE
- `senha`: VARCHAR(255) (hash bcrypt)
- `telefone`: VARCHAR(20)
- `cpf`: VARCHAR(14) UNIQUE
- `role`: ENUM('ADMIN', 'RESPONSIBLE')
- `status`: ENUM('ATIVO', 'INATIVO')

#### **patients** - Pacientes (Crianças)
- `id`: INT (PK)
- `nome`: VARCHAR(100)
- `data_nascimento`: DATE
- `genero`: ENUM('MASCULINO', 'FEMININO', 'OUTRO')
- `cpf`: VARCHAR(14)
- `observacoes`: TEXT
- `alergias`: TEXT
- `user_id`: INT (FK → users)

#### **clinics** - Clínicas de Atendimento
- `id`: INT (PK)
- `nome`: VARCHAR(100)
- `endereco`: VARCHAR(255)
- `cidade`: VARCHAR(100)
- `estado`: VARCHAR(2)
- `cep`: VARCHAR(10)
- `telefone`: VARCHAR(20)

#### **availability** - Disponibilidade da Dentista
- `id`: INT (PK)
- `dentist_id`: INT (FK → users)
- `clinic_id`: INT (FK → clinics)
- `dia_semana`: ENUM('SEGUNDA', 'TERCA', ...)
- `hora_inicio`: TIME
- `hora_fim`: TIME
- `intervalo_consulta`: INT (minutos)

#### **appointments** - Agendamentos
- `id`: INT (PK)
- `patient_id`: INT (FK → patients)
- `clinic_id`: INT (FK → clinics)
- `dentist_id`: INT (FK → users)
- `data_hora`: DATETIME
- `data_hora_fim`: DATETIME
- `tipo_servico`: ENUM('CONSULTA', 'LIMPEZA', ...)
- `status`: ENUM('AGENDADO', 'CONFIRMADO', ...)
- `pagamento_forma`: ENUM('DINHEIRO', 'CREDITO', ...)
- **UNIQUE KEY**: `(dentist_id, data_hora)` - **Impede duplicação!**

## 🚀 Como Executar o Projeto

### Pré-requisitos

- **Node.js** 16+ instalado
- **MySQL** 8+ instalado e rodando
- **MySQL Workbench** (opcional, para gerenciar o banco)

### 1. Configurar o Banco de Dados

```bash
# 1. Abra o MySQL Workbench ou terminal MySQL
mysql -u root -p

# 2. Execute o script SQL
source database/schema.sql

# Ou copie e cole o conteúdo do arquivo schema.sql
```

### 2. Configurar o Backend

```bash
# Navegar para a pasta server
cd server

# Instalar dependências
npm install

# Criar arquivo .env (copiar de .env.example)
cp .env.example .env

# Editar o .env com suas credenciais do MySQL
# PORT=5000
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=sua_senha
# DB_NAME=o_sorrisinho
# JWT_SECRET=seu_secret_super_seguro

# Iniciar o servidor
npm run dev
```

O servidor estará rodando em `http://localhost:5000`

### 3. Configurar o Frontend

```bash
# Em outro terminal, navegar para a pasta client
cd client

# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

## 📡 Endpoints da API

### Autenticação
- `POST /api/auth/register` - Cadastrar novo usuário
- `POST /api/auth/login` - Fazer login
- `GET /api/auth/me` - Obter dados do usuário logado (privado)

### Clínicas
- `GET /api/clinics` - Listar todas as clínicas
- `GET /api/clinics/:id` - Obter clínica por ID
- `GET /api/clinics/:id/availability` - Obter disponibilidade da clínica
- `POST /api/clinics` - Cadastrar clínica (admin only)

### Pacientes
- `GET /api/patients` - Listar pacientes do usuário logado (privado)
- `GET /api/patients/:id` - Obter paciente por ID (privado)
- `POST /api/patients` - Cadastrar paciente (privado)
- `PUT /api/patients/:id` - Atualizar paciente (privado)
- `DELETE /api/patients/:id` - Remover paciente (privado)

### Agendamentos
- `GET /api/appointments` - Listar agendamentos (privado)
- `GET /api/appointments/:id` - Obter agendamento por ID (privado)
- `POST /api/appointments` - Criar agendamento (privado) **⚠️ Com validação anti-duplicação**
- `PUT /api/appointments/:id` - Atualizar agendamento (privado)
- `DELETE /api/appointments/:id` - Cancelar agendamento (privado)
- `GET /api/appointments/available-slots` - Buscar horários disponíveis (privado)

## 🔒 Segurança

- **Autenticação JWT**: Tokens seguros com expiração configurável
- **Hash de Senhas**: bcrypt com salt rounds 10
- **Validação de Dados**: Validação no backend e frontend
- **CORS**: Configurado para aceitar apenas origens autorizadas
- **SQL Injection**: Proteção via prepared statements
- **XSS**: Sanitização de inputs

## 🎨 Design e UX

### Paleta de Cores
- **Primária**: `#4A90E2` (Azul confiável)
- **Secundária**: `#FF6B9D` (Rosa amigável)
- **Accent**: `#FFB84D` (Amarelo alegre)
- **Sucesso**: `#10B981`
- **Erro**: `#EF4444`

### Princípios de UX
- ✅ Design intuitivo e amigável
- ✅ Feedback visual imediato
- ✅ Responsivo em todos os dispositivos
- ✅ Carregamento otimizado
- ✅ Notificações claras e não intrusivas

## 🧪 Fluxo de Uso

### Responsável (Pais)

1. **Cadastro/Login** → Acessa o sistema
2. **Cadastrar Paciente** → Adiciona dados do filho
3. **Agendar Consulta**:
   - Seleciona o paciente
   - Escolhe a clínica
   - Seleciona a data
   - Visualiza horários disponíveis em tempo real
   - Escolhe o horário
   - Define tipo de serviço e forma de pagamento
   - Confirma agendamento
4. **Visualizar Agendamentos** → Acompanha consultas marcadas
5. **Gerenciar** → Cancela ou remarca se necessário

### Dentista (Admin)

1. **Login** → Acesso administrativo
2. **Dashboard** → Visão geral de todas as consultas
3. **Gerenciar Clínicas** → Cadastra locais de atendimento
4. **Definir Disponibilidade** → Configura horários por clínica
5. **Visualizar Relatórios** → Acompanha fluxo de pacientes

## 🐛 Troubleshooting

### Erro de Conexão com MySQL
```bash
# Verifique se o MySQL está rodando
mysql --version
sudo systemctl status mysql  # Linux
brew services list | grep mysql  # Mac

# Teste a conexão manualmente
mysql -u root -p
```

### Erro de CORS no Frontend
- Verifique se o `CORS_ORIGIN` no `.env` do backend está correto
- Padrão: `http://localhost:5173`

### Erro "Token Inválido"
- Faça logout e login novamente
- Verifique se o `JWT_SECRET` está configurado no `.env`

## 📚 Tecnologias e Bibliotecas

### Frontend
```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.21.0",
  "axios": "^1.6.2",
  "react-toastify": "^9.1.3",
  "vite": "^5.0.8"
}
```

### Backend
```json
{
  "express": "^4.18.2",
  "mysql2": "^3.6.5",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "morgan": "^1.10.0"
}
```

## 🤝 Contribuindo

Este é um projeto educacional/profissional. Para sugestões ou melhorias:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Add: Nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é licenciado sob a MIT License.

## 👨‍💻 Autor

Desenvolvido com 💙 para facilitar a vida de dentistas e pais.

---

## 🎯 Próximas Funcionalidades (Roadmap)

- [ ] Sistema de notificações por email/SMS
- [ ] Integração com WhatsApp
- [ ] Módulo de prontuário eletrônico
- [ ] Sistema de lembretes automáticos
- [ ] Dashboard com gráficos e estatísticas avançadas
- [ ] Exportação de relatórios em PDF
- [ ] Sistema de avaliação pós-consulta
- [ ] Integração com planos de saúde

---

**🦷 O Sorrisinho - Transformando sorrisos, simplificando agendas! 😊**

