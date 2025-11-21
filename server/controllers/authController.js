import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../config/database.js';

// Gerar token JWT
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      nome: user.nome
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// @desc    Registrar novo usuário (Responsável)
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
  try {
    const { nome, email, senha, telefone, cpf, role } = req.body;

    // Validar campos obrigatórios
    if (!nome || !email || !senha) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, preencha todos os campos obrigatórios.'
      });
    }

    // Validar role
    const userRole = role && ['ADMIN', 'RESPONSIBLE'].includes(role) ? role : 'RESPONSIBLE';

    // Verificar se email já existe
    const [existingUsers] = await db.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Este email já está cadastrado.'
      });
    }

    // Hash da senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(senha, salt);

    // Converter strings vazias em NULL para evitar erro de UNIQUE constraint
    const telefoneValue = telefone && telefone.trim() !== '' ? telefone : null;
    const cpfValue = cpf && cpf.trim() !== '' ? cpf : null;

    // Inserir usuário
    const [result] = await db.query(
      'INSERT INTO users (nome, email, senha, telefone, cpf, role) VALUES (?, ?, ?, ?, ?, ?)',
      [nome, email, hashedPassword, telefoneValue, cpfValue, userRole]
    );

    // Buscar usuário criado
    const [users] = await db.query(
      'SELECT id, nome, email, telefone, role FROM users WHERE id = ?',
      [result.insertId]
    );

    const user = users[0];

    // Gerar token
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'Usuário cadastrado com sucesso!',
      data: {
        user,
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login de usuário
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  try {
    const { email, senha } = req.body;

    // Validar campos
    if (!email || !senha) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, forneça email e senha.'
      });
    }

    // Buscar usuário
    const [users] = await db.query(
      'SELECT * FROM users WHERE email = ? AND status = ?',
      [email, 'ATIVO']
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Credenciais inválidas.'
      });
    }

    const user = users[0];

    // Verificar senha
    const isPasswordValid = await bcrypt.compare(senha, user.senha);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciais inválidas.'
      });
    }

    // Remover senha do objeto
    delete user.senha;

    // Gerar token
    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: 'Login realizado com sucesso!',
      data: {
        user,
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obter dados do usuário logado
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res, next) => {
  try {
    const [users] = await db.query(
      'SELECT id, nome, email, telefone, cpf, role, data_cadastro FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado.'
      });
    }

    res.status(200).json({
      success: true,
      data: users[0]
    });
  } catch (error) {
    next(error);
  }
};

