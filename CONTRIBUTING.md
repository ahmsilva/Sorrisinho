# 🤝 Guia de Contribuição - O Sorrisinho

Obrigado por considerar contribuir com o projeto **O Sorrisinho**! Este documento fornece diretrizes para contribuir de forma efetiva.

## 📋 Sumário

- [Como Contribuir](#como-contribuir)
- [Reportar Bugs](#reportar-bugs)
- [Sugerir Melhorias](#sugerir-melhorias)
- [Padrões de Código](#padrões-de-código)
- [Processo de Pull Request](#processo-de-pull-request)

---

## 🚀 Como Contribuir

### 1. Fork o Repositório

Clique no botão "Fork" no canto superior direito do repositório.

### 2. Clone o Fork

```bash
git clone https://github.com/SEU_USUARIO/o-sorrisinho.git
cd o-sorrisinho
```

### 3. Crie uma Branch

```bash
git checkout -b feature/minha-nova-feature
```

Nomeie suas branches de forma descritiva:
- `feature/nome-da-feature` - Para novas funcionalidades
- `fix/nome-do-bug` - Para correções de bugs
- `docs/descricao` - Para documentação
- `refactor/descricao` - Para refatoração de código

### 4. Faça suas Alterações

- Escreva código limpo e legível
- Siga os padrões de código do projeto
- Adicione comentários quando necessário
- Teste suas alterações

### 5. Commit suas Mudanças

```bash
git add .
git commit -m "Add: Nova funcionalidade X"
```

Use prefixos nos commits:
- `Add:` - Nova funcionalidade
- `Fix:` - Correção de bug
- `Update:` - Atualização de funcionalidade existente
- `Refactor:` - Refatoração de código
- `Docs:` - Documentação
- `Style:` - Formatação, CSS
- `Test:` - Testes

### 6. Push para o GitHub

```bash
git push origin feature/minha-nova-feature
```

### 7. Abra um Pull Request

Vá até o repositório original e clique em "New Pull Request".

---

## 🐛 Reportar Bugs

Ao reportar um bug, inclua:

### Informações do Ambiente
- Sistema Operacional
- Versão do Node.js
- Versão do MySQL
- Navegador utilizado

### Descrição do Bug
- O que aconteceu?
- O que você esperava que acontecesse?
- Como reproduzir o erro?

### Screenshots
Se possível, adicione screenshots ou GIFs mostrando o problema.

### Logs
Inclua logs relevantes do console/terminal.

---

## 💡 Sugerir Melhorias

Para sugerir melhorias:

1. Verifique se a sugestão já não foi feita
2. Descreva claramente a melhoria proposta
3. Explique os benefícios
4. Se possível, sugira uma implementação

---

## 📝 Padrões de Código

### JavaScript/React

```javascript
// ✅ BOM
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await api.post('/endpoint', data);
    toast.success('Operação realizada com sucesso!');
  } catch (error) {
    toast.error('Erro ao realizar operação');
  }
};

// ❌ RUIM
const handleSubmit = (e) => {
  e.preventDefault()
  api.post('/endpoint', data).then(response => {
    toast.success('Operação realizada com sucesso!')
  })
}
```

### CSS

```css
/* ✅ BOM - Use variáveis CSS */
.button {
  background-color: var(--primary-color);
  padding: var(--spacing);
  border-radius: var(--radius);
}

/* ❌ RUIM - Valores hardcoded */
.button {
  background-color: #4A90E2;
  padding: 16px;
  border-radius: 8px;
}
```

### Nomeação

- **Componentes React**: PascalCase (`CreateAppointment.jsx`)
- **Funções**: camelCase (`handleSubmit`, `loadData`)
- **Constantes**: UPPER_SNAKE_CASE (`API_URL`, `MAX_RETRIES`)
- **CSS Classes**: kebab-case (`.appointment-card`, `.btn-primary`)

---

## 🔄 Processo de Pull Request

### Checklist antes de submeter

- [ ] Meu código segue os padrões do projeto
- [ ] Testei minhas alterações localmente
- [ ] Não há erros no console
- [ ] Adicionei comentários em código complexo
- [ ] Atualizei a documentação, se necessário
- [ ] Meu PR tem um título descritivo
- [ ] Descrevi minhas mudanças no PR

### Revisão

- Todos os PRs serão revisados
- Podem ser solicitadas alterações
- Seja receptivo a feedback
- Mantenha a discussão profissional e construtiva

---

## 📚 Estrutura de Pastas

Ao adicionar novos arquivos, siga a estrutura:

```
client/src/
├── components/      # Componentes reutilizáveis
├── pages/           # Páginas da aplicação
├── services/        # Serviços de API
├── context/         # Contextos React
└── utils/           # Funções utilitárias

server/
├── controllers/     # Lógica de negócio
├── routes/          # Definição de rotas
├── middleware/      # Middlewares
├── models/          # Modelos (se usar ORM)
└── config/          # Configurações
```

---

## 🧪 Testes

Ao adicionar novas funcionalidades:

1. Teste manualmente todas as funcionalidades
2. Verifique diferentes cenários (success, error, edge cases)
3. Teste em diferentes navegadores
4. Teste responsividade (mobile, tablet, desktop)

---

## 📖 Documentação

Ao adicionar novas features:

- Atualize o `README.md`
- Adicione comentários no código
- Documente novos endpoints na seção de API
- Atualize `INSTALACAO.md` se necessário

---

## ❓ Dúvidas?

Se tiver dúvidas sobre como contribuir:

1. Leia a documentação completa
2. Verifique issues fechados
3. Abra uma issue com sua dúvida

---

**Obrigado por contribuir com O Sorrisinho! 🦷😊**

