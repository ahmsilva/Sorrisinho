import db from '../config/database.js';

// @desc    Listar todas as clínicas ativas
// @route   GET /api/clinics
// @access  Public
export const getAllClinics = async (req, res, next) => {
  try {
    const [clinics] = await db.query(
      'SELECT * FROM clinics WHERE status = ? ORDER BY nome',
      ['ATIVO']
    );

    res.status(200).json({
      success: true,
      count: clinics.length,
      data: clinics
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obter clínica por ID
// @route   GET /api/clinics/:id
// @access  Public
export const getClinicById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [clinics] = await db.query(
      'SELECT * FROM clinics WHERE id = ? AND status = ?',
      [id, 'ATIVO']
    );

    if (clinics.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Clínica não encontrada.'
      });
    }

    res.status(200).json({
      success: true,
      data: clinics[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Criar nova clínica
// @route   POST /api/clinics
// @access  Private (Admin only)
export const createClinic = async (req, res, next) => {
  try {
    const { nome, endereco, cidade, estado, cep, telefone, email, observacoes } = req.body;

    // Validar campos obrigatórios
    if (!nome || !endereco) {
      return res.status(400).json({
        success: false,
        message: 'Nome e endereço são obrigatórios.'
      });
    }

    const [result] = await db.query(
      'INSERT INTO clinics (nome, endereco, cidade, estado, cep, telefone, email, observacoes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [nome, endereco, cidade, estado, cep, telefone, email, observacoes]
    );

    const [clinics] = await db.query(
      'SELECT * FROM clinics WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Clínica cadastrada com sucesso!',
      data: clinics[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obter disponibilidade de uma clínica
// @route   GET /api/clinics/:id/availability
// @access  Public
export const getClinicAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [availability] = await db.query(
      `SELECT av.*, u.nome as dentista_nome 
       FROM availability av
       INNER JOIN users u ON av.dentist_id = u.id
       WHERE av.clinic_id = ? AND av.status = ?
       ORDER BY FIELD(av.dia_semana, 'SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO', 'DOMINGO'), av.hora_inicio`,
      [id, 'ATIVO']
    );

    res.status(200).json({
      success: true,
      count: availability.length,
      data: availability
    });
  } catch (error) {
    next(error);
  }
};

