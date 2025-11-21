import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import {
  clinicService,
  patientService,
  appointmentService,
} from '../services/api';
import './CreateAppointment.css';

const CreateAppointment = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Bloquear acesso de ADMIN (Dentistas)
  useEffect(() => {
    if (user && user.role === 'ADMIN') {
      toast.error('Dentistas não podem fazer agendamentos. Apenas visualizar.');
      navigate('/app/appointments');
    }
  }, [user, navigate]);

  // Estados para dados
  const [patients, setPatients] = useState([]);
  const [clinics, setClinics] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);

  // Estados do formulário
  const [formData, setFormData] = useState({
    patient_id: '',
    clinic_id: '',
    dentist_id: 1, // ID da dentista padrão (admin)
    date: '',
    data_hora: '',
    tipo_servico: 'CONSULTA',
    pagamento_forma: 'PENDENTE',
    duracao_minutos: 30,
    observacoes: '',
  });

  // Carregar pacientes e clínicas ao montar o componente
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [patientsRes, clinicsRes] = await Promise.all([
        patientService.getAll(),
        clinicService.getAll(),
      ]);

      setPatients(patientsRes.data);
      setClinics(clinicsRes.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      toast.error('Erro ao carregar dados iniciais');
    }
  };

  // Carregar horários disponíveis quando clínica e data forem selecionados
  useEffect(() => {
    if (formData.clinic_id && formData.date) {
      loadAvailableSlots();
    }
  }, [formData.clinic_id, formData.date]);

  const loadAvailableSlots = async () => {
    setLoadingSlots(true);
    try {
      const response = await appointmentService.getAvailableSlots(
        formData.clinic_id,
        formData.dentist_id,
        formData.date
      );

      setAvailableSlots(response.data);

      if (response.data.length === 0) {
        toast.info('Nenhum horário disponível para esta data.');
      }
    } catch (error) {
      console.error('Erro ao carregar horários:', error);
      toast.error('Erro ao buscar horários disponíveis');
      setAvailableSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Limpar horário selecionado se mudar clínica ou data
    if (name === 'clinic_id' || name === 'date') {
      setFormData((prev) => ({ ...prev, data_hora: '' }));
      setAvailableSlots([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validações
    if (!formData.patient_id) {
      toast.error('Selecione um paciente');
      return;
    }

    if (!formData.clinic_id) {
      toast.error('Selecione uma clínica');
      return;
    }

    if (!formData.data_hora) {
      toast.error('Selecione um horário');
      return;
    }

    setLoading(true);

    try {
      // Preparar dados para envio
      const dataToSend = {
        patient_id: parseInt(formData.patient_id),
        clinic_id: parseInt(formData.clinic_id),
        dentist_id: formData.dentist_id,
        data_hora: formData.data_hora,
        duracao_minutos: formData.duracao_minutos,
        tipo_servico: formData.tipo_servico,
        pagamento_forma: formData.pagamento_forma,
        observacoes: formData.observacoes,
      };

      const response = await appointmentService.create(dataToSend);

      if (response.success) {
        toast.success('Agendamento criado com sucesso!');
        navigate('/app/appointments');
      }
    } catch (error) {
      console.error('Erro ao criar agendamento:', error);

      if (error.response?.status === 409) {
        toast.error('Este horário já está ocupado! Por favor, escolha outro.');
      } else {
        toast.error(
          error.response?.data?.message || 'Erro ao criar agendamento'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Função para obter a data mínima (hoje)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Função para obter a data máxima (3 meses à frente)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <div className="create-appointment-page">
      <div className="page-header">
        <h2>📅 Agendar Consulta</h2>
        <p>Preencha os dados abaixo para agendar uma consulta</p>
      </div>

      <div className="appointment-form-container">
        <form onSubmit={handleSubmit} className="appointment-form">
          {/* Seção 1: Informações do Paciente */}
          <div className="form-section">
            <h3 className="section-title">👶 Informações do Paciente</h3>

            <div className="form-group">
              <label htmlFor="patient_id" className="form-label">
                Selecione o Paciente *
              </label>
              <select
                id="patient_id"
                name="patient_id"
                className="form-select"
                value={formData.patient_id}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um paciente</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.nome} -{' '}
                    {new Date(patient.data_nascimento).toLocaleDateString('pt-BR')}
                  </option>
                ))}
              </select>
              {patients.length === 0 && (
                <p className="form-hint">
                  Você ainda não tem pacientes cadastrados.{' '}
                  <a href="/app/patients">Cadastre aqui</a>
                </p>
              )}
            </div>
          </div>

          {/* Seção 2: Clínica e Data */}
          <div className="form-section">
            <h3 className="section-title">🏥 Clínica e Data</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="clinic_id" className="form-label">
                  Clínica *
                </label>
                <select
                  id="clinic_id"
                  name="clinic_id"
                  className="form-select"
                  value={formData.clinic_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecione uma clínica</option>
                  {clinics.map((clinic) => (
                    <option key={clinic.id} value={clinic.id}>
                      {clinic.nome} - {clinic.endereco}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="date" className="form-label">
                  Data *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  className="form-input"
                  value={formData.date}
                  onChange={handleChange}
                  min={getMinDate()}
                  max={getMaxDate()}
                  required
                />
              </div>
            </div>
          </div>

          {/* Seção 3: Horário Disponível */}
          {formData.clinic_id && formData.date && (
            <div className="form-section">
              <h3 className="section-title">🕐 Horário Disponível</h3>

              {loadingSlots ? (
                <div className="loading-container">
                  <div className="spinner"></div>
                  <p>Carregando horários disponíveis...</p>
                </div>
              ) : availableSlots.length > 0 ? (
                <div className="time-slots-grid">
                  {availableSlots.map((slot) => (
                    <label
                      key={slot.data_hora}
                      className={`time-slot ${
                        formData.data_hora === slot.data_hora ? 'selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="data_hora"
                        value={slot.data_hora}
                        checked={formData.data_hora === slot.data_hora}
                        onChange={handleChange}
                        required
                      />
                      <span className="time-slot-label">{slot.horario}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="no-slots-message">
                  <p>😕 Nenhum horário disponível para esta data.</p>
                  <p>Por favor, escolha outra data ou clínica.</p>
                </div>
              )}
            </div>
          )}

          {/* Seção 4: Detalhes da Consulta */}
          <div className="form-section">
            <h3 className="section-title">📋 Detalhes da Consulta</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="tipo_servico" className="form-label">
                  Tipo de Serviço *
                </label>
                <select
                  id="tipo_servico"
                  name="tipo_servico"
                  className="form-select"
                  value={formData.tipo_servico}
                  onChange={handleChange}
                  required
                >
                  <option value="CONSULTA">Consulta</option>
                  <option value="LIMPEZA">Limpeza</option>
                  <option value="AVALIACAO">Avaliação</option>
                  <option value="EMERGENCIA">Emergência</option>
                  <option value="RETORNO">Retorno</option>
                  <option value="OUTRO">Outro</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="pagamento_forma" className="form-label">
                  Forma de Pagamento *
                </label>
                <select
                  id="pagamento_forma"
                  name="pagamento_forma"
                  className="form-select"
                  value={formData.pagamento_forma}
                  onChange={handleChange}
                  required
                >
                  <option value="PENDENTE">Definir Depois</option>
                  <option value="DINHEIRO">💵 Dinheiro</option>
                  <option value="CREDITO">💳 Cartão de Crédito</option>
                  <option value="DEBITO">💳 Cartão de Débito</option>
                  <option value="PIX">📱 PIX</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="observacoes" className="form-label">
                Observações
              </label>
              <textarea
                id="observacoes"
                name="observacoes"
                className="form-textarea"
                value={formData.observacoes}
                onChange={handleChange}
                placeholder="Alguma informação adicional?"
                rows="3"
              ></textarea>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/app/appointments')}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading || !formData.data_hora}
            >
              {loading ? '⏳ Agendando...' : '✅ Confirmar Agendamento'}
            </button>
          </div>
        </form>

        {/* Resumo do Agendamento */}
        {formData.patient_id && formData.clinic_id && formData.data_hora && (
          <div className="appointment-summary">
            <h3>📝 Resumo do Agendamento</h3>
            <div className="summary-item">
              <span className="summary-label">Paciente:</span>
              <span className="summary-value">
                {patients.find((p) => p.id === parseInt(formData.patient_id))
                  ?.nome || '-'}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Clínica:</span>
              <span className="summary-value">
                {clinics.find((c) => c.id === parseInt(formData.clinic_id))
                  ?.nome || '-'}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Data e Hora:</span>
              <span className="summary-value">
                {new Date(formData.data_hora).toLocaleString('pt-BR', {
                  dateStyle: 'full',
                  timeStyle: 'short',
                })}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Tipo:</span>
              <span className="summary-value">{formData.tipo_servico}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Pagamento:</span>
              <span className="summary-value">
                {formData.pagamento_forma === 'PENDENTE'
                  ? 'Definir na consulta'
                  : formData.pagamento_forma}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateAppointment;

