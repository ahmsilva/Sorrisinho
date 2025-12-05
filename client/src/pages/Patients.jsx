import React, { useState, useEffect } from 'react';
import { patientService } from '../services/api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import './Patients.css';

const Patients = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    data_nascimento: '',
    genero: '',
    cpf: '',
    observacoes: '',
    alergias: '',
  });

  // Texto dinâmico baseado no role
  const patientLabel = user?.role === 'RESPONSIBLE' ? 'Dependente' : 'Paciente';
  const patientsLabel = user?.role === 'RESPONSIBLE' ? 'Dependentes' : 'Pacientes';

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const response = await patientService.getAll();
      setPatients(response.data);
    } catch (error) {
      console.error('Erro ao carregar pacientes:', error);
      toast.error(`Erro ao carregar ${patientsLabel.toLowerCase()}`);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (patient = null) => {
    if (patient) {
      setEditingPatient(patient);
      setFormData({
        nome: patient.nome,
        data_nascimento: patient.data_nascimento.split('T')[0],
        genero: patient.genero || '',
        cpf: patient.cpf || '',
        observacoes: patient.observacoes || '',
        alergias: patient.alergias || '',
      });
    } else {
      setEditingPatient(null);
      setFormData({
        nome: '',
        data_nascimento: '',
        genero: '',
        cpf: '',
        observacoes: '',
        alergias: '',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingPatient(null);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingPatient) {
        await patientService.update(editingPatient.id, formData);
        toast.success(`${patientLabel} atualizado com sucesso!`);
      } else {
        await patientService.create(formData);
        toast.success(`${patientLabel} cadastrado com sucesso!`);
      }

      handleCloseModal();
      loadPatients();
    } catch (error) {
      console.error('Erro ao salvar paciente:', error);
      toast.error(error.response?.data?.message || `Erro ao salvar ${patientLabel.toLowerCase()}`);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Tem certeza que deseja remover este ${patientLabel.toLowerCase()}?`)) {
      return;
    }

    try {
      await patientService.delete(id);
      toast.success(`${patientLabel} removido com sucesso!`);
      loadPatients();
    } catch (error) {
      console.error('Erro ao remover paciente:', error);
      toast.error(`Erro ao remover ${patientLabel.toLowerCase()}`);
    }
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="patients-page">
      <div className="page-header">
        <div>
          <h2>👶 Meus {patientsLabel}</h2>
          <p>Gerencie os dados dos seus {patientsLabel.toLowerCase()}</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          Adicionar {patientLabel}
        </button>
      </div>

      {patients.length > 0 ? (
        <div className="patients-grid">
          {patients.map((patient) => (
            <div key={patient.id} className="patient-card">
              <div className="patient-card-header">
                <div className="patient-avatar">
                  {patient.genero === 'MASCULINO' ? '👦' : '👧'}
                </div>
                <div className="patient-info">
                  <h3 className="patient-name">{patient.nome}</h3>
                  <p className="patient-age">
                    {calculateAge(patient.data_nascimento)} anos
                  </p>
                </div>
              </div>

              <div className="patient-card-body">
                <div className="patient-detail">
                  <span className="detail-label">🎂 Data de Nascimento:</span>
                  <span className="detail-value">
                    {new Date(patient.data_nascimento).toLocaleDateString('pt-BR')}
                  </span>
                </div>

                {patient.genero && (
                  <div className="patient-detail">
                    <span className="detail-label">⚧ Gênero:</span>
                    <span className="detail-value">{patient.genero}</span>
                  </div>
                )}

                {patient.alergias && (
                  <div className="patient-detail">
                    <span className="detail-label">⚠️ Alergias:</span>
                    <span className="detail-value alert">{patient.alergias}</span>
                  </div>
                )}

                {patient.observacoes && (
                  <div className="patient-detail">
                    <span className="detail-label">📝 Observações:</span>
                    <span className="detail-value">{patient.observacoes}</span>
                  </div>
                )}
              </div>

              <div className="patient-card-footer">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => handleOpenModal(patient)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-outline btn-sm btn-danger"
                  onClick={() => handleDelete(patient.id)}
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state card">
          <p>😊 Você ainda não tem {patientsLabel.toLowerCase()} cadastrados.</p>
          <button className="btn btn-primary mt" onClick={() => handleOpenModal()}>
            Cadastrar Primeiro {patientLabel}
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingPatient ? `Editar ${patientLabel}` : `Novo ${patientLabel}`}</h3>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label htmlFor="nome" className="form-label">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  className="form-input"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="data_nascimento" className="form-label">
                    Data de Nascimento *
                  </label>
                  <input
                    type="date"
                    id="data_nascimento"
                    name="data_nascimento"
                    className="form-input"
                    value={formData.data_nascimento}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="genero" className="form-label">
                    Gênero
                  </label>
                  <select
                    id="genero"
                    name="genero"
                    className="form-select"
                    value={formData.genero}
                    onChange={handleChange}
                  >
                    <option value="">Selecione</option>
                    <option value="MASCULINO">Masculino</option>
                    <option value="FEMININO">Feminino</option>
                    <option value="OUTRO">Outro</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="cpf" className="form-label">
                  CPF
                </label>
                <input
                  type="text"
                  id="cpf"
                  name="cpf"
                  className="form-input"
                  value={formData.cpf}
                  onChange={handleChange}
                  placeholder="123.456.789-00"
                />
              </div>

              <div className="form-group">
                <label htmlFor="alergias" className="form-label">
                  Alergias
                </label>
                <textarea
                  id="alergias"
                  name="alergias"
                  className="form-textarea"
                  value={formData.alergias}
                  onChange={handleChange}
                  placeholder="Descreva alergias conhecidas"
                  rows="2"
                ></textarea>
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
                  placeholder="Informações adicionais"
                  rows="3"
                ></textarea>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleCloseModal}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingPatient ? 'Atualizar' : 'Cadastrar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Patients;

