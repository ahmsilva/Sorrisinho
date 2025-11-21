import express from 'express';
import {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  cancelAppointment,
  getAvailableSlots
} from '../controllers/appointmentController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Todas as rotas são protegidas
router.use(authenticate);

// ⚠️ IMPORTANTE: Rotas específicas ANTES de rotas parametrizadas
// Buscar horários disponíveis: Apenas RESPONSIBLE
router.get('/available-slots', authorizeRole('RESPONSIBLE'), getAvailableSlots);

// Visualização: Admin e Responsible podem ver
router.get('/', getAllAppointments);
router.get('/:id', getAppointmentById);

// Criar/Editar/Cancelar agendamentos: Apenas RESPONSIBLE
router.post('/', authorizeRole('RESPONSIBLE'), createAppointment);
router.put('/:id', authorizeRole('RESPONSIBLE'), updateAppointment);
router.delete('/:id', authorizeRole('RESPONSIBLE'), cancelAppointment);

export default router;

