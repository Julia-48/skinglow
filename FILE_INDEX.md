# 📑 Índice Completo - SkinGlow

## 📚 Documentação

### 🚀 Para Começar
- [**QUICKSTART.md**](./QUICKSTART.md) - 30 segundos para começar
- [**SKINGLOW_README.md**](./SKINGLOW_README.md) - Documentação completa do projeto

### 👨‍💻 Para Desenvolvedores
- [**DEVELOPMENT_GUIDE.md**](./DEVELOPMENT_GUIDE.md) - Guia de desenvolvimento
- [**PROJECT_SUMMARY.md**](./PROJECT_SUMMARY.md) - Sumário técnico do projeto
- [**CHANGELOG.md**](./CHANGELOG.md) - Histórico de versões

### 🚀 Para Deploy
- [**DEPLOYMENT_GUIDE.md**](./DEPLOYMENT_GUIDE.md) - Guia de deployment
- [**.env.example**](./.env.example) - Variáveis de ambiente

---

## 🗂️ Estrutura de Arquivos

```
/workspaces/codespaces-react/
│
├── 📁 src/
│   ├── 📁 components/                 # Componentes reutilizáveis
│   │   ├── Button.jsx                 # Botão com variantes
│   │   ├── Card.jsx                   # Card com hover
│   │   ├── Footer.jsx                 # Rodapé
│   │   ├── Header.jsx                 # Cabeçalho sticky
│   │   ├── Input.jsx                  # Input com validação
│   │   └── ProgressBar.jsx            # Barra de progresso
│   │
│   ├── 📁 pages/                      # Páginas principais
│   │   ├── Auth.jsx                   # Login e cadastro
│   │   ├── Home.jsx                   # Página inicial
│   │   ├── Quiz.jsx                   # Questionário
│   │   └── Results.jsx                # Resultados
│   │
│   ├── 📁 context/                    # Context API
│   │   ├── AuthContext.jsx            # Gerenciamento de autenticação
│   │   └── QuizContext.jsx            # Gerenciamento do quiz
│   │
│   ├── 📁 data/                       # Dados da aplicação
│   │   ├── quizData.js                # Perguntas do quiz
│   │   └── skinAnalysisLogic.js       # Lógica de análise
│   │
│   ├── 📁 styles/                     # Estilos CSS Modules
│   │   ├── Auth.module.css            # Estilos Auth
│   │   ├── Button.module.css          # Estilos Button
│   │   ├── Card.module.css            # Estilos Card
│   │   ├── Footer.module.css          # Estilos Footer
│   │   ├── global.css                 # Estilos globais
│   │   ├── Header.module.css          # Estilos Header
│   │   ├── Home.module.css            # Estilos Home
│   │   ├── Input.module.css           # Estilos Input
│   │   ├── ProgressBar.module.css     # Estilos ProgressBar
│   │   ├── Quiz.module.css            # Estilos Quiz
│   │   └── Results.module.css         # Estilos Results
│   │
│   ├── 📁 __tests__/                  # Testes
│   │   └── skinAnalysis.test.js       # Testes de análise
│   │
│   ├── App.jsx                        # Componente raiz
│   ├── App.css                        # Estilos da app
│   ├── index.jsx                      # Entry point
│   └── index.css                      # Estilos index
│
├── 📁 public/                         # Arquivos estáticos
│   ├── manifest.json
│   └── robots.txt
│
├── 📄 .env.example                    # Exemplo de variáveis
├── 📄 CHANGELOG.md                    # Histórico de mudanças
├── 📄 DEPLOYMENT_GUIDE.md             # Guia de deployment
├── 📄 DEVELOPMENT_GUIDE.md            # Guia de desenvolvimento
├── 📄 QUICKSTART.md                   # Quick start
├── 📄 SKINGLOW_README.md              # README do projeto
├── 📄 PROJECT_SUMMARY.md              # Sumário do projeto
│
├── 📄 package.json                    # Dependências
├── 📄 package-lock.json               # Lock file
├── 📄 vite.config.js                  # Config do Vite
├── 📄 jsconfig.json                   # Config JS
├── 📄 index.html                      # HTML raiz
│
└── 📄 LICENSE                         # Licença
```

---

## 🔗 Mapa de Rotas

```
/ (Home)
├── / → Home Page
├── /login → Auth (Login/Cadastro)
└── [Require Auth] ↓

/quiz → Quiz Page
├── Requer autenticação
└── Armazena respostas

/results → Results Page
├── Requer autenticação
├── Consome análise do quiz
└── Mostra rotina personalizada
```

---

## 🎨 Arquivos de Estilos

### Variáveis CSS Globais
- Cores (primary, secondary, accent, etc.)
- Espaçamento (xs, sm, md, lg, xl, 2xl)
- Border radius (sm, md, lg, full)
- Fontes (family, sizes)
- Shadows (sm, md, lg)

