import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    senha: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Limpa o erro quando o usuário começa a digitar
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(formData.email, formData.senha);

    if (result.success) {
      toast.success('Login realizado com sucesso!');
      // Redireciona admin para dashboard, responsável para agendamentos
      const redirectPath = result.data.user.role === 'ADMIN' ? '/app/dashboard' : '/app/appointments';
      navigate(redirectPath);
    } else {
      // Define mensagem de erro específica
      const errorMessage = result.message?.toLowerCase().includes('credenciais') || 
                          result.message?.toLowerCase().includes('senha') ||
                          result.message?.toLowerCase().includes('email')
        ? 'Usuário ou senha inválidos. Verifique suas credenciais.'
        : result.message || 'Erro ao fazer login. Tente novamente.';
      
      setError(errorMessage);
      toast.error(errorMessage);
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-logo">🦷 Sorrisinho</h1>
          <h2>Bem-vindo de volta!</h2>
          <p>Entre com suas credenciais para acessar o sistema</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-input ${error ? 'input-error' : ''}`}
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="seu@email.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha" className="form-label">
              Senha
            </label>
            <input
              type="password"
              id="senha"
              name="senha"
              className={`form-input ${error ? 'input-error' : ''}`}
              value={formData.senha}
              onChange={handleChange}
              required
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Ainda não tem uma conta?{' '}
            <Link to="/register" className="auth-link">
              Cadastre-se aqui
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

