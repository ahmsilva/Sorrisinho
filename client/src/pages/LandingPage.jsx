import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  useEffect(() => {
    // Intersection Observer para animações no scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    // Observar todos os elementos com animação
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => {
      observer.observe(el);
    });

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <div className="logo-container">
              <div className="tooth-logo">🦷</div>
              <h1 className="brand-name">Sorrisinho</h1>
            </div>
            
            <h2 className="hero-title">
              Transformando sorrisos,<br />
              simplificando agendas
            </h2>
            
            <p className="hero-description">
              Sistema inteligente de gestão de consultas odontopediátricas.
              Agende consultas de forma prática e sem conflitos de horário.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="btn-hero btn-primary">
                Criar Conta Grátis
              </Link>
              <Link to="/login" className="btn-hero btn-outline">
                Já tenho conta
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Seguro</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Disponível</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">0</span>
                <span className="stat-label">Conflitos</span>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-container">
              <div className="floating-card card-1">
                <div className="card-icon">📅</div>
                <p>Agendamento Online</p>
              </div>
              <div className="floating-card card-2">
                <div className="card-icon">🔒</div>
                <p>100% Seguro</p>
              </div>
              <div className="floating-card card-3">
                <div className="card-icon">⚡</div>
                <p>Sem Conflitos</p>
              </div>
              <div className="hero-illustration">
                <div className="dentist-icon">👩‍⚕️</div>
                <div className="patient-icon">👶</div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Waves */}
        <div className="waves">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path
              fill="rgba(255, 255, 255, 0.1)"
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <h2 className="section-title">Por que escolher o Sorrisinho?</h2>
          <p className="section-subtitle">
            Tecnologia de ponta para facilitar sua vida
          </p>

          <div className="features-grid">
            <div className="feature-card animate-on-scroll">
              <div className="feature-icon">🎯</div>
              <h3>Agenda Centralizada</h3>
              <p>Visualize todos os agendamentos em um só lugar, independente da clínica.</p>
            </div>

            <div className="feature-card animate-on-scroll">
              <div className="feature-icon">⚡</div>
              <h3>Sem Conflitos</h3>
              <p>Sistema inteligente que impede agendamentos duplicados automaticamente.</p>
            </div>

            <div className="feature-card animate-on-scroll">
              <div className="feature-icon">📱</div>
              <h3>100% Responsivo</h3>
              <p>Acesse de qualquer dispositivo: celular, tablet ou computador.</p>
            </div>

            <div className="feature-card animate-on-scroll">
              <div className="feature-icon">🔔</div>
              <h3>Notificações</h3>
              <p>Receba lembretes e confirmações de suas consultas em tempo real.</p>
            </div>

            <div className="feature-card animate-on-scroll">
              <div className="feature-icon">👨‍👩‍👧</div>
              <h3>Gestão Familiar</h3>
              <p>Gerencie as consultas de todos os seus filhos em uma única conta.</p>
            </div>

            <div className="feature-card animate-on-scroll">
              <div className="feature-icon">📊</div>
              <h3>Histórico Completo</h3>
              <p>Acesse todo o histórico de consultas e acompanhe o tratamento.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section" id="how-it-works">
        <div className="container">
          <h2 className="section-title">Como funciona?</h2>
          <p className="section-subtitle">
            Simples, rápido e intuitivo
          </p>

          <div className="steps-container">
            <div className="step animate-on-scroll">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Crie sua conta</h3>
                <p>Cadastre-se gratuitamente em menos de 1 minuto</p>
              </div>
            </div>

            <div className="step-arrow">→</div>

            <div className="step animate-on-scroll">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Cadastre seus filhos</h3>
                <p>Adicione os dados dos pacientes de forma segura</p>
              </div>
            </div>

            <div className="step-arrow">→</div>

            <div className="step animate-on-scroll">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Agende consultas</h3>
                <p>Escolha a clínica, data e horário disponível</p>
              </div>
            </div>

            <div className="step-arrow">→</div>

            <div className="step animate-on-scroll">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Pronto!</h3>
                <p>Receba confirmação e lembretes automáticos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content animate-on-scroll">
            <h2>Pronto para transformar sorrisos?</h2>
            <p>Junte-se a centenas de famílias que já facilitaram seus agendamentos</p>
            <Link to="/register" className="btn-cta">
              Começar Agora - É Grátis! 🚀
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="tooth-logo-small">🦷</div>
                <span>Sorrisinho</span>
              </div>
              <p>Transformando sorrisos, simplificando agendas</p>
            </div>

            <div className="footer-links">
              <div className="footer-column">
                <h4>Produto</h4>
                <a href="#features">Funcionalidades</a>
                <a href="#how-it-works">Como funciona</a>
              </div>

              <div className="footer-column">
                <h4>Empresa</h4>
                <a href="#about">Sobre nós</a>
                <a href="#contact">Contato</a>
              </div>

              <div className="footer-column">
                <h4>Acesso</h4>
                <Link to="/login">Login</Link>
                <Link to="/register">Cadastro</Link>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 Sorrisinho. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
