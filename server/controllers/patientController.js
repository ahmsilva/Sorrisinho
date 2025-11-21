import db from '../config/database.js';

// @desc    Listar pacientes do responsável logado
// @route   GET /api/patients
// @access  Private
export const getMyPatients = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [patients] = await db.query(
      'SELECT * FROM patients WHERE user_id = ? AND status = ? ORDER BY nome',
      [userId, 'ATIVO']
    );

    res.status(200).json({
      success: true,
      count: patients.length,
      data: patients
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obter paciente por ID
// @route   GET /api/patients/:id
// @access  Private
export const getPatientById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    let query = 'SELECT * FROM patients WHERE id = ? AND status = ?';
    let params = [id, 'ATIVO'];

    // Se não for admin, só pode ver seus próprios pacientes
    if (req.user.role !== 'ADMIN') {
      query += ' AND user_id = ?';
      params.push(userId);
    }

    const [patients] = await db.query(query, params);

    if (patients.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Paciente não encontrado.'
      });
    }

    res.status(200).json({
      success: true,
      data: patients[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cadastrar novo paciente
// @route   POST /api/patients
// @access  Private
export const createPatient = async (req, res, next) => {
  try {
    const { nome, data_nascimento, genero, cpf, observacoes, alergias } = req.body;
    const userId = req.user.id;

    // Validar campos obrigatórios
    if (!nome || !data_nascimento) {
      return res.status(400).json({
        success: false,
        message: 'Nome e data de nascimento são obrigatórios.'
      });
    }

    // Converter strings vazias em NULL para evitar erro de UNIQUE constraint
    const cpfValue = cpf && cpf.trim() !== '' ? cpf : null;
    const generoValue = genero && genero.trim() !== '' ? genero : null;
    const observacoesValue = observacoes && observacoes.trim() !== '' ? observacoes : null;
    const alergiasValue = alergias && alergias.trim() !== '' ? alergias : null;

    const [result] = await db.query(
      'INSERT INTO patients (nome, data_nascimento, genero, cpf, observacoes, alergias, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [nome, data_nascimento, generoValue, cpfValue, observacoesValue, alergiasValue, userId]
    );

    const [patients] = await db.query(
      'SELECT * FROM patients WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Paciente cadastrado com sucesso!',
      data: patients[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Atualizar paciente
// @route   PUT /api/patients/:id
// @access  Private
export const updatePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nome, data_nascimento, genero, cpf, observacoes, alergias } = req.body;
    const userId = req.user.id;

    // Verificar se o paciente pertence ao usuário (se não for admin)
    if (req.user.role !== 'ADMIN') {
      const [patients] = await db.query(
        'SELECT * FROM patients WHERE id = ? AND user_id = ?',
        [id, userId]
      );

      if (patients.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Paciente não encontrado ou você não tem permissão.'
        });
      }
    }

    // Converter strings vazias em NULL para evitar erro de UNIQUE constraint
    const cpfValue = cpf && cpf.trim() !== '' ? cpf : null;
    const generoValue = genero && genero.trim() !== '' ? genero : null;
    const observacoesValue = observacoes && observacoes.trim() !== '' ? observacoes : null;
    const alergiasValue = alergias && alergias.trim() !== '' ? alergias : null;

    await db.query(
      'UPDATE patients SET nome = ?, data_nascimento = ?, genero = ?, cpf = ?, observacoes = ?, alergias = ? WHERE id = ?',
      [nome, data_nascimento, generoValue, cpfValue, observacoesValue, alergiasValue, id]
    );

    const [patients] = await db.query(
      'SELECT * FROM patients WHERE id = ?',
      [id]
    );

    res.status(200).json({
      success: true,
      message: 'Paciente atualizado com sucesso!',
      data: patients[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Deletar paciente (soft delete)
// @route   DELETE /api/patients/:id
// @access  Private
export const deletePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Verificar se o paciente pertence ao usuário (se não for admin)
    if (req.user.role !== 'ADMIN') {
      const [patients] = await db.query(
        'SELECT * FROM patients WHERE id = ? AND user_id = ?',
        [id, userId]
      );

      if (patients.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Paciente não encontrado ou você não tem permissão.'
        });
      }
    }

    // Soft delete
    await db.query(
      'UPDATE patients SET status = ? WHERE id = ?',
      ['INATIVO', id]
    );

    res.status(200).json({
      success: true,
      message: 'Paciente removido com sucesso!'
    });
  } catch (error) {
    next(error);
  }
};

