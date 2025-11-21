-- =====================================================
-- SISTEMA O SORRISINHO - BANCO DE DADOS
-- Gestão de Consultas Odontopediátricas
-- =====================================================

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS o_sorrisinho CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE o_sorrisinho;

-- =====================================================
-- TABELA: users
-- Descrição: Armazena usuários do sistema (Dentista/Admin e Responsáveis)
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    role ENUM('ADMIN', 'RESPONSIBLE') NOT NULL DEFAULT 'RESPONSIBLE',
    cpf VARCHAR(14) UNIQUE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('ATIVO', 'INATIVO') DEFAULT 'ATIVO',
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABELA: patients
-- Descrição: Armazena dados dos pacientes (crianças)
-- =====================================================
CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    data_nascimento DATE NOT NULL,
    genero ENUM('MASCULINO', 'FEMININO', 'OUTRO'),
    cpf VARCHAR(14) UNIQUE,
    observacoes TEXT,
    alergias TEXT,
    user_id INT NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('ATIVO', 'INATIVO') DEFAULT 'ATIVO',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_nome (nome)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABELA: clinics
-- Descrição: Armazena as clínicas onde a dentista atende
-- =====================================================
CREATE TABLE IF NOT EXISTS clinics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    endereco VARCHAR(255) NOT NULL,
    cidade VARCHAR(100),
    estado VARCHAR(2),
    cep VARCHAR(10),
    telefone VARCHAR(20),
    email VARCHAR(100),
    observacoes TEXT,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('ATIVO', 'INATIVO') DEFAULT 'ATIVO',
    INDEX idx_nome (nome),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABELA: availability
