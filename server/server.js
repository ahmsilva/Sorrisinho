import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { testConnection } from './config/database.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

// Importar rotas
import authRoutes from './routes/authRoutes.js';
import clinicRoutes from './routes/clinicRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';

// Configurar variáveis de ambiente
dotenv.config();

// Criar app Express
const app = express();

// ====================================================================
// MIDDLEWARES
// ====================================================================

// Logger de requisições
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

// ====================================================================
// ROTAS
// ====================================================================

// Rota de health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Sorrisinho está funcionando! 🦷😊',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/clinics', clinicRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);

// ====================================================================
// ERROR HANDLING
// ====================================================================

// Middleware para rotas não encontradas
app.use(notFound);

// Middleware global de erro
app.use(errorHandler);

// ====================================================================
// INICIAR SERVIDOR
// ====================================================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Testar conexão com banco de dados
    await testConnection();

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log('');
      console.log('╔════════════════════════════════════════════════════════╗');
      console.log('║                                                        ║');
      console.log('║           🦷  SORRISINHO - API SERVER  😊             ║');
      console.log('║                                                        ║');
      console.log('╚════════════════════════════════════════════════════════╝');
      console.log('');
      console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
      console.log(`📊 Ambiente: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 Database: ${process.env.DB_NAME || 'o_sorrisinho'}`);
      console.log('');
      console.log('Rotas disponíveis:');
      console.log(`  GET    /                           - Health Check`);
      console.log(`  POST   /api/auth/register          - Cadastro de Responsável`);
      console.log(`  POST   /api/auth/login             - Login`);
      console.log(`  GET    /api/auth/me                - Dados do usuário logado`);
      console.log(`  GET    /api/clinics                - Listar clínicas`);
      console.log(`  GET    /api/clinics/:id            - Detalhes da clínica`);
      console.log(`  GET    /api/patients               - Listar pacientes`);
      console.log(`  POST   /api/patients               - Cadastrar paciente`);
      console.log(`  GET    /api/appointments           - Listar agendamentos`);
      console.log(`  POST   /api/appointments           - Criar agendamento`);
      console.log(`  GET    /api/appointments/available-slots - Horários disponíveis`);
      console.log('');
      console.log('✨ Pronto para receber requisições!');
      console.log('');
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};

// Iniciar servidor
startServer();

// Tratamento de erros não capturados
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
  process.exit(1);
});

