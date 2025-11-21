import express from 'express';
import {
  getAllClinics,
  getClinicById,
  createClinic,
  getClinicAvailability
} from '../controllers/clinicController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Rotas públicas
router.get('/', getAllClinics);
router.get('/:id', getClinicById);
router.get('/:id/availability', getClinicAvailability);

// Rotas protegidas (Admin only)
router.post('/', authenticate, authorizeRole('ADMIN'), createClinic);

export default router;