-- Descrição: Define a disponibilidade da dentista por clínica e dia da semana
-- =====================================================
CREATE TABLE IF NOT EXISTS availability (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    dia_semana ENUM('SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO', 'DOMINGO') NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fim TIME NOT NULL,
    intervalo_consulta INT DEFAULT 30 COMMENT 'Duração média de cada consulta em minutos',
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('ATIVO', 'INATIVO') DEFAULT 'ATIVO',
    FOREIGN KEY (dentist_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (clinic_id) REFERENCES clinics(id) ON DELETE CASCADE,
    INDEX idx_dentist_clinic (dentist_id, clinic_id),
    INDEX idx_dia_semana (dia_semana),
    UNIQUE KEY unique_availability (dentist_id, clinic_id, dia_semana, hora_inicio)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABELA: appointments
-- Descrição: Armazena os agendamentos de consultas
-- =====================================================
CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    clinic_id INT NOT NULL,
    dentist_id INT NOT NULL,
    data_hora DATETIME NOT NULL,
    data_hora_fim DATETIME NOT NULL,
    tipo_servico ENUM('CONSULTA', 'LIMPEZA', 'AVALIACAO', 'EMERGENCIA', 'RETORNO', 'OUTRO') DEFAULT 'CONSULTA',
    status ENUM('AGENDADO', 'CONFIRMADO', 'CONCLUIDO', 'CANCELADO', 'FALTA') DEFAULT 'AGENDADO',
    pagamento_forma ENUM('DINHEIRO', 'CREDITO', 'DEBITO', 'PIX', 'PENDENTE') DEFAULT 'PENDENTE',
    pagamento_status ENUM('PENDENTE', 'PAGO', 'CANCELADO') DEFAULT 'PENDENTE',
    valor DECIMAL(10, 2),
    observacoes TEXT,
    motivo_cancelamento TEXT,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (clinic_id) REFERENCES clinics(id) ON DELETE CASCADE,
    FOREIGN KEY (dentist_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_patient_id (patient_id),
    INDEX idx_clinic_id (clinic_id),
    INDEX idx_dentist_id (dentist_id),
    INDEX idx_data_hora (data_hora),
    INDEX idx_status (status),
    -- Constraint para evitar agendamentos duplicados no mesmo horário para a mesma dentista
    UNIQUE KEY unique_appointment (dentist_id, data_hora)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABELA: appointment_history
-- Descrição: Histórico de alterações nos agendamentos
-- =====================================================
CREATE TABLE IF NOT EXISTS appointment_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT NOT NULL,
    status_anterior ENUM('AGENDADO', 'CONFIRMADO', 'CONCLUIDO', 'CANCELADO', 'FALTA'),
    status_novo ENUM('AGENDADO', 'CONFIRMADO', 'CONCLUIDO', 'CANCELADO', 'FALTA'),
    observacao TEXT,
    data_alteracao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    alterado_por INT,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE,
    FOREIGN KEY (alterado_por) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_appointment_id (appointment_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- DADOS INICIAIS (SEED)
-- =====================================================

-- Inserir usuário Admin (Dentista)
-- Senha padrão: admin123
-- Hash bcrypt válido gerado com salt rounds 10
INSERT INTO users (nome, email, senha, role, telefone, cpf) VALUES
('Dra. Maria Silva', 'admin@sorrisinho.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN', '(11) 98765-4321', '123.456.789-00');

-- Inserir clínicas de exemplo
INSERT INTO clinics (nome, endereco, cidade, estado, cep, telefone) VALUES
('Clínica Sorrir Kids - Centro', 'Rua das Flores, 123 - Centro', 'São Paulo', 'SP', '01234-567', '(11) 3456-7890'),
('Clínica Dente Feliz - Vila Madalena', 'Av. Paulista, 456 - Vila Madalena', 'São Paulo', 'SP', '01310-100', '(11) 3789-0123'),
('Consultório Infantil - Moema', 'Rua dos Dentistas, 789 - Moema', 'São Paulo', 'SP', '04567-890', '(11) 5678-1234');

-- Inserir disponibilidade de exemplo para a dentista
-- Segunda-feira na Clínica Sorrir Kids
INSERT INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta) VALUES
(1, 1, 'SEGUNDA', '08:00:00', '12:00:00', 30),
(1, 1, 'SEGUNDA', '14:00:00', '18:00:00', 30),
-- Terça-feira na Clínica Dente Feliz
(1, 2, 'TERCA', '09:00:00', '13:00:00', 30),
(1, 2, 'TERCA', '14:00:00', '17:00:00', 30),
-- Quarta-feira na Clínica Sorrir Kids
(1, 1, 'QUARTA', '08:00:00', '12:00:00', 30),
(1, 1, 'QUARTA', '14:00:00', '18:00:00', 30),
-- Quinta-feira no Consultório Infantil
(1, 3, 'QUINTA', '08:00:00', '12:00:00', 30),
(1, 3, 'QUINTA', '14:00:00', '18:00:00', 30),
-- Sexta-feira na Clínica Dente Feliz
(1, 2, 'SEXTA', '08:00:00', '12:00:00', 30);

-- =====================================================
-- VIEWS ÚTEIS
-- =====================================================

-- View: Agendamentos Ativos com Detalhes
CREATE OR REPLACE VIEW v_appointments_detailed AS
SELECT 
    a.id,
    a.data_hora,
    a.data_hora_fim,
    a.tipo_servico,
    a.status,
    a.pagamento_forma,
    a.pagamento_status,
    a.valor,
    p.nome AS paciente_nome,
    p.data_nascimento AS paciente_data_nascimento,
    TIMESTAMPDIFF(YEAR, p.data_nascimento, CURDATE()) AS paciente_idade,
    u.nome AS responsavel_nome,
    u.email AS responsavel_email,
    u.telefone AS responsavel_telefone,
    c.nome AS clinica_nome,
    c.endereco AS clinica_endereco,
    d.nome AS dentista_nome
FROM appointments a
INNER JOIN patients p ON a.patient_id = p.id
INNER JOIN users u ON p.user_id = u.id
INNER JOIN clinics c ON a.clinic_id = c.id
INNER JOIN users d ON a.dentist_id = d.id;

-- View: Disponibilidade da Dentista por Clínica
CREATE OR REPLACE VIEW v_availability_schedule AS
SELECT 
    av.id,
    av.dia_semana,
    av.hora_inicio,
    av.hora_fim,
    av.intervalo_consulta,
    av.status,
    c.nome AS clinica_nome,
    c.endereco AS clinica_endereco,
    d.nome AS dentista_nome
FROM availability av
INNER JOIN clinics c ON av.clinic_id = c.id
INNER JOIN users d ON av.dentist_id = d.id
WHERE av.status = 'ATIVO';

-- =====================================================
-- STORED PROCEDURES
-- =====================================================

DELIMITER //

-- Procedure: Verificar conflito de horário
CREATE PROCEDURE sp_check_appointment_conflict(
    IN p_dentist_id INT,
    IN p_data_hora DATETIME,
    IN p_data_hora_fim DATETIME,
    IN p_appointment_id INT,
    OUT p_has_conflict BOOLEAN
)
BEGIN
    DECLARE conflict_count INT;
    
    SELECT COUNT(*) INTO conflict_count
    FROM appointments
    WHERE dentist_id = p_dentist_id
    AND status NOT IN ('CANCELADO', 'FALTA')
    AND (
        (data_hora <= p_data_hora AND data_hora_fim > p_data_hora) OR
        (data_hora < p_data_hora_fim AND data_hora_fim >= p_data_hora_fim) OR
        (data_hora >= p_data_hora AND data_hora_fim <= p_data_hora_fim)
    )
    AND (p_appointment_id IS NULL OR id != p_appointment_id);
    
    SET p_has_conflict = (conflict_count > 0);
END //

DELIMITER ;

-- =====================================================
-- TRIGGERS
-- =====================================================

DELIMITER //

-- Trigger: Registrar histórico ao atualizar status de agendamento
CREATE TRIGGER trg_appointment_status_history
AFTER UPDATE ON appointments
FOR EACH ROW
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO appointment_history (appointment_id, status_anterior, status_novo, observacao)
        VALUES (NEW.id, OLD.status, NEW.status, CONCAT('Status alterado de ', OLD.status, ' para ', NEW.status));
    END IF;
END //

DELIMITER ;

-- =====================================================
-- ÍNDICES ADICIONAIS PARA PERFORMANCE
-- =====================================================

-- Índice composto para busca de horários disponíveis
CREATE INDEX idx_availability_search ON availability(clinic_id, dia_semana, status);

-- Índice composto para busca de agendamentos por data e clínica
CREATE INDEX idx_appointments_search ON appointments(clinic_id, data_hora, status);

-- Índice para busca de pacientes por responsável
CREATE INDEX idx_patients_by_user ON patients(user_id, status);

-- =====================================================
-- COMENTÁRIOS FINAIS
-- =====================================================
-- Este schema foi projetado para:
-- 1. Evitar conflitos de horário através de constraints únicas
-- 2. Permitir rastreamento completo de histórico
-- 3. Suportar múltiplas clínicas e disponibilidades flexíveis
-- 4. Garantir integridade referencial com foreign keys
-- 5. Otimizar consultas com índices estratégicos
-- =====================================================