**Arquivo**: `src/styles/global.css`

### CSS Modules por Componente
- Button.module.css (primary, secondary, ghost)
- Input.module.css (with error states)
- Card.module.css (with hover effects)
- ProgressBar.module.css (animated fill)
- Header.module.css (sticky header)
- Footer.module.css (gradient background)
- Home.module.css (hero + features)
- Auth.module.css (2 column layout)
- Quiz.module.css (centered form)
- Results.module.css (multi section)

---

## 📊 Dados e Lógica

### Quiz Data (`src/data/quizData.js`)
- 6 perguntas estruturadas
- Tipos: radio buttons, select dropdowns
- Campos: skinType, acne, darkSpots, sensitivity, currentRoutine, ageGroup

### Skin Analysis Logic (`src/data/skinAnalysisLogic.js`)
- `analyzeSkinType()` - Analisa o tipo de pele
- `generateRoutine()` - Gera rotina personalizada
- `getSkincareAdvice()` - Retorna conselhos

---

## 🔐 Context API

### AuthContext
```
user: { email, name }
isAuthenticated: boolean
login(email, password): boolean
signup(name, email, password): boolean
logout(): void
```

### QuizContext
```
answers: { skinType, acne, darkSpots, sensitivity, currentRoutine, ageGroup }
skinAnalysis: { analysis, routine, advice }
updateAnswer(field, value): void
resetAnswers(): void
setSkinAnalysisData(data): void
```

---

## 🧩 Componentes Reutilizáveis

### Button
Props: variant, size, onClick, fullWidth, disabled, type

### Input
Props: type, label, placeholder, value, onChange, error, required

### Card
Props: hoverable, className, children

### ProgressBar
Props: current, total

### Header
Auto-conectado ao AuthContext

### Footer
Informações estáticas

---

## 📦 Dependências Principais

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6",
  "framer-motion": "^latest",
  "vite": "^6.x",
  "@vitejs/plugin-react": "^4.7.0"
}
```

---

## 🎯 Funcionalidades por Arquivo

### Componentes (components/)
- [Button.jsx](#) - Botão reutilizável com Framer Motion
- [Input.jsx](#) - Input com validação e feedback
- [Card.jsx](#) - Card com efeito hover
- [ProgressBar.jsx](#) - Barra de progresso
- [Header.jsx](#) - Cabeçalho com navegação
- [Footer.jsx](#) - Rodapé com informações

### Páginas (pages/)
- [Home.jsx](#) - Hero + Features + CTA
- [Auth.jsx](#) - Login e Cadastro
- [Quiz.jsx](#) - Questionário em wizard
- [Results.jsx](#) - Análise e Rotina

### Contextos (context/)
- [AuthContext.jsx](#) - Autenticação
- [QuizContext.jsx](#) - Quiz e respostas

### Dados (data/)
- [quizData.js](#) - Perguntas e opções
- [skinAnalysisLogic.js](#) - Análise inteligente

---

## 🚀 Instruções Rápidas

### Instalar e Rodar
```bash
cd /workspaces/codespaces-react
npm install
npm start
# Acesse http://localhost:3002
```

### Build
```bash
npm run build
# Saída: dist/
```

### Deploy
Veja [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 📱 Responsividade

Todos os arquivos de estilo incluem:
- Desktop (1200px+)
- Tablet (768px - 1200px)
- Mobile (<768px)

Media queries em cada arquivo CSS Module

---

## 🧪 Testes

Exemplo em `src/__tests__/skinAnalysis.test.js`:
- Testes de análise de pele
- Testes de validação
- Testes de rotina

Execute com: `npm test`

---

## 🎓 Aprender

1. **Começar**: Leia [QUICKSTART.md](./QUICKSTART.md)
2. **Entender**: Leia [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
3. **Desenvolver**: Leia [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)
4. **Deploy**: Leia [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 🔍 Buscar Rápido

| Quero encontrar | Arquivo |
|---|---|
| Componente Button | `src/components/Button.jsx` |
| Página Home | `src/pages/Home.jsx` |
| Autenticação | `src/context/AuthContext.jsx` |
| Quiz | `src/pages/Quiz.jsx` |
| Análise | `src/data/skinAnalysisLogic.js` |
| Cores | `src/styles/global.css` |
| Rotas | `src/App.jsx` |

---

## 📞 Suporte

- 📖 **Documentação**: Veja os arquivos .md
- 🐛 **Bugs**: Abra uma issue
- 💡 **Sugestões**: Contribua!

---

## 🌟 Créditos

Desenvolvido com ❤️ para mulheres que se cuidam.

**SkinGlow v1.0.0** • Janeiro 2025

---

**Navegação Rápida**
- [Home](#) | [Documentação](./SKINGLOW_README.md) | [Desenvolvimento](./DEVELOPMENT_GUIDE.md) | [Deploy](./DEPLOYMENT_GUIDE.md)
