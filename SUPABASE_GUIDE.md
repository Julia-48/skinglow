# 🔐 Guia Completo - Integração Supabase + SkinGlow

## 📋 Índice
1. [Configuração do Supabase](#1-configuração-do-supabase)
2. [Configuração Local](#2-configuração-local)
3. [Estrutura do Banco](#3-estrutura-do-banco)
4. [Uso da Aplicação](#4-uso-da-aplicação)
5. [Admin Painel](#5-admin-painel)
6. [Deploy](#6-deploy)

---

## 1. Configuração do Supabase

### Passo 1.1: Criar Projeto
1. Acesse [supabase.com](https://supabase.com)
2. Clique em **"New Project"**
3. Preencha os dados:
   - **Project Name**: `skinglow` (ou seu nome)
   - **Database Password**: Crie uma senha forte
   - **Region**: Escolha próximo ao Brasil (ex: `sa-east-1`)
4. Clique **"Create new project"** e aguarde

### Passo 1.2: Obter Credenciais
1. Após criar, vá para **Settings** → **API**
2. Copie:
   - `Project URL` (será `VITE_SUPABASE_URL`)
   - `anon public key` (será `VITE_SUPABASE_ANON_KEY`)
3. Salve esses valores

### Passo 1.3: Criar Tabelas
1. No Supabase, vá para **SQL Editor**
2. Clique **"New Query"**
3. Copie todo o conteúdo de `SUPABASE_SETUP.sql`
4. Cole no editor
5. Clique **"Run"** (ou Ctrl+Enter)
6. ✅ Tabelas criadas!

---

## 2. Configuração Local

### Passo 2.1: Variáveis de Ambiente
1. Crie arquivo `.env.local` na raiz do projeto:
```bash
cp .env.example .env.local
```

2. Edite `.env.local` com suas credenciais:
```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima-aqui
```

### Passo 2.2: Instalar Dependências
Já instalado! Mas se precisar reinstalar:
```bash
npm install @supabase/supabase-js
```

### Passo 2.3: Testar Conexão
```bash
npm start
```
Se não houver erros no console, está conectado! ✅

---

## 3. Estrutura do Banco

### 📊 Tabelas

#### **profiles**
Armazena informações de usuários
```
- id: UUID (chave primária)
- email: TEXT
- name: TEXT
- role: TEXT ('user' | 'admin')
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### **quiz_responses**
Respostas do questionário
```
- id: UUID
- user_id: UUID (FK)
- answers: JSONB
- skin_analysis: JSONB
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### **product_recommendations**
Recomendações feitas por admin
```
- id: UUID
- user_id: UUID (FK)
- admin_id: UUID (FK)
- products: TEXT[]
- notes: TEXT
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

### 🔒 Segurança (RLS - Row Level Security)

| Tabela | SELECT | INSERT | UPDATE |
|--------|--------|--------|--------|
| profiles | User próprio + Admin | Sistema | User próprio |
| quiz_responses | User próprio + Admin | User próprio | User próprio |
| product_recommendations | User próprio + Admin | Admin | Admin |

---

## 4. Uso da Aplicação

### 👤 Fluxo de Usuário Normal

**1. Criar Conta**
- Clique em "Criar Conta"
- Preencha: Nome, Email, Senha
- Confirme email (pode pular em desenvolvimento)

**2. Fazer Login**
- Clique em "Entrar"
- Email e senha
- ✅ Direcionado para home

**3. Responder Questionário** ⭐
- **Obrigatório estar logado**
- Clique em "Descobrir Minha Rotina"
- Responda 6 perguntas
- Receba análise personalizada
- Veja rotina recomendada

**4. Ver Recomendações**
- Admin envia recomendações
- Você vê na página de Resultados

---

## 5. Admin Painel

### 🔑 Criar Usuário Admin

**Opção 1: Manual (SQL)**
```sql
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'seu-email@exemplo.com';
```

**Opção 2: Dados de Exemplo**
Descomente no `SUPABASE_SETUP.sql` e execute novamente

### 👑 Acessar Painel Admin

1. Faça login como admin
2. Clique em "Painel Admin" (header)
3. Ou acesse: `http://localhost:3000/admin`

### 📝 Usar Admin Painel

**1. Listar Usuários**
- À esquerda: Lista de todos os usuários
- Clique para selecionar

**2. Ver Dados do Usuário**
- Nome, Email, Data de cadastro
- Respostas do quiz
- Análise da pele

**3. Enviar Recomendação**
- Preencha produtos (separados por vírgula)
- Adicione notas opcionais
- Clique "Enviar Recomendação"
- ✅ Usuário recebe!

---

## 6. Deploy

### 🚀 Deploy no Vercel

#### Passo 6.1: Push para GitHub
```bash
git add .
git commit -m "Integração Supabase completa"
git push origin main
```

#### Passo 6.2: Deploy no Vercel
1. Acesse [vercel.com](https://vercel.com)
2. Clique "New Project"
3. Selecione repositório
4. Vercel detectará automaticamente

#### Passo 6.3: Environment Variables
No Vercel Dashboard:
1. Settings → Environment Variables
2. Adicione:
   ```
   VITE_SUPABASE_URL = https://seu-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY = sua-chave-anonima
   ```
3. Redeploy

---

## 🔧 Troubleshooting

### Problema: "Supabase não configurado"
**Solução**: Verifique se `.env.local` existe e tem as variáveis
```bash
cat .env.local
```

### Problema: Não consegue fazer login
**Solução**: 
1. Verifique se as tabelas foram criadas: SQL Editor → `SELECT * FROM profiles`
2. Confirme credenciais em `.env.local`

### Problema: Quiz exige login mas não deveria
**Solução**: Verifique se `AuthContext.jsx` está usando `isAuthenticated` corretamente

### Problema: Admin não vê usuários
**Solução**: Certifique-se que seu user tem `role = 'admin'`
```sql
SELECT email, role FROM profiles;
```

---

## 📚 Estrutura de Código

### Arquivos Principais
```
src/
├── services/
│   └── supabaseClient.js        ← Funções do Supabase
├── context/
│   └── AuthContext.jsx          ← Autenticação com Supabase
├── pages/
│   ├── Auth.jsx                 ← Login/Signup
│   ├── Quiz.jsx                 ← Questionário (protegido)
│   ├── Results.jsx              ← Resultados
│   └── Admin.jsx                ← Painel Admin (protegido)
└── components/
    └── Header.jsx               ← Link para Admin
```

### Componentes Principais

**ProtectedRoute** (App.jsx)
```jsx
<Route path="/quiz" element={<ProtectedRoute element={<Quiz />} />} />
```
Exige autenticação para acessar

**AdminRoute** (App.jsx)
```jsx
<Route path="/admin" element={<AdminRoute element={<Admin />} />} />
```
Exige autenticação + role admin

---

## 🎯 Fluxo Completo

```
┌─────────────────────────────────────────────────────┐
│          SKINGLOW COM SUPABASE                      │
└─────────────────────────────────────────────────────┘

USUÁRIO NOVO
    ↓
  SIGNUP (email, senha, nome)
    ↓
  Cria conta em auth.users
    ↓
  Sistema cria perfil em profiles (role='user')
    ↓
  Redireciona para HOME
    ↓

USUÁRIO LOGADO
    ↓
  CLICA "Descobrir Minha Rotina"
    ↓
  RESPONDE QUIZ (6 perguntas)
    ↓
  Salva em quiz_responses
    ↓
  Calcula skin_analysis
    ↓
  Mostra RESULTADOS
    ↓

ADMIN VÊ DADOS
    ↓
  Acessa /admin
    ↓
  Lista todos os usuários
    ↓
  Seleciona usuário
    ↓
  Vê quiz_responses
    ↓
  ENVIA RECOMENDAÇÃO (produtos + notas)
    ↓
  Salva em product_recommendations
    ↓

USUÁRIO VÊ RECOMENDAÇÃO
    ↓
  Volta ao /results
    ↓
  VÊ os produtos recomendados
    ↓
  FIM
```

---

## ✅ Checklist Final

- [ ] Projeto Supabase criado
- [ ] Tabelas criadas (SQL Script executado)
- [ ] .env.local configurado
- [ ] npm start funciona sem erros
- [ ] Consegue fazer signup
- [ ] Consegue fazer login
- [ ] Quiz protegido (exige login)
- [ ] Admin painel acessível (apenas admin)
- [ ] Consegue enviar recomendação
- [ ] Deploy no Vercel com env vars

---

## 🔗 Links Úteis

- **Supabase Docs**: https://supabase.com/docs
- **Supabase Auth**: https://supabase.com/docs/guides/auth
- **Supabase RLS**: https://supabase.com/docs/guides/auth/row-level-security
- **JavaScript Client**: https://supabase.com/docs/reference/javascript

---

## 💡 Dicas Importantes

1. **Sempre use HTTPS** em produção
2. **Nunca exponha** VITE_SUPABASE_ANON_KEY no git
3. **Use RLS** para proteger dados
4. **Teste com dados reais** antes de deploy
5. **Backups regulares** no Supabase Dashboard

---

**Parabéns! 🎉 SkinGlow com Supabase está pronto!**
