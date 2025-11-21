-- =====================================================
-- DISPONIBILIDADES COMPLETAS PARA TESTES
-- =====================================================
-- Este script insere disponibilidades para:
-- - TODOS os dentistas cadastrados
-- - TODAS as clínicas
-- - TODOS os dias da semana
-- - Horários amplos (08:00-18:00)
-- =====================================================

USE o_sorrisinho;

-- =====================================================
-- LIMPAR DISPONIBILIDADES ANTERIORES (OPCIONAL)
-- =====================================================
-- Descomente a linha abaixo se quiser remover tudo e começar do zero
-- DELETE FROM availability;

-- =====================================================
-- INSERIR DISPONIBILIDADES COMPLETAS
-- =====================================================

-- Variáveis que vamos usar:
-- dentist_id: Pega automaticamente de users WHERE role = 'ADMIN'
-- clinic_id: 1, 2, 3 (todas as clínicas)
-- dia_semana: SEGUNDA, TERCA, QUARTA, QUINTA, SEXTA, SABADO, DOMINGO
-- Horários: 08:00-12:00 (manhã) e 14:00-18:00 (tarde)
-- Intervalo: 30 minutos

-- =====================================================
-- Para cada dentista, inserir em todas as clínicas e dias
-- =====================================================

-- Dentista ID 1 (se existir)
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    1 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '08:00:00' as hora_inicio,
    '12:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 1 AND role = 'ADMIN');

-- Período da tarde para Dentista ID 1
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    1 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '14:00:00' as hora_inicio,
    '18:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 1 AND role = 'ADMIN');

-- =====================================================
-- Dentista ID 2 (se existir)
-- =====================================================
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    2 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '08:00:00' as hora_inicio,
    '12:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 2 AND role = 'ADMIN');

-- Período da tarde para Dentista ID 2
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    2 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '14:00:00' as hora_inicio,
    '18:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 2 AND role = 'ADMIN');

-- =====================================================
-- Dentista ID 3 (se existir)
-- =====================================================
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    3 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '08:00:00' as hora_inicio,
    '12:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 3 AND role = 'ADMIN');

-- Período da tarde para Dentista ID 3
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    3 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '14:00:00' as hora_inicio,
    '18:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 3 AND role = 'ADMIN');

-- =====================================================
-- Dentista ID 4 (se existir)
-- =====================================================
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    4 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '08:00:00' as hora_inicio,
    '12:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 4 AND role = 'ADMIN');

-- Período da tarde para Dentista ID 4
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    4 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '14:00:00' as hora_inicio,
    '18:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 4 AND role = 'ADMIN');

-- =====================================================
-- Dentista ID 5 (se existir)
-- =====================================================
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    5 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '08:00:00' as hora_inicio,
    '12:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 5 AND role = 'ADMIN');

-- Período da tarde para Dentista ID 5
INSERT IGNORE INTO availability (dentist_id, clinic_id, dia_semana, hora_inicio, hora_fim, intervalo_consulta, status)
SELECT 
    5 as dentist_id,
    c.id as clinic_id,
    d.dia as dia_semana,
    '14:00:00' as hora_inicio,
    '18:00:00' as hora_fim,
    30 as intervalo_consulta,
    'ATIVO' as status
FROM 
    clinics c
    CROSS JOIN (
        SELECT 'SEGUNDA' as dia UNION ALL
        SELECT 'TERCA' UNION ALL
        SELECT 'QUARTA' UNION ALL
        SELECT 'QUINTA' UNION ALL
        SELECT 'SEXTA' UNION ALL
        SELECT 'SABADO' UNION ALL
        SELECT 'DOMINGO'
    ) d
WHERE EXISTS (SELECT 1 FROM users WHERE id = 5 AND role = 'ADMIN');

-- =====================================================
-- VERIFICAÇÕES E ESTATÍSTICAS
-- =====================================================

-- Verificar quantos dentistas foram configurados
SELECT 
    '✅ DENTISTAS CONFIGURADOS:' as Status,
    COUNT(DISTINCT dentist_id) as Total_Dentistas
FROM availability;

-- Verificar disponibilidades por dentista
SELECT 
    u.id as Dentist_ID,
    u.nome as Dentista,
    COUNT(*) as Total_Horarios,
    COUNT(DISTINCT clinic_id) as Total_Clinicas,
    COUNT(DISTINCT dia_semana) as Total_Dias
FROM availability av
INNER JOIN users u ON av.dentist_id = u.id
WHERE av.status = 'ATIVO'
GROUP BY u.id, u.nome
ORDER BY u.id;

-- Visualização detalhada (primeiros 20 registros)
SELECT 
    u.nome as Dentista,
    c.nome as Clinica,
    av.dia_semana as Dia,
    av.hora_inicio as Inicio,
    av.hora_fim as Fim,
    av.intervalo_consulta as Intervalo,
    av.status as Status
FROM availability av
INNER JOIN users u ON av.dentist_id = u.id
INNER JOIN clinics c ON av.clinic_id = c.id
WHERE av.status = 'ATIVO'
ORDER BY u.id, c.id, av.dia_semana, av.hora_inicio
LIMIT 20;

-- Resumo geral
SELECT 
    '✅ RESUMO GERAL' as Info,
    CONCAT(
        COUNT(*), ' horários configurados para ',
        COUNT(DISTINCT dentist_id), ' dentista(s) em ',
        COUNT(DISTINCT clinic_id), ' clínica(s)'
    ) as Detalhes
FROM availability
WHERE status = 'ATIVO';

-- =====================================================
-- MENSAGEM FINAL
-- =====================================================
SELECT 
    '✅ CONFIGURAÇÃO COMPLETA!' as Status,
    'Todos os dentistas estão disponíveis em todas as clínicas, todos os dias!' as Mensagem,
    'Horários: 08:00-12:00 (manhã) e 14:00-18:00 (tarde)' as Detalhes,
    'Intervalo: 30 minutos por consulta' as Info;

-- =====================================================
-- 🎉 PRONTO PARA TESTES!
-- =====================================================

