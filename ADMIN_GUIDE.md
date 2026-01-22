# 📊 Guia Completo: Admin Vendo Resultados do Quiz

## ✅ O que já está implementado

O aplicativo **SkinGlow** já tem toda a estrutura pronta para:

1. ✅ **Admin pode ver lista de usuários**
2. ✅ **Admin pode ver respostas do quiz de cada usuário**
3. ✅ **Admin pode enviar recomendações de produtos**
4. ✅ **Usuários normais podem ver suas recomendações**

---

## 🚀 Passos para Configurar

### 1. Executar o SQL no Supabase

Você precisa executar o arquivo `SUPABASE_SETUP_ADMIN.sql`:

1. Acesse: https://supabase.com/dashboard
2. Entre no seu projeto
3. Vá em **SQL Editor** (no menu esquerdo)
4. Clique em **+ New Query**
5. Copie TODO o conteúdo do arquivo `SUPABASE_SETUP_ADMIN.sql`
6. Cole no editor
7. Clique em **Run** (ou Ctrl+Enter)

**O que esse SQL faz:**
- ✅ Cria as tabelas: `profiles`, `quiz_responses`, `product_recommendations`
- ✅ Cria índices para performance
- ✅ Configura Row Level Security (RLS) para proteger dados
- ✅ Cria funções auxiliares para consultas avançadas

---

### 2. Transformar um Usuário em Admin

Depois de criar uma conta na app, transforme-a em admin:

#### Opção A: Via SQL (Recomendado)

1. No **SQL Editor** do Supabase, execute:

```sql
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'seu-email@example.com';
```

Substitua `seu-email@example.com` pelo email do usuário que quer tornar admin.

#### Opção B: Via Supabase Dashboard

1. Vá em **Table Editor**
2. Clique em **profiles**
3. Encontre o usuário
4. Mude o campo **role** de `user` para `admin`

---

### 3. Testar a Funcionalidade

1. **Faça login como admin** em http://localhost:3005
2. **Clique em "Painel Admin"** (aparece apenas para admins)
3. Você verá:
   - 👥 Lista de todos os usuários
   - 📝 Respostas do quiz de cada usuário
   - 📦 Recomendações já enviadas
   - 📮 Formulário para enviar novas recomendações

---

## 📊 Dados que o Admin Consegue Ver

### Para Cada Usuário:

```
Nome: João Silva
Email: joao@email.com
Cadastro: 15/01/2026

📝 Respostas do Questionário:
├─ Tipo de Pele: Oleosa
├─ Preocupações: Acne, Oleosidade
├─ Sensibilidade: Baixa
├─ Faixa Etária: 20-30 anos
└─ Data: 15/01/2026

📦 Recomendações Enviadas:
├─ Gel Limpador Facial
├─ Sérum Anti-Acne
└─ Hidratante Noturno
```

---

## 🎯 O Fluxo Completo

```
USUÁRIO NORMAL
│
├─ 1. Faz Login/Signup
│
├─ 2. Responde o Quiz (6 perguntas)
│
├─ 3. Recebe análise da pele
│
└─ 4. Fica aguardando recomendações
    (as recomendações ficam salvas)

↓ (Admin vê tudo)

ADMIN
│
├─ 1. Faz Login
│
├─ 2. Entra no Painel Admin
│
├─ 3. Seleciona um usuário
│
├─ 4. Vê as respostas do quiz
│
└─ 5. Envia recomendações de produtos
    (usuário recebe notificação/vê na app)
```

---

## 💾 Estrutura de Dados no Supabase

### Tabela `profiles`
```
id (UUID) → ID do usuário
email (VARCHAR) → Email
name (VARCHAR) → Nome completo
role (VARCHAR) → 'user' ou 'admin'
created_at (TIMESTAMP) → Data de criação
```

### Tabela `quiz_responses`
```
id (UUID) → ID da resposta
user_id (UUID) → ID do usuário
answers (JSONB) → Respostas do quiz
skin_analysis (JSONB) → Análise gerada
created_at (TIMESTAMP) → Data da resposta
```

### Tabela `product_recommendations`
```
id (UUID) → ID da recomendação
user_id (UUID) → ID do usuário
admin_id (UUID) → ID do admin que enviou
products (TEXT) → Produtos recomendados
notes (TEXT) → Notas do admin
created_at (TIMESTAMP) → Data do envio
```

---

## 🔒 Segurança (Row Level Security - RLS)

As políticas garantem que:

✅ **Usuários normais:**
- Podem ver apenas seus próprios dados
- Não podem ver dados de outros usuários
- Não podem acessar o painel admin

✅ **Admins:**
- Podem ver todos os usuários
- Podem ver todas as respostas de quiz
- Podem criar e enviar recomendações

---

## 🐛 Troubleshooting

### Erro: "new row violates row-level security policy"

**Solução:** Execute novamente o SQL com as políticas de RLS

### Admin não consegue ver Painel Admin

**Solução:** Verifique se o usuário tem `role = 'admin'` em profiles

### Quiz responses não aparecem

**Solução:** Verifique se o usuário respondeu o quiz e se os dados foram salvos

---

## 🎬 Próximos Passos Opcionais

1. **Enviar email para usuários** quando recomendações forem enviadas
2. **Gráficos e estatísticas** de tipos de pele
3. **Dashboard** com dados agregados
4. **Sistema de avaliação** das recomendações

---

## 📞 Dúvidas?

Se algo não funcionar:
1. Verifique o console do navegador (F12)
2. Veja a aba **Network** para erros de API
3. Confirme que as variáveis `.env.local` estão corretas
4. Teste o SQL direto no Supabase Dashboard

**Tudo pronto! 🚀**
