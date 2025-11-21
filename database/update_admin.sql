-- =====================================================
-- ATUALIZAÇÃO: Corrigir credenciais do Admin
-- Execute este script no MySQL Workbench ou terminal
-- =====================================================

USE o_sorrisinho;

-- Atualizar email e senha do admin
-- Nova senha: admin123 (hash bcrypt correto)
-- Novo email: admin@sorrisinho.com
UPDATE users 
SET 
    email = 'admin@sorrisinho.com',
    senha = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'
WHERE role = 'ADMIN';

-- Verificar atualização
SELECT id, nome, email, role, data_cadastro 
FROM users 
WHERE role = 'ADMIN';

-- =====================================================
-- CREDENCIAIS ATUALIZADAS:
-- Email: admin@sorrisinho.com
-- Senha: admin123
-- =====================================================

