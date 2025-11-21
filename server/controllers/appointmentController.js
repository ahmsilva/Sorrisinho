import db from '../config/database.js';

// ====================================================================
// LÓGICA ANTI-DUPLICAÇÃO DE AGENDAMENTOS
// ====================================================================

/**
 * Verifica se existe conflito de horário para a dentista
 * Esta função é CRÍTICA para evitar agendamentos duplicados
 */
const checkAppointmentConflict = async (dentistId, dataHora, dataHoraFim, appointmentId = null) => {
  try {
    let query = `
      SELECT * FROM appointments 
      WHERE dentist_id = ? 
      AND status NOT IN ('CANCELADO', 'FALTA')
      AND (
        (data_hora <= ? AND data_hora_fim > ?) OR
        (data_hora < ? AND data_hora_fim >= ?) OR
        (data_hora >= ? AND data_hora_fim <= ?)
      )
    `;

    const params = [dentistId, dataHora, dataHora, dataHoraFim, dataHoraFim, dataHora, dataHoraFim];

    // Se for atualização, excluir o próprio agendamento da verificação
    if (appointmentId) {
      query += ' AND id != ?';
      params.push(appointmentId);
    }

    const [conflicts] = await db.query(query, params);

    return {
      hasConflict: conflicts.length > 0,
      conflicts: conflicts
    };
  } catch (error) {
    console.error('Erro ao verificar conflito:', error);
    throw error;
  }
};

/**
 * Verifica se o horário está dentro da disponibilidade da dentista
 */
const checkAvailability = async (dentistId, clinicId, dataHora) => {
  try {
    const date = new Date(dataHora);
    const dayOfWeek = ['DOMINGO', 'SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO'][date.getDay()];
    const time = date.toTimeString().split(' ')[0].substring(0, 5); // HH:MM

    const [availability] = await db.query(
      `SELECT * FROM availability 
       WHERE dentist_id = ? 
       AND clinic_id = ? 
       AND dia_semana = ? 
       AND hora_inicio <= ? 
       AND hora_fim > ?
       AND status = 'ATIVO'`,
      [dentistId, clinicId, dayOfWeek, time, time]
    );

    return availability.length > 0;
  } catch (error) {
    console.error('Erro ao verificar disponibilidade:', error);
    throw error;
  }
};

// ====================================================================
// ENDPOINTS DO CONTROLLER
// ====================================================================

