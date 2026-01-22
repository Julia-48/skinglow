# 🎨 Componentes - SkinGlow

Guia de uso dos componentes reutilizáveis do SkinGlow.

## 📦 Button Component

### Propósito
Botão reutilizável com múltiplas variantes e animações.

### Variantes Disponíveis

#### Primary (Padrão)
```jsx
import Button from '../components/Button';

<Button variant="primary" size="medium" onClick={handleClick}>
  Clique Aqui
</Button>
```
**Uso**: Ações principais, CTAs, confirmações

#### Secondary
```jsx
<Button variant="secondary" size="medium">
  Botão Secundário
</Button>
```
**Uso**: Ações alternativas, voltar

#### Ghost
```jsx
<Button variant="ghost" size="large">
  Botão Transparent
</Button>
```
**Uso**: Links, ações menos importantes

### Tamanhos
- `small` - 0.875rem
- `medium` - 1rem (padrão)
- `large` - 1.125rem

### Props
```typescript
<Button
  variant="primary|secondary|ghost"
  size="small|medium|large"
  onClick={Function}
  fullWidth={boolean}          // 100% de largura
  disabled={boolean}           // Desabilitado
  type="button|submit|reset"
>
  Texto do Botão
</Button>
```

### Exemplo Completo
```jsx
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

export default function MyComponent() {
  const navigate = useNavigate();

  return (
    <div>
      <Button 
        variant="primary" 
        size="large" 
        fullWidth
        onClick={() => navigate('/quiz')}
      >
        Iniciar Questionário
      </Button>
    </div>
  );
}
```

---

## 📝 Input Component

### Propósito
Input de texto com validação e feedback de erro.

### Tipos Suportados
- text
- email
- password
- number
- date

### Props
```typescript
<Input
  type="text|email|password"
  label="Rótulo"
  placeholder="Placeholder"
  value={String}
  onChange={Function}
  error={String}          // Mensagem de erro
  required={boolean}
/>
```

### Exemplo com Validação
```jsx
import Input from '../components/Input';
import { useState } from 'react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    if (!value.includes('@')) {
      setEmailError('E-mail inválido');
    } else {
      setEmailError('');
    }
  };

  return (
    <Input
      type="email"
      label="E-mail"
      placeholder="seu@email.com"
      value={email}
      onChange={handleEmailChange}
      error={emailError}
      required
    />
  );
}
```

---

## 🎴 Card Component

### Propósito
Container estilizado com sombra e animações.

### Variantes

#### Básico
```jsx
import Card from '../components/Card';

<Card>
  <h3>Título do Card</h3>
  <p>Conteúdo aqui</p>
</Card>
```

#### Com Hover
```jsx
<Card hoverable={true}>
  <h3>Card Interativo</h3>
  <p>Hover para mais detalhes</p>
</Card>
```

### Props
```typescript
<Card
  hoverable={boolean}     // Ativa efeito hover
  className="custom-class"
>
  {children}
</Card>
```

### Exemplo - Feature Card
```jsx
export default function FeatureCard() {
  return (
    <Card hoverable className="featureCard">
      <div className="icon">💧</div>
      <h3>Análise Personalizada</h3>
      <p>Descubra seu tipo de pele com nosso questionário</p>
    </Card>
  );
}
```

---

## 📊 ProgressBar Component

### Propósito
Barra de progresso visual para wizard/questionário.

### Props
```typescript
<ProgressBar
  current={Number}   // Passo atual (1-indexed)
  total={Number}     // Total de passos
/>
```

### Exemplo
```jsx
import ProgressBar from '../components/ProgressBar';

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div>
      <ProgressBar current={currentStep} total={6} />
      
      <div>
        {/* Conteúdo da pergunta */}
      </div>
    </div>
  );
}
```

### Saída Visual
```
Pergunta 3 de 6
████████████░░░░░░░░░░░░░░░░░░░
```

---

## 🎪 Header Component

### Propósito
Cabeçalho sticky com navegação.

### Características
- Sticky positioning
- Auto-conectado a AuthContext
- Logo clicável
- Navegação responsiva

