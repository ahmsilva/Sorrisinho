import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: '',
    telefone: '',
    cpf: '',
    role: 'RESPONSIBLE', // Padrão: Responsável
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.senha !== formData.confirmarSenha) {
      toast.error('As senhas não coincidem!');
      return;
    }

    if (formData.senha.length < 6) {
      toast.error('A senha deve ter no mínimo 6 caracteres!');
      return;
    }

    setLoading(true);

    const { confirmarSenha, ...dataToSend } = formData;
    const result = await register(dataToSend);

    if (result.success) {
      toast.success('Cadastro realizado com sucesso!');
      navigate('/app/appointments');
    } else {
      toast.error(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-logo">🦷 Sorrisinho</h1>
          <h2>Criar Conta</h2>
          <p>Preencha os dados abaixo para se cadastrar</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="role" className="form-label">
              Tipo de Conta *
            </label>
            <select
              id="role"
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="RESPONSIBLE">👨‍👩‍👧 Responsável (Pais)</option>
              <option value="ADMIN">👩‍⚕️ Dentista</option>
            </select>
            <small className="form-hint" style={{marginTop: '0.5rem', display: 'block', color: '#6b7280'}}>
              {formData.role === 'ADMIN' 
                ? 'Como dentista, você terá acesso ao dashboard e gestão completa' 
                : 'Como responsável, você poderá agendar consultas para seus filhos'}
            </small>
          </div>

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
              placeholder={formData.role === 'ADMIN' ? 'Ex: Dra. Maria Silva' : 'Seu nome completo'}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="seu@email.com"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="telefone" className="form-label">
                Telefone
              </label>
              <input
                type="tel"
                id="telefone"
                name="telefone"
                className="form-input"
                value={formData.telefone}
                onChange={handleChange}
                placeholder="(11) 98765-4321"
              />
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
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="senha" className="form-label">
                Senha *
              </label>
              <input
                type="password"
                id="senha"
                name="senha"
                className="form-input"
                value={formData.senha}
                onChange={handleChange}
                required
                placeholder="Mínimo 6 caracteres"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmarSenha" className="form-label">
                Confirmar Senha *
              </label>
              <input
                type="password"
                id="confirmarSenha"
                name="confirmarSenha"
                className="form-input"
                value={formData.confirmarSenha}
                onChange={handleChange}
                required
                placeholder="Digite a senha novamente"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Já tem uma conta?{' '}
            <Link to="/login" className="auth-link">
              Faça login aqui
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

