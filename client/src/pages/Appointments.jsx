import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { appointmentService } from '../services/api';
import { toast } from 'react-toastify';
import './Appointments.css';

const Appointments = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const response = await appointmentService.getAll();
      setAppointments(response.data);
    } catch (error) {
      console.error('Erro ao carregar agendamentos:', error);
      toast.error('Erro ao carregar agendamentos');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (id) => {
    if (
      !window.confirm(
        'Tem certeza que deseja cancelar este agendamento?'
      )
    ) {
      return;
    }

    try {
      await appointmentService.cancel(id, 'Cancelado pelo usuário');
      toast.success('Agendamento cancelado com sucesso!');
      loadAppointments();
    } catch (error) {
      console.error('Erro ao cancelar agendamento:', error);
      toast.error('Erro ao cancelar agendamento');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      AGENDADO: 'badge-info',
      CONFIRMADO: 'badge-success',
      CONCLUIDO: 'badge-success',
      CANCELADO: 'badge-error',
      FALTA: 'badge-warning',
    };
    return badges[status] || 'badge-info';
  };

  const filteredAppointments = appointments.filter((appointment) => {
    if (filter === 'ALL') return true;
    if (filter === 'UPCOMING') {
      return (
        new Date(appointment.data_hora) > new Date() &&
        ['AGENDADO', 'CONFIRMADO'].includes(appointment.status)
      );
    }
    if (filter === 'PAST') {
      return (
        new Date(appointment.data_hora) < new Date() ||
        ['CONCLUIDO', 'CANCELADO', 'FALTA'].includes(appointment.status)
      );
    }
    return appointment.status === filter;
  });

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="appointments-page">
      <div className="page-header">
        <div>
          <h2>📅 {user?.role === 'ADMIN' ? 'Agendamentos do Sistema' : 'Meus Agendamentos'}</h2>
          <p>{user?.role === 'ADMIN' ? 'Visualize todas as consultas agendadas' : 'Visualize e gerencie suas consultas'}</p>
        </div>
        {user?.role === 'RESPONSIBLE' && (
          <Link to="/app/appointments/new" className="btn btn-primary">
            Nova Consulta
          </Link>
        )}
      </div>

      {/* Filtros */}
      <div className="filters">
        <button
          className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
          onClick={() => setFilter('ALL')}
        >
          Todos
        </button>
        <button
          className={`filter-btn ${filter === 'UPCOMING' ? 'active' : ''}`}
          onClick={() => setFilter('UPCOMING')}
        >
          Próximos
        </button>
        <button
          className={`filter-btn ${filter === 'PAST' ? 'active' : ''}`}
          onClick={() => setFilter('PAST')}
        >
          Passados
        </button>
        <button
          className={`filter-btn ${filter === 'AGENDADO' ? 'active' : ''}`}
          onClick={() => setFilter('AGENDADO')}
        >
          Agendados
        </button>
        <button
          className={`filter-btn ${filter === 'CONCLUIDO' ? 'active' : ''}`}
          onClick={() => setFilter('CONCLUIDO')}
        >
          Concluídos
        </button>
      </div>

      {/* Lista de Agendamentos */}
      {filteredAppointments.length > 0 ? (
        <div className="appointments-grid">
          {filteredAppointments.map((appointment) => (
            <div key={appointment.id} className="appointment-card">
              <div className="appointment-card-header">
                <span className={`badge ${getStatusBadge(appointment.status)}`}>
                  {appointment.status}
                </span>
                <span className="appointment-id">#{appointment.id}</span>
              </div>

              <div className="appointment-card-body">
                <div className="appointment-info">
                  <div className="info-item">
                    <span className="info-icon">👶</span>
                    <div>
                      <p className="info-label">Paciente</p>
                      <p className="info-value">{appointment.paciente_nome}</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <span className="info-icon">📍</span>
                    <div>
                      <p className="info-label">Clínica</p>
                      <p className="info-value">{appointment.clinica_nome}</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <span className="info-icon">📅</span>
                    <div>
                      <p className="info-label">Data e Hora</p>
                      <p className="info-value">
                        {new Date(appointment.data_hora).toLocaleString(
                          'pt-BR',
                          {
                            dateStyle: 'short',
                            timeStyle: 'short',
                          }
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="info-item">
                    <span className="info-icon">🦷</span>
                    <div>
                      <p className="info-label">Tipo</p>
                      <p className="info-value">{appointment.tipo_servico}</p>
                    </div>
                  </div>

                  {appointment.pagamento_forma !== 'PENDENTE' && (
                    <div className="info-item">
                      <span className="info-icon">💳</span>
                      <div>
                        <p className="info-label">Pagamento</p>
                        <p className="info-value">
                          {appointment.pagamento_forma}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {appointment.observacoes && (
                  <div className="appointment-notes">
                    <p className="notes-label">📝 Observações:</p>
                    <p className="notes-text">{appointment.observacoes}</p>
                  </div>
                )}
              </div>

              <div className="appointment-card-footer">
                {user?.role === 'RESPONSIBLE' &&
                  ['AGENDADO', 'CONFIRMADO'].includes(appointment.status) &&
                  new Date(appointment.data_hora) > new Date() && (
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => handleCancelAppointment(appointment.id)}
                    >
                      Cancelar
                    </button>
                  )}
                {user?.role === 'ADMIN' && (
                  <span className="appointment-badge">
                    {appointment.responsavel_nome}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state card">
          <p>😊 {user?.role === 'ADMIN' ? 'Nenhum agendamento no sistema ainda.' : 'Nenhum agendamento encontrado.'}</p>
          {user?.role === 'RESPONSIBLE' && (
            <Link to="/app/appointments/new" className="btn btn-primary mt">
              Fazer Primeiro Agendamento
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default Appointments;

