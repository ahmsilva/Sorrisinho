# 📦 Guia de Instalação Completo - O Sorrisinho

Este guia detalha passo a passo como instalar e configurar o sistema "O Sorrisinho" em seu ambiente local.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

### 1. Node.js e npm
- **Versão mínima**: Node.js 16.x ou superior
- **Download**: https://nodejs.org/

Verificar instalação:
```bash
node --version  # Deve mostrar v16.x ou superior
npm --version   # Deve mostrar v8.x ou superior
```

### 2. MySQL
- **Versão mínima**: MySQL 8.0 ou superior
- **Download**: https://dev.mysql.com/downloads/mysql/

Verificar instalação:
```bash
mysql --version  # Deve mostrar 8.0 ou superior
```

### 3. MySQL Workbench (Opcional, mas recomendado)
- **Download**: https://dev.mysql.com/downloads/workbench/

---

## 🗄️ PASSO 1: Configurar o Banco de Dados

### Opção A: Usando MySQL Workbench

1. Abra o MySQL Workbench
2. Conecte-se ao seu servidor MySQL local
3. Vá em **File → Open SQL Script**
4. Selecione o arquivo `database/schema.sql`
5. Clique no ícone ⚡ (raio) para executar o script completo
6. Verifique se o banco `o_sorrisinho` foi criado com sucesso

### Opção B: Usando Terminal/Prompt

**Windows (PowerShell/CMD):**
```powershell
# Navegar até a pasta do projeto
cd "C:\Users\sbme\Desktop\Sorrisinho 2.0"

# Conectar ao MySQL
mysql -u root -p

# Dentro do MySQL, executar:
source database/schema.sql;

# Ou no Windows, pode ser necessário usar o caminho completo:
source C:/Users/sbme/Desktop/Sorrisinho 2.0/database/schema.sql;

# Verificar se o banco foi criado:
SHOW DATABASES;
USE o_sorrisinho;
SHOW TABLES;

# Sair do MySQL:
exit;
```

**Linux/Mac:**
```bash
# Navegar até a pasta do projeto
cd ~/Desktop/Sorrisinho\ 2.0

# Executar o script SQL diretamente
mysql -u root -p < database/schema.sql

# Ou conectar e executar manualmente:
mysql -u root -p
source database/schema.sql;
exit;
```

### ✅ Verificar se o Banco foi Criado Corretamente

Execute estes comandos no MySQL para verificar:

```sql
USE o_sorrisinho;

-- Deve listar 6 tabelas:
SHOW TABLES;

-- Verificar a tabela de usuários:
DESCRIBE users;

-- Verificar o usuário admin padrão:
SELECT id, nome, email, role FROM users WHERE role = 'ADMIN';
```

---

## ⚙️ PASSO 2: Configurar o Backend

### 1. Navegar para a pasta server

```bash
cd server
```

### 2. Instalar Dependências

```bash
npm install
```

Este comando irá instalar:
- express
- mysql2
- cors
- dotenv
- bcryptjs
- jsonwebtoken
- express-validator
- morgan

### 3. Configurar Variáveis de Ambiente

Crie o arquivo `.env` baseado no `.env.example`:

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**Linux/Mac:**
```bash
cp .env.example .env
```

### 4. Editar o arquivo `.env`

Abra o arquivo `.env` em um editor de texto e configure:

```env
# Configurações do Servidor
PORT=5000
NODE_ENV=development

# Configurações do Banco de Dados MySQL
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=SUA_SENHA_MYSQL_AQUI
DB_NAME=o_sorrisinho

# JWT Secret (Gere uma chave segura!)
JWT_SECRET=minhaChaveSuperSeguraParaProducao123456789
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:5173
```

⚠️ **IMPORTANTE**: Altere `DB_PASSWORD` para a senha do seu MySQL!

### 5. Gerar JWT Secret Seguro (Recomendado)

**Windows (PowerShell):**
```powershell
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

**Linux/Mac:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copie o resultado e cole no campo `JWT_SECRET` do arquivo `.env`.

### 6. Iniciar o Servidor Backend

```bash
npm run dev
```

Se tudo estiver correto, você verá:

```
✅ Conexão com MySQL estabelecida com sucesso!

╔════════════════════════════════════════════════════════╗
║                                                        ║
║           🦷  O SORRISINHO - API SERVER  😊           ║
║                                                        ║
╚════════════════════════════════════════════════════════╝

🚀 Servidor rodando em: http://localhost:5000
📊 Ambiente: development
🔗 Database: o_sorrisinho

✨ Pronto para receber requisições!
```

### 🐛 Problemas Comuns no Backend

**Erro: "Access denied for user"**
- Solução: Verifique se a senha do MySQL no `.env` está correta

**Erro: "Cannot find module 'express'"**
- Solução: Execute `npm install` novamente

**Erro: "EADDRINUSE: address already in use"**
- Solução: A porta 5000 já está em uso. Mude `PORT=5001` no `.env`

---

## 🎨 PASSO 3: Configurar o Frontend

### 1. Abrir Novo Terminal

⚠️ **Mantenha o terminal do backend rodando!** Abra um novo terminal.

### 2. Navegar para a pasta client

```bash
cd client
```

Ou, se estiver na pasta raiz do projeto:

```bash
cd "C:\Users\sbme\Desktop\Sorrisinho 2.0\client"
```

### 3. Instalar Dependências

```bash
npm install
```

Este comando irá instalar:
- react
- react-dom
- react-router-dom
- axios
- react-toastify
- vite

### 4. Configurar Variáveis de Ambiente (Opcional)

Se você alterou a porta do backend, crie um arquivo `.env`:

```bash
# Windows
echo VITE_API_URL=http://localhost:5000/api > .env

