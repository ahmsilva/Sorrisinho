import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { appointmentService } from '../services/api';
import { toast } from 'react-toastify';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();

  // Dashboard exclusivo para Admin (Dentista)
  if (user && user.role !== 'ADMIN') {
    return <Navigate to="/app/appointments" replace />;
  }
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    proximos: 0,
    concluidos: 0,
    cancelados: 0,
  });

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const response = await appointmentService.getAll();
      const allAppointments = response.data;

      setAppointments(allAppointments);

      // Calcular estatísticas
      const now = new Date();
      setStats({
        total: allAppointments.length,
        proximos: allAppointments.filter(
          (a) => new Date(a.data_hora) > now && a.status === 'AGENDADO'
        ).length,
        concluidos: allAppointments.filter((a) => a.status === 'CONCLUIDO')
          .length,
        cancelados: allAppointments.filter((a) => a.status === 'CANCELADO')
          .length,
      });
    } catch (error) {
      console.error('Erro ao carregar agendamentos:', error);
      toast.error('Erro ao carregar agendamentos');
    } finally {
      setLoading(false);
    }
  };

  // Filtrar próximos agendamentos
  const upcomingAppointments = appointments
    .filter(
      (a) =>
        new Date(a.data_hora) > new Date() &&
        ['AGENDADO', 'CONFIRMADO'].includes(a.status)
    )
    .sort((a, b) => new Date(a.data_hora) - new Date(b.data_hora))
    .slice(0, 5);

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

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h2>Olá, {user?.nome}! 👋</h2>
          <p>Bem-vindo(a) ao painel administrativo do Sorrisinho</p>
        </div>
      </div>

      {/* Cards de Estatísticas */}
      <div className="stats-grid">
        <div className="stat-card stat-total">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total de Consultas</h3>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>

        <div className="stat-card stat-upcoming">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>Próximas Consultas</h3>
            <p className="stat-value">{stats.proximos}</p>
          </div>
        </div>

        <div className="stat-card stat-completed">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Concluídas</h3>
            <p className="stat-value">{stats.concluidos}</p>
          </div>
        </div>

        <div className="stat-card stat-cancelled">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <h3>Canceladas</h3>
            <p className="stat-value">{stats.cancelados}</p>
          </div>
        </div>
      </div>

      {/* Próximas Consultas */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">📆 Próximas Consultas</h3>
          <Link to="/app/appointments" className="btn btn-outline btn-sm">
            Ver Todas
          </Link>
        </div>

        {upcomingAppointments.length > 0 ? (
          <div className="appointments-list">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="appointment-item">
                <div className="appointment-date">
                  <div className="date-day">
                    {new Date(appointment.data_hora).getDate()}
                  </div>
                  <div className="date-month">
                    {new Date(appointment.data_hora).toLocaleDateString(
                      'pt-BR',
                      { month: 'short' }
                    )}
                  </div>
                </div>

                <div className="appointment-details">
                  <h4 className="appointment-patient">
                    {appointment.paciente_nome}
                  </h4>
                  <p className="appointment-clinic">
                    📍 {appointment.clinica_nome}
                  </p>
                  <p className="appointment-time">
                    🕐{' '}
                    {new Date(appointment.data_hora).toLocaleTimeString(
                      'pt-BR',
                      { hour: '2-digit', minute: '2-digit' }
                    )}
                  </p>
                </div>

                <div className="appointment-status">
                  <span className={`badge ${getStatusBadge(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>😊 Você não tem consultas agendadas.</p>
            <p className="mt">Os responsáveis podem agendar consultas através do sistema.</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>⚡ Ações Rápidas</h3>
        <div className="actions-grid">
          <Link to="/app/appointments" className="action-card">
            <div className="action-icon">📋</div>
            <h4>Ver Todas as Consultas</h4>
            <p>Visualize todos os agendamentos</p>
          </Link>

          <div className="action-card" style={{opacity: 0.6, cursor: 'not-allowed'}}>
            <div className="action-icon">⚙️</div>
            <h4>Gerenciar Disponibilidade</h4>
            <p>Em desenvolvimento</p>
          </div>

          <div className="action-card" style={{opacity: 0.6, cursor: 'not-allowed'}}>
            <div className="action-icon">👥</div>
            <h4>Ver Pacientes</h4>
            <p>Em desenvolvimento</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