### Uso
```jsx
import Header from '../components/Header';

// No App.jsx
<Header />
// Renderiza automaticamente
```

### O que faz
- Mostra nome do usuário quando autenticado
- Botões de Login/Signup quando desautenticado
- Botão de Logout quando autenticado
- Logo que volta para Home

---

## 🦶 Footer Component

### Propósito
Rodapé com links e informações.

### Conteúdo
- Links de navegação
- Informações da marca
- Copyright automático
- Links sociais

### Uso
```jsx
import Footer from '../components/Footer';

// No App.jsx
<Footer />
// Renderiza automaticamente
```

---

## 🎨 Usando Variáveis CSS

### Cores em Componentes

#### Em CSS Module
```css
.button {
  background-color: var(--primary);
  color: var(--white);
  border-radius: var(--radius-lg);
}
```

#### Em Componentes Inline
```jsx
<div style={{
  color: 'var(--text)',
  backgroundColor: 'var(--light-pink)',
  padding: 'var(--spacing-lg)'
}}>
  Conteúdo
</div>
```

### Variáveis Disponíveis
```css
/* Cores */
--primary: #d4a5d4
--secondary: #f5e6e3
--accent: #e8d5c4
--light-pink: #fce4ec
--soft-purple: #e8d4f0
--soft-green: #d4e8d4

/* Spacing */
--spacing-md: 1rem
--spacing-lg: 1.5rem
--spacing-xl: 2rem

/* Radius */
--radius-md: 0.5rem
--radius-lg: 1rem
--radius-full: 9999px

/* Shadows */
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
```

---

## 🎬 Animações com Framer Motion

### Em Componentes
```jsx
import { motion } from 'framer-motion';

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function MyComponent() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={itemVariants}
    >
      Conteúdo com animação
    </motion.div>
  );
}
```

### Animações Disponíveis
- Fade in/out
- Slide up/down
- Scale
- Rotate
- Stagger children

---

## ✅ Checklist de Implementação

Ao criar novo componente, verifique:

- [ ] Arquivo JSX criado em `src/components/`
- [ ] Arquivo CSS Module criado em `src/styles/`
- [ ] PropTypes ou TypeScript types definidos
- [ ] Componente exportado como default
- [ ] Exemplos de uso documentados
- [ ] Responsividade testada
- [ ] Acessibilidade considerada
- [ ] Animações suaves implementadas

---

## 🔗 Padrão de Importação

```jsx
// ✅ Correto
import Button from '../components/Button';
import styles from '../styles/Component.module.css';

// ❌ Incorreto
import { Button } from '../components/Button';
import './Component.css';
```

---

## 📚 Exemplo Completo - Formulário

```jsx
import { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import styles from '../styles/Form.module.css';

export default function MyForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validação e submissão
  };

  return (
    <Card>
      <h2>Meu Formulário</h2>
      
      <form onSubmit={handleSubmit}>
        <Input
          label="Nome"
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          error={errors.name}
          required
        />

        <Input
          label="E-mail"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          error={errors.email}
          required
        />

        <Input
          label="Senha"
          type="password"
          value={formData.password}
          onChange={(e) => handleChange('password', e.target.value)}
          error={errors.password}
          required
        />

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth
        >
          Enviar
        </Button>
      </form>
    </Card>
  );
}
```

---

## 🆘 Troubleshooting

**Q: Estilos não aparecem**
- Verificar import correto do CSS Module
- Verificar nome da classe
- Limpar cache do navegador

**Q: Componente não renderiza**
- Verificar import correto
- Verificar export default
- Verificar PropTypes

**Q: Animações não funcionam**
- Verificar if Framer Motion está instalado
- Verificar sintaxe das variants
- Verificar if está dentro de motion.div

---

## 📖 Próximos Passos

1. **Estude os componentes existentes**
2. **Use em suas páginas**
3. **Customize conforme necessário**
4. **Crie novos componentes seguindo o padrão**

---

**Happy coding! 🎨✨**