// @desc    Listar todos os agendamentos
// @route   GET /api/appointments
// @access  Private
export const getAllAppointments = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    let query = `
      SELECT 
        a.*,
        p.nome as paciente_nome,
        p.data_nascimento as paciente_data_nascimento,
        c.nome as clinica_nome,
        c.endereco as clinica_endereco,
        u.nome as responsavel_nome,
        u.telefone as responsavel_telefone
      FROM appointments a
      INNER JOIN patients p ON a.patient_id = p.id
      INNER JOIN clinics c ON a.clinic_id = c.id
      INNER JOIN users u ON p.user_id = u.id
    `;

    let params = [];

    // Se for RESPONSIBLE, mostrar apenas seus agendamentos
    if (userRole === 'RESPONSIBLE') {
      query += ' WHERE p.user_id = ?';
      params.push(userId);
    }

    query += ' ORDER BY a.data_hora DESC';

    const [appointments] = await db.query(query, params);

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obter agendamento por ID
// @route   GET /api/appointments/:id
// @access  Private
export const getAppointmentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;

    let query = `
      SELECT 
        a.*,
        p.nome as paciente_nome,
        p.data_nascimento as paciente_data_nascimento,
        c.nome as clinica_nome,
        c.endereco as clinica_endereco,
        u.nome as responsavel_nome,
        u.email as responsavel_email,
        u.telefone as responsavel_telefone
      FROM appointments a
      INNER JOIN patients p ON a.patient_id = p.id
      INNER JOIN clinics c ON a.clinic_id = c.id
      INNER JOIN users u ON p.user_id = u.id
      WHERE a.id = ?
    `;

    let params = [id];

    // Se for RESPONSIBLE, só pode ver seus próprios agendamentos
    if (userRole === 'RESPONSIBLE') {
      query += ' AND p.user_id = ?';
      params.push(userId);
    }

    const [appointments] = await db.query(query, params);

    if (appointments.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Agendamento não encontrado.'
      });
    }

    res.status(200).json({
      success: true,
      data: appointments[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Criar novo agendamento (COM VALIDAÇÃO ANTI-DUPLICAÇÃO)
// @route   POST /api/appointments
// @access  Private
export const createAppointment = async (req, res, next) => {
  try {
    const {
      patient_id,
      clinic_id,
      dentist_id,
      data_hora,
      duracao_minutos = 30,
      tipo_servico,
      pagamento_forma,
      observacoes
    } = req.body;

    // Validar campos obrigatórios
    if (!patient_id || !clinic_id || !dentist_id || !data_hora) {
      return res.status(400).json({
        success: false,
        message: 'Campos obrigatórios: patient_id, clinic_id, dentist_id, data_hora'
      });
    }

    // Validar se o paciente pertence ao responsável (se não for admin)
    if (req.user.role === 'RESPONSIBLE') {
      const [patients] = await db.query(
        'SELECT * FROM patients WHERE id = ? AND user_id = ?',
        [patient_id, req.user.id]
      );

      if (patients.length === 0) {
        return res.status(403).json({
          success: false,
          message: 'Você não tem permissão para agendar para este paciente.'
        });
      }
    }

    // Calcular horário de término
    const dataHoraDate = new Date(data_hora);
    const dataHoraFim = new Date(dataHoraDate.getTime() + duracao_minutos * 60000);

    // VALIDAÇÃO 1: Verificar se já passou a data/hora
    if (dataHoraDate < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Não é possível agendar em uma data/hora passada.'
      });
    }

    // VALIDAÇÃO 2: Verificar disponibilidade da dentista nesta clínica e horário
    const isAvailable = await checkAvailability(dentist_id, clinic_id, data_hora);
    if (!isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'A dentista não está disponível neste horário e clínica.'
      });
    }

    // VALIDAÇÃO 3: Verificar conflito de horário (CRÍTICO - ANTI-DUPLICAÇÃO)
    const { hasConflict, conflicts } = await checkAppointmentConflict(
      dentist_id,
      data_hora,
      dataHoraFim.toISOString().slice(0, 19).replace('T', ' ')
    );

    if (hasConflict) {
      return res.status(409).json({
        success: false,
        message: 'Conflito de horário! Já existe um agendamento neste horário.',
        conflicts: conflicts.map(c => ({
          id: c.id,
          data_hora: c.data_hora,
          data_hora_fim: c.data_hora_fim,
          clinic_id: c.clinic_id
        }))
      });
    }

    // Inserir agendamento
    const [result] = await db.query(
      `INSERT INTO appointments 
       (patient_id, clinic_id, dentist_id, data_hora, data_hora_fim, tipo_servico, pagamento_forma, observacoes) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        patient_id,
        clinic_id,
        dentist_id,
        data_hora,
        dataHoraFim.toISOString().slice(0, 19).replace('T', ' '),
        tipo_servico,
        pagamento_forma,
        observacoes
      ]
    );

    // Buscar agendamento criado com detalhes
    const [appointments] = await db.query(
      `SELECT 
        a.*,
        p.nome as paciente_nome,
        c.nome as clinica_nome,
        c.endereco as clinica_endereco
      FROM appointments a
      INNER JOIN patients p ON a.patient_id = p.id
      INNER JOIN clinics c ON a.clinic_id = c.id
      WHERE a.id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Agendamento criado com sucesso!',
      data: appointments[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Atualizar agendamento
// @route   PUT /api/appointments/:id
// @access  Private
export const updateAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      data_hora,
      duracao_minutos = 30,
      tipo_servico,
      status,
      pagamento_forma,
      pagamento_status,
      valor,
      observacoes,
      motivo_cancelamento
    } = req.body;

    // Verificar se o agendamento existe
    const [existingAppointments] = await db.query(
      'SELECT * FROM appointments WHERE id = ?',
      [id]
    );

    if (existingAppointments.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Agendamento não encontrado.'
      });
    }

    const appointment = existingAppointments[0];

    // Se mudar data/hora, validar conflito
    if (data_hora && data_hora !== appointment.data_hora) {
      const dataHoraDate = new Date(data_hora);
      const dataHoraFim = new Date(dataHoraDate.getTime() + duracao_minutos * 60000);

      // Verificar conflito
      const { hasConflict, conflicts } = await checkAppointmentConflict(
        appointment.dentist_id,
        data_hora,
        dataHoraFim.toISOString().slice(0, 19).replace('T', ' '),
        id
      );

      if (hasConflict) {
        return res.status(409).json({
          success: false,
          message: 'Conflito de horário! Já existe um agendamento neste horário.',
          conflicts
        });
      }

      // Atualizar com nova data
      await db.query(
        `UPDATE appointments 
         SET data_hora = ?, data_hora_fim = ?, tipo_servico = ?, status = ?, 
             pagamento_forma = ?, pagamento_status = ?, valor = ?, observacoes = ?, motivo_cancelamento = ?
         WHERE id = ?`,
        [
          data_hora,
          dataHoraFim.toISOString().slice(0, 19).replace('T', ' '),
          tipo_servico || appointment.tipo_servico,
          status || appointment.status,
          pagamento_forma || appointment.pagamento_forma,
          pagamento_status || appointment.pagamento_status,
          valor || appointment.valor,
          observacoes || appointment.observacoes,
          motivo_cancelamento,
          id
        ]
      );
    } else {
      // Atualizar sem mudar data
      await db.query(
        `UPDATE appointments 
         SET tipo_servico = ?, status = ?, pagamento_forma = ?, pagamento_status = ?, 
             valor = ?, observacoes = ?, motivo_cancelamento = ?
         WHERE id = ?`,
        [
          tipo_servico || appointment.tipo_servico,
          status || appointment.status,
          pagamento_forma || appointment.pagamento_forma,
          pagamento_status || appointment.pagamento_status,
          valor || appointment.valor,
          observacoes || appointment.observacoes,
          motivo_cancelamento,
          id
        ]
      );
    }

    // Buscar agendamento atualizado
    const [updatedAppointments] = await db.query(
      `SELECT 
        a.*,
        p.nome as paciente_nome,
        c.nome as clinica_nome
      FROM appointments a
      INNER JOIN patients p ON a.patient_id = p.id
      INNER JOIN clinics c ON a.clinic_id = c.id
      WHERE a.id = ?`,
      [id]
    );

    res.status(200).json({
      success: true,
      message: 'Agendamento atualizado com sucesso!',
      data: updatedAppointments[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancelar agendamento
// @route   DELETE /api/appointments/:id
// @access  Private
export const cancelAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { motivo_cancelamento } = req.body;

    await db.query(
      'UPDATE appointments SET status = ?, motivo_cancelamento = ? WHERE id = ?',
      ['CANCELADO', motivo_cancelamento, id]
    );

    res.status(200).json({
      success: true,
      message: 'Agendamento cancelado com sucesso!'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obter horários disponíveis para agendamento
// @route   GET /api/appointments/available-slots
// @access  Private
export const getAvailableSlots = async (req, res, next) => {
  try {
    const { clinic_id, dentist_id, date } = req.query;

    if (!clinic_id || !dentist_id || !date) {
      return res.status(400).json({
        success: false,
        message: 'Parâmetros obrigatórios: clinic_id, dentist_id, date (YYYY-MM-DD)'
      });
    }

    // Obter dia da semana
    const targetDate = new Date(date);
    const dayOfWeek = ['DOMINGO', 'SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO'][targetDate.getDay()];

    // Buscar disponibilidade da dentista
    const [availability] = await db.query(
      `SELECT * FROM availability 
       WHERE dentist_id = ? AND clinic_id = ? AND dia_semana = ? AND status = 'ATIVO'`,
      [dentist_id, clinic_id, dayOfWeek]
    );

    if (availability.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'Dentista não disponível neste dia.',
        data: []
      });
    }

    // Buscar agendamentos já existentes
    const [existingAppointments] = await db.query(
      `SELECT data_hora, data_hora_fim FROM appointments 
       WHERE dentist_id = ? AND DATE(data_hora) = ? AND status NOT IN ('CANCELADO', 'FALTA')`,
      [dentist_id, date]
    );

    // Gerar slots disponíveis
    const availableSlots = [];

    for (const avail of availability) {
      const startTime = avail.hora_inicio;
      const endTime = avail.hora_fim;
      const interval = avail.intervalo_consulta;

      let currentTime = startTime;

      while (currentTime < endTime) {
        const slotStart = `${date} ${currentTime}`;
        const slotStartDate = new Date(slotStart);
        const slotEndDate = new Date(slotStartDate.getTime() + interval * 60000);

        // Verificar se o slot está ocupado
        const isOccupied = existingAppointments.some(app => {
          const appStart = new Date(app.data_hora);
          const appEnd = new Date(app.data_hora_fim);
          return (slotStartDate >= appStart && slotStartDate < appEnd) ||
                 (slotEndDate > appStart && slotEndDate <= appEnd);
        });

        if (!isOccupied && slotStartDate > new Date()) {
          availableSlots.push({
            data_hora: slotStart,
            horario: currentTime
          });
        }

        // Próximo slot
        const [hours, minutes] = currentTime.split(':').map(Number);
        const totalMinutes = hours * 60 + minutes + interval;
        const nextHours = Math.floor(totalMinutes / 60);
        const nextMinutes = totalMinutes % 60;
        currentTime = `${String(nextHours).padStart(2, '0')}:${String(nextMinutes).padStart(2, '0')}:00`;
      }
    }

    res.status(200).json({
      success: true,
      count: availableSlots.length,
      data: availableSlots
    });
  } catch (error) {
    next(error);
  }
};

