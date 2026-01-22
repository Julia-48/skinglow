# 🛠️ Guia de Desenvolvimento - SkinGlow

## 📚 Estrutura de Componentes

### Componentes Reutilizáveis

#### Button.jsx
```jsx
<Button 
  variant="primary|secondary|ghost"    // Estilos disponíveis
  size="small|medium|large"            // Tamanhos
  onClick={handleClick}                // Handler
  fullWidth={true}                     // Largura 100%
  disabled={false}                     // Estado desabilitado
>
  Texto do Botão
</Button>
```

#### Input.jsx
```jsx
<Input
  type="text|email|password"
  label="Nome do campo"
  placeholder="Placeholder"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  error={errorMessage}
  required={true}
/>
```

#### Card.jsx
```jsx
<Card hoverable={true} className="custom-class">
  <h3>Conteúdo do Card</h3>
  <p>Descrição</p>
</Card>
```

#### ProgressBar.jsx
```jsx
<ProgressBar current={currentStep} total={totalSteps} />
```

### Header
Componente sticky no topo com logo e navegação. Muda dinamicamente baseado em autenticação.

---

## 🎯 Adicionando Novas Páginas

1. **Criar arquivo em `src/pages/`**
```jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/PageName.module.css';

const PageName = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className={styles.page}>
      {/* Conteúdo */}
    </div>
  );
};

export default PageName;
```

2. **Criar estilos em `src/styles/PageName.module.css`**

3. **Adicionar rota em `App.jsx`**
```jsx
<Route path="/page-name" element={<PageName />} />
```

---

## 🎨 Sistema de Cores

Variáveis CSS globais em `src/styles/global.css`:

```css
--primary: #d4a5d4        /* Cor principal */
--secondary: #f5e6e3      /* Cor secundária */
--accent: #e8d5c4         /* Destaque */
--light-pink: #fce4ec
--soft-green: #d4e8d4
--soft-purple: #e8d4f0
--error: #e57373
--success: #81c784
```

### Usando cores em componentes
```jsx
// Em CSS Module
.element {
  color: var(--primary);
  background-color: var(--light-pink);
}

// Gradientes
background: linear-gradient(135deg, var(--primary), var(--soft-purple));
```

---

## 📊 Gerenciamento de Estado

### Auth Context
```jsx
import { useAuth } from '../context/AuthContext';

const { user, isAuthenticated, login, signup, logout } = useAuth();
```

### Quiz Context
```jsx
import { useQuiz } from '../context/QuizContext';

const { answers, updateAnswer, resetAnswers, skinAnalysis } = useQuiz();
```

---

## 🧪 Lógica de Análise de Pele

### Adicionar Novos Tipos de Pele

Em `src/data/skinAnalysisLogic.js`:

```javascript
const skinTypeEmoji = {
  oleosa: "🔆",
  seca: "🏜️",
  mista: "⚖️",
  normal: "✨",
  sensivel: "🌸",
  novoTipo: "🆕"  // Adicionar aqui
};
```

### Modificar Recomendações de Produtos

```javascript
export const generateRoutine = (skinProfile) => {
  const productDatabase = {
    morning: {
      cleanser: {
        novoTipo: "Descrição do produto"
      },
      // ...
    }
  };
};
```

---

## 🔄 Fluxo de Dados

```
Auth Context
    ↓
Header (mostra dados do user)
    ↓
Router → Páginas

Quiz Context
    ↓
Quiz → Armazena respostas
    ↓
Results → Consome análise
```

---

## 🚀 Comandos Disponíveis

```bash
# Iniciar desenvolvimento
npm start

# Build para produção
npm run build

# Preview do build
npm run preview

# Testes (se configurado)
npm test
```

---

## 🎨 Convenções de Código

### Nomenclatura
- Arquivos de componentes: `NomeComponente.jsx`
- Arquivos CSS Module: `nomeComponente.module.css`
- Context: `NomeContext.jsx`
- Páginas: `NomePagina.jsx`

### Imports
```jsx
// Componentes
import Button from '../components/Button';

// Contexts
import { useAuth } from '../context/AuthContext';

// Estilos
import styles from '../styles/Component.module.css';

// Lógica
import { analyzeData } from '../data/analysis';

// Framer Motion
import { motion } from 'framer-motion';
```

### Variantes de Animação Framer Motion

```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};
```

---

## 📱 Responsividade

Breakpoint principal: **768px**

```css
/* Desktop */
.container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
}

/* Mobile */
@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
}
```

---

## 🔍 Debugging

### Verificar Estado do Context
```jsx
const { answers } = useQuiz();
console.log('Respostas do Quiz:', answers);
```

### Verificar Rotas
React Router DevTools está disponível (instale extensão do navegador)

### CSS Debugging
```css
/* Adicionar borda temporária */
.debug {
  border: 2px solid red;
}
```

---

## 📋 Checklist para Nova Funcionalidade

- [ ] Criar arquivo do componente/página
- [ ] Criar arquivo de estilos CSS Module
- [ ] Adicionar estado se necessário (useState/useContext)
- [ ] Implementar lógica
- [ ] Adicionar validação de entrada
- [ ] Testar responsividade
- [ ] Adicionar animações se apropriado
- [ ] Testar em mobile
- [ ] Adicionar comentários se complexo

---

## 🐛 Troubleshooting

### "Componente não renderiza"
- Verificar import correto
- Verificar se a rota está configurada
- Verificar console de erros

### "Estilos não aparecem"
- Verificar se CSS Module está importado
- Verificar se classe existe no módulo
- Limpar cache do navegador

### "Estado não atualiza"
- Verificar se está usando `setState` corretamente
- Verificar se Provider está envolvendo componente
- Verificar hook placement (não usar dentro de loops/condições)

---

## 📚 Recursos Úteis

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite Docs](https://vitejs.dev)

---

Desenvolvido com ❤️ para SkinGlow