# Linux/Mac
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### 5. Iniciar o Servidor Frontend

```bash
npm run dev
```

Se tudo estiver correto, você verá:

```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### 6. Acessar a Aplicação

Abra seu navegador em: **http://localhost:5173**

🎉 **Parabéns! O sistema está rodando!**

---

## 🧪 PASSO 4: Testar o Sistema

### 1. Criar Conta de Responsável

1. Acesse `http://localhost:5173/register`
2. Preencha o formulário:
   - Nome: João Silva
   - Email: joao@email.com
   - Telefone: (11) 98765-4321
   - Senha: 123456
3. Clique em "Cadastrar"

### 2. Cadastrar um Paciente

1. No menu, clique em **"Pacientes"**
2. Clique em **"Adicionar Paciente"**
3. Preencha:
   - Nome: Maria Silva
   - Data de Nascimento: 15/03/2018
   - Gênero: Feminino
4. Clique em "Cadastrar"

### 3. Fazer um Agendamento

1. No menu, clique em **"Agendamentos"**
2. Clique em **"Nova Consulta"**
3. Selecione:
   - Paciente: Maria Silva
   - Clínica: Clínica Sorrir Kids - Centro
   - Data: Escolha um dia futuro
   - Horário: Escolha um horário disponível
   - Tipo: Consulta
   - Pagamento: Dinheiro
4. Clique em "Confirmar Agendamento"

### 4. Testar Login como Admin (Dentista)

1. Faça logout
2. Faça login com:
   - Email: admin@osorrisinho.com
   - Senha: admin123
3. Explore o dashboard administrativo

---

## 📝 Comandos Úteis

### Backend (pasta server)

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento (com auto-reload)
npm run dev

# Rodar em modo produção
npm start
```

### Frontend (pasta client)

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build de produção
npm run preview
```

### Banco de Dados

```bash
# Conectar ao MySQL
mysql -u root -p

# Ver bancos de dados
SHOW DATABASES;

# Usar o banco
USE o_sorrisinho;

# Ver tabelas
SHOW TABLES;

# Ver estrutura de uma tabela
DESCRIBE users;

# Apagar e recriar o banco (CUIDADO!)
DROP DATABASE o_sorrisinho;
source database/schema.sql;
```

---

## 🔧 Configurações Avançadas

### Mudar Porta do Backend

Edite `server/.env`:
```env
PORT=3000
```

### Mudar Porta do Frontend

Edite `client/vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3001,  // Altere aqui
  }
});
```

### Configurar MySQL Remoto

Edite `server/.env`:
```env
DB_HOST=192.168.1.100
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
```

---

## ❗ Solução de Problemas

### Problema: "Cannot connect to MySQL"

**Verificar se MySQL está rodando:**

**Windows:**
```powershell
# Verificar serviço
Get-Service MySQL*

# Iniciar serviço
Start-Service MySQL80
```

**Linux:**
```bash
sudo systemctl status mysql
sudo systemctl start mysql
```

**Mac:**
```bash
brew services list | grep mysql
brew services start mysql
```

### Problema: "CORS Error" no navegador

1. Verifique se `CORS_ORIGIN` no `server/.env` está correto
2. Deve ser `http://localhost:5173` (mesma porta do frontend)
3. Reinicie o backend após alterar

### Problema: Página em branco no frontend

1. Abra o Console do navegador (F12)
2. Verifique se há erros
3. Confirme que o backend está rodando
4. Tente limpar o cache do navegador (Ctrl+Shift+R)

### Problema: "Token inválido" ao fazer login

1. Verifique se `JWT_SECRET` está configurado no `server/.env`
2. Faça logout completo
3. Limpe o localStorage do navegador (F12 → Application → Local Storage → Clear)

---

## 📚 Próximos Passos

Após a instalação bem-sucedida:

1. ✅ Explore todas as funcionalidades
2. ✅ Cadastre múltiplos pacientes
3. ✅ Teste agendamentos em diferentes clínicas e horários
4. ✅ Experimente cancelar e remarcar consultas
5. ✅ Teste o login como admin e como responsável

---

## 🆘 Precisa de Ajuda?

Se encontrar algum problema:

1. Verifique se todos os pré-requisitos estão instalados
2. Confirme que seguiu todos os passos na ordem
3. Leia a seção de "Solução de Problemas"
4. Verifique os logs no terminal do backend
5. Abra o console do navegador (F12) para ver erros do frontend

---

**🦷 O Sorrisinho - Instalação Completa! 😊**

Agora você está pronto para usar o sistema de gestão de consultas odontopediátricas!

