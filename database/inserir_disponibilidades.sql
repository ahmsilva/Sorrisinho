-- =====================================================
-- INSERIR DISPONIBILIDADES PARA DENTISTAS
-- Execute este script para adicionar horários para seus dentistas
-- =====================================================

USE o_sorrisinho;

-- =====================================================
-- VERIFICAR DENTISTAS CADASTRADOS
-- =====================================================
SELECT id, nome, email FROM users WHERE role = 'ADMIN';

-- =====================================================
-- INSERIR DISPONIBILIDADES
-- Ajuste o dentist_id conforme necessário
-- =====================================================

-- IMPORTANTE: Troque o número 1 pelo ID do seu dentista
-- Você pode descobrir o ID executando a query acima

-- Exemplo para dentist_id = 1
-- Segunda-feira - Clínica 1
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta) VALUES
(1, 1, 'SEGUNDA', '08:00:00', '12:00:00', 30),
(1, 1, 'SEGUNDA', '14:00:00', '18:00:00', 30);

-- Terça-feira - Clínica 2
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta) VALUES
(1, 2, 'TERCA', '09:00:00', '13:00:00', 30),
(1, 2, 'TERCA', '14:00:00', '17:00:00', 30);

-- Quarta-feira - Clínica 1
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta) VALUES
(1, 1, 'QUARTA', '08:00:00', '12:00:00', 30),
(1, 1, 'QUARTA', '14:00:00', '18:00:00', 30);

-- Quinta-feira - Clínica 3
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta) VALUES
(1, 3, 'QUINTA', '08:00:00', '12:00:00', 30),
(1, 3, 'QUINTA', '14:00:00', '18:00:00', 30);

-- Sexta-feira - Clínica 2
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta) VALUES
(1, 2, 'SEXTA', '08:00:00', '12:00:00', 30),
(1, 2, 'SEXTA', '14:00:00', '17:00:00', 30);

-- =====================================================
-- Se você tem OUTRO dentista (exemplo: ID = 2)
-- Copie e cole este bloco mudando o número
-- =====================================================

-- Exemplo para dentist_id = 2
-- Segunda-feira - Clínica 1
-- INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta) VALUES
-- (2, 1, 'SEGUNDA', '08:00:00', '12:00:00', 30),
-- (2, 1, 'SEGUNDA', '14:00:00', '18:00:00', 30);
-- ... etc

-- =====================================================
-- VERIFICAR SE FOI INSERIDO
-- =====================================================
SELECT 
    av.dentist_id,
    u.nome as dentista,
    c.nome as clinica,
    av.dia_semana,
    av.hora_inicio,
    av.hora_fim,
    av.intervalo_consulta
FROM availability av
INNER JOIN users u ON av.dentist_id = u.id
INNER JOIN clinics c ON av.clinic_id = c.id
WHERE av.status = 'ATIVO'
ORDER BY av.dentist_id, av.dia_semana, av.hora_inicio;

