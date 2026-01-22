# 🌸 SkinGlow - Sua Rotina de Skincare Personalizada

Bem-vinda ao **SkinGlow**! Um site moderno, responsivo e feminino desenvolvido com React que ajuda mulheres a descobrir e gerenciar sua rotina de cuidados com a pele de forma personalizada.

## ✨ Características Principais

### 🎯 Funcionalidades
- **Página Inicial (Home)**: Apresentação atrativa com call-to-action para iniciar
- **Sistema de Autenticação**: Login e cadastro com validação básica
- **Questionário Inteligente (Wizard)**: 6 perguntas para análise de pele com barra de progresso
- **Análise Personalizada**: Geração automática de rotina baseada nas respostas
- **Rotina Customizada**: Separada em manhã e noite com produtos recomendados
- **Conselhos Gerais**: Dicas específicas para cada tipo de pele

### 🎨 Design
- **Cores Suaves e Femininas**: Rosa claro, Nude, Lilás, Verde suave
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Moderno e Clean**: Interface intuitiva e acolhedora
- **Animações Suaves**: Transições fluidas com Framer Motion
- **Design System**: Componentes reutilizáveis bem estruturados

## 🛠️ Stack Tecnológico

```json
{
  "frontend": "React 18.2.0",
  "buildTool": "Vite 6.3.6",
  "routing": "React Router v6",
  "animations": "Framer Motion",
  "styling": "CSS Modules",
  "stateManagement": "React Hooks (useState, useContext)"
}
```

## 📁 Estrutura do Projeto

```
src/
├── components/              # Componentes reutilizáveis
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Header.jsx
│   ├── Input.jsx
│   └── ProgressBar.jsx
│
├── pages/                   # Páginas principais
│   ├── Home.jsx            # Página inicial
│   ├── Auth.jsx            # Login e cadastro
│   ├── Quiz.jsx            # Questionário
│   └── Results.jsx         # Resultados da análise
│
├── context/                # Context API
│   ├── AuthContext.jsx     # Gerenciamento de autenticação
│   └── QuizContext.jsx     # Gerenciamento do quiz
│
├── data/                   # Dados e configurações
│   ├── quizData.js        # Perguntas do questionário
│   └── skinAnalysisLogic.js # Lógica de análise de pele
│
├── styles/                 # Estilos CSS Modules
│   ├── global.css         # Estilos globais
│   ├── Button.module.css
│   ├── Card.module.css
│   ├── Input.module.css
│   ├── Header.module.css
│   ├── ProgressBar.module.css
│   ├── Home.module.css
│   ├── Auth.module.css
│   ├── Quiz.module.css
│   └── Results.module.css
│
└── App.jsx                # Componente raiz com routing
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+ instalado
- npm ou yarn

### Instalação

```bash
# 1. Clone o repositório
cd /workspaces/codespaces-react

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

O site estará disponível em `http://localhost:3002`

### Build para produção

```bash
npm run build
```

## 📖 Fluxo do Usuário

```
🏠 Home
  ├─→ Botão "Começar Agora" / "Criar Conta"
  │
🔐 Auth (Login/Cadastro)
  ├─→ Email + Senha
  ├─→ Validação básica
  ├─→ Simulação de autenticação
  │
❓ Quiz (6 etapas)
  ├─→ Tipo de pele
  ├─→ Acne
  ├─→ Manchas
  ├─→ Sensibilidade
  ├─→ Rotina atual
  ├─→ Faixa etária
  │
✅ Results (Análise e Rotina)
  ├─→ Tipo de pele identificado
  ├─→ Rotina Matinal (4 passos)
  ├─→ Rotina Noturna (3 passos)
  ├─→ Conselhos gerais
  └─→ Recomendações
```

## 🧠 Lógica de Análise

### Tipos de Pele Identificados
- **Oleosa** (🔆): Brilho e poros dilatados
- **Seca** (🏜️): Ressecamento e descamação
- **Mista** (⚖️): Oleosa e seca em diferentes áreas
- **Normal** (✨): Equilibrada
- **Sensível** (🌸): Reativa a produtos

### Preocupações Secundárias
- Acne e espinhas
- Manchas e hiperpigmentação

### Produtos Recomendados por Etapa
1. **Limpeza**: Adaptada ao tipo de pele
2. **Tratamento**: Focado nas preocupações
3. **Hidratação**: Nível adequado para o tipo
4. **Protetor Solar**: ☀️ (apenas manhã)
5. **Máscara**: 🌙 (apenas noite)

## 🎨 Paleta de Cores

```css
Primary: #d4a5d4    /* Rosa Lilás */
Primary Dark: #c794c7
Secondary: #f5e6e3  /* Bege Suave */
Accent: #e8d5c4    /* Nude */
Light Pink: #fce4ec
Nude: #f5d5c0
Soft Green: #d4e8d4
Soft Purple: #e8d4f0
```

## 🔐 Autenticação (Simulada)

O projeto usa simulação de autenticação com Context API:

```javascript
// Requisitos de validação:
- Email: deve ser válido
- Senha: mínimo 6 caracteres
- Os dados são armazenados no contexto (não persiste no localStorage)
```

## 📱 Responsividade

- **Desktop**: Layout full com 2 colunas onde apropriado
- **Tablet**: Transição fluida com ajuste de fontes
- **Mobile**: Layout single column com elementos otimizados

Pontos de quebra:
- Máximo 768px para mobile

## 🚀 Features Implementados

✅ React Hooks (useState, useContext)
✅ React Router v6 com navegação
✅ Context API para estado global
✅ Componentes funcionais reutilizáveis
✅ CSS Modules bem organizado
✅ Animações Framer Motion
✅ Validação de formulários
✅ Lógica de análise de pele
✅ Design responsivo
✅ Tema feminino e acolhedor

## 🎯 Diferenciais

- 🌸 **Linguagem Acolhedora**: Mensagens gentis e motivadoras
- ✨ **Animações Suaves**: Transições fluidas entre páginas
- 📊 **Análise Inteligente**: Lógica bem pensada de recomendações
- 🎨 **Design Consistente**: Cores harmônicas e fontes legíveis
- 📱 **Mobile First**: Pensado em experiência mobile desde o início
- ♿ **Acessibilidade**: Cores contrastantes e labels adequados

## 🔄 Estados Gerenciados

### AuthContext
- `user`: Dados do usuário autenticado
- `isAuthenticated`: Status de autenticação
- `login()`: Função para login
- `signup()`: Função para cadastro
- `logout()`: Função para logout

### QuizContext
- `answers`: Respostas do quiz
- `skinAnalysis`: Análise completa da pele
- `updateAnswer()`: Atualiza resposta
- `resetAnswers()`: Reseta todas as respostas
- `setSkinAnalysisData()`: Armazena análise

## 💡 Melhorias Futuras

- [ ] Backend real com banco de dados
- [ ] Persistência de dados com localStorage/sessionStorage
- [ ] Histórico de análises
- [ ] Integração com e-commerce real
- [ ] Notificações por email
- [ ] Dark mode
- [ ] Múltiplos idiomas
- [ ] Progressive Web App (PWA)
- [ ] Analytics e tracking

## 📝 Licença

Este projeto foi desenvolvido como demonstração educacional.

---

**SkinGlow** - Sua jornada para uma pele mais saudável começa aqui! ✨

Para suporte ou feedback, abra uma issue no repositório.
